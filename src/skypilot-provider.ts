// src/providers/skypilotMessenger.ts
import * as vscode from "vscode";

/** Context structure you send to your Messenger */
export type ChatContext = {
  activeFile?: { path: string; languageId: string; selection?: string; content?: string };
  openEditors?: Array<{ path: string; languageId: string; contentSnippet: string }>;
  workspaceSymbols?: string[];
};

/** Request body for Messenger */
export type ChatRequestBody = {
  prompt: string;
  context: ChatContext;
  meta?: Record<string, any>;
};

/** Options derived from VS Code settings */
export type MessengerOptions = {
  endpoint: string;
  headers?: Record<string, string>;
};

async function* chatViaMessenger(
  body: ChatRequestBody,
  opts: MessengerOptions
): AsyncGenerator<string, void, void> {
  const headers: Record<string, string> = { "Content-Type": "application/json", ...(opts.headers || {}) };
  const resp = await fetch(opts.endpoint, { method: "POST", headers, body: JSON.stringify(body) });
  const ctype = resp.headers.get("content-type") || "";

  if (!resp.ok) throw new Error(`[HTTP ${resp.status}] ${await resp.text().catch(() => "")}`);

  // SSE streaming
  if (ctype.includes("text/event-stream")) {
    const reader = resp.body?.getReader();
    if (!reader) return;
    const dec = new TextDecoder();
    let buf = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf("\n\n")) >= 0) {
        const evt = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        for (const line of evt.split("\n")) {
          const m = /^data:\s?(.*)$/.exec(line);
          if (!m) continue;
          if (m[1] === "[DONE]") return;
          try {
            const j = JSON.parse(m[1]);
            if (typeof j?.content === "string") yield j.content; // JSON delta
          } catch {
            yield m[1]; // plain text delta
          }
        }
      }
    }
    return;
  }

  // Plain text (chunked) streaming
  if (ctype.startsWith("text/")) {
    const reader = resp.body?.getReader();
    if (!reader) {
      yield await resp.text();
      return;
    }
    const dec = new TextDecoder();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      yield dec.decode(value);
    }
    return;
  }

  // JSON (non-streaming)
  if (ctype.includes("application/json")) {
    const j = await resp.json().catch(() => ({}));
    yield typeof j.reply === "string" ? j.reply : JSON.stringify(j);
    return;
  }

  // Fallback
  yield await resp.text();
}

/** Collect minimal IDE context; if Copilot already does this, reuse theirs */
async function collectContext(maxChars = 50_000): Promise<ChatContext> {
  const ctx: ChatContext = {};
  let remaining = maxChars;

  const editor = vscode.window.activeTextEditor;
  if (editor) {
    const doc = editor.document;
    const selection = editor.selection.isEmpty ? undefined : doc.getText(editor.selection);
    let content: string | undefined;
    if (!selection) {
      const pos = editor.selection.active;
      const start = new vscode.Position(Math.max(0, pos.line - 50), 0);
      const end = new vscode.Position(Math.min(doc.lineCount - 1, pos.line + 50), 1e9);
      content = doc.getText(new vscode.Range(start, end));
      if (content.length > 8000) content = content.slice(0, 4000) + "\n…\n" + content.slice(-4000);
    }
    ctx.activeFile = {
      path: doc.uri.fsPath,
      languageId: doc.languageId,
      selection,
      content
    };
    remaining -= (selection?.length ?? 0) + (content?.length ?? 0);
  }

  // Optional: visible editors snippets
  ctx.openEditors = vscode.window.visibleTextEditors
    .filter((e) => e.document.uri.scheme === "file")
    .slice(0, 5)
    .map((e) => {
      const txt = e.document.getText();
      const snippet =
        txt.length > 2000 ? txt.slice(0, 1000) + "\n…\n" + txt.slice(-1000) : txt;
      return { path: e.document.uri.fsPath, languageId: e.document.languageId, contentSnippet: snippet };
    });

  // Optional: workspace symbol names
  try {
    const symbols = await vscode.commands.executeCommand<any[]>("vscode.executeWorkspaceSymbolProvider", "");
    ctx.workspaceSymbols = (symbols || []).slice(0, 500).map((s) => String(s.name ?? ""));
  } catch {
    // ignore
  }

  return ctx;
}

/** The provider class that the app will call */
export class SkyPilotProvider {
  public readonly id = "skypilot"; // make sure this matches your registry key
  public readonly displayName = "SkyPilot Messenger";

  getOptions(): MessengerOptions {
    const cfg = vscode.workspace.getConfiguration("skylight.skypilot");
    const endpoint = cfg.get<string>("endpointUrl") || "http://localhost:8000/api/v1/prompt";
    const apiKey = cfg.get<string>("apiKey") || "";
    const extra = cfg.get<Record<string, string>>("extraHeaders") || {};
    const headers: Record<string, string> = { ...extra };
    if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
    return { endpoint, headers };
  }

  /** Core chat entry the UI will call */
  async *chat(prompt: string): AsyncGenerator<string, void, void> {
    const context = await collectContext();
    const body: ChatRequestBody = { prompt, context, meta: { source: "vscode" } };
    const opts = this.getOptions();
    for await (const chunk of chatViaMessenger(body, opts)) {
      yield chunk;
    }
  }
}
