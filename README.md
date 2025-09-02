<h3 align="center"><img src="images/skypilot-logo.png" height="64"><br>SkyPilot VS Code Extension</h3>
<!-- https://raw.githubusercontent.com/brandonsaccount/skypilot-vscode-extension/rough-in-skypilot-provider/ -->
<p align="center">
    <a href="https://marketplace.visualstudio.com/items?itemName=feiskyer.chatgpt-copilot" alt="Marketplace version">
        <img src="https://img.shields.io/visual-studio-marketplace/v/feiskyer.chatgpt-copilot?color=orange&label=VS%20Code" />
    </a>

</p>

## A lean AI chat interface for SkyPilot MCP.

Skypilot VS Code Extension is a lightweight graphical user interface designed to accept user prompts as HTTP request data,
which can then be sent to any local or remote AI service. The intention is to send requests to an MCP host that is controlled
outside of the extension itself.

## Features
**Most of these features will be removed in order to focus specifically on SkyPilot MCP.**

- 🤖 Supports SkyPilot Messenger, GPT-5, o1/o3, Claude, Gemini, Ollama, Claude Code, Github Copilot, and other OpenAI-compatible local models with your API key from OpenAI, Azure OpenAI Service, Google, Anthropic or other providers.
- 💥 Model Context Protocol (MCP) to bring your own tools and DeepClaude (DeepSeek R1 + Claude) mode for best AI responses.
- 📂 Chat with your Files: Add multiple files and images to your chat using `@` for seamless collaboration.
- 📃 Streaming Answers: Receive real-time responses to your prompts in the sidebar conversation window.
- 📖 Prompt Manager: Chat with your own prompts (use # to search).
- 🔥 Tool calls via prompt parsing for models that don't support native tool calling.
- 📝 Code Assistance: Create files or fix your code with one click or keyboard shortcuts.
- ➡️ Export Conversations: Export all your conversation history at once in Markdown format.
- 📰 Custom Prompt Prefixes: Customize what you are asking ChatGPT with ad-hoc prompt prefixes.
- 💻 Seamless Code Integration: Copy, insert, or create new files directly from ChatGPT's code suggestions.
- ➕ Editable Prompts: Edit and resend previous prompts.
- 🛡️ Telemetry Free: No usage data is collected.

## Recent Release Highlights

- **v0.0**: Added SkyPilot Messenger provider.

## Installation

- Extension has not yet been published to the VS Code Marketplace. Please check back later.

## Supported Models & Providers

### **AI Providers**

The extension is limited to the providers that are presented to the MCP host. In SkyPilot, this is managed by the **SkyPilot
Thinker Service**.

| Provider           | Models                                            | Special Features                   |
| ------------------ |---------------------------------------------------| ---------------------------------- |
| **OpenAI**         | GPT-5-nano        | Reasoning models, function calling |



## Commands & Keyboard Shortcuts

The extension provides various commands accessible through the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and keyboard shortcuts.

<details>

<summary> Context Menu Commands </summary>

### **Context Menu Commands** (Right-click on selected code)

| Command             | Keyboard Shortcut                           | Description                                     |
| ------------------- | ------------------------------------------- | ----------------------------------------------- |
| **Generate Code**   | `Ctrl+Shift+A` / `Cmd+Shift+A`              | Generate code based on comments or requirements |
| **Add Tests**       | `Ctrl+K Ctrl+Shift+1` / `Cmd+K Cmd+Shift+1` | Generate unit tests for selected code           |
| **Find Problems**   | `Ctrl+K Ctrl+Shift+2` / `Cmd+K Cmd+Shift+2` | Analyze code for bugs and issues                |
| **Optimize**        | `Ctrl+K Ctrl+Shift+3` / `Cmd+K Cmd+Shift+3` | Optimize and improve selected code              |
| **Explain**         | `Ctrl+K Ctrl+Shift+4` / `Cmd+K Cmd+Shift+4` | Explain how the selected code works             |
| **Add Comments**    | `Ctrl+K Ctrl+Shift+5` / `Cmd+K Cmd+Shift+5` | Add documentation comments to code              |
| **Complete Code**   | `Ctrl+K Ctrl+Shift+6` / `Cmd+K Cmd+Shift+6` | Complete partial or incomplete code             |
| **Ad-hoc Prompt**   | `Ctrl+K Ctrl+Shift+7` / `Cmd+K Cmd+Shift+7` | Use custom prompt with selected code            |
| **Custom Prompt 1** | `Ctrl+K Ctrl+Shift+8` / `Cmd+K Cmd+Shift+8` | Apply your first custom prompt                  |
| **Custom Prompt 2** | `Ctrl+K Ctrl+Shift+9` / `Cmd+K Cmd+Shift+9` | Apply your second custom prompt                 |

</details>

<details>
<summary> General Commands </summary>

### **General Commands**

| Command                            | Description                                 |
|------------------------------------| ------------------------------------------- |
| `SkyPilot: Ask anything`           | Open input box to ask any question          |
| `SkyPilot: Reset session`           | Clear current conversation and start fresh  |
| `SkyPilot: Clear conversation`      | Clear the conversation history              |
| `SkyPilot: Export conversation`     | Export chat history to Markdown file        |
| `SkyPilot: Manage Prompts`          | Open prompt management interface            |
| `SkyPilot: Toggle Prompt Manager`   | Show/hide the prompt manager panel          |
| `Add Current File to Chat Context` | Add the currently open file to chat context |
| `SkyPilot: Open MCP Servers`        | Manage Model Context Protocol servers       |

</details>

<details>

<summary> Prompt Management </summary>

### **Prompt Management**

- Use `#` followed by prompt name to search and apply saved prompts
- Use `@` to add files to your conversation context
- Access the Prompt Manager through the sidebar for full prompt management

</details>


## Configurations

<details>

<summary> Full list of configuration options </summary>

### **Core Configuration**

| Setting                     | Default                     | Description                                                                                                                                         |
|-----------------------------| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skypilot.gpt3.provider`    | `Auto`                      | AI Provider: Auto, OpenAI, Azure, AzureAI, Anthropic, GitHubCopilot, Google, Mistral, xAI, Together, DeepSeek, Groq, Perplexity, OpenRouter, Ollama |
| `skypilot.gpt3.apiKey`       |                             | API key for your chosen provider                                                                                                                    |
| `skypilot.gpt3.apiBaseUrl`   | `https://api.openai.com/v1` | API base URL for your provider                                                                                                                      |
| `skypilot.gpt3.model`        | `gpt-4o`                    | Model to use for conversations                                                                                                                      |
| `skypilot.gpt3.customModel`  |                             | Custom model name when using `custom` model option                                                                                                  |
| `skypilot.gpt3.organization` |                             | Organization ID (OpenAI only)                                                                                                                       |

### **Model Parameters**

| Setting                    | Default         | Description                                        |
| -------------------------- | --------------- | -------------------------------------------------- |
| `skypilot.gpt3.maxTokens`   | `0` (unlimited) | Maximum tokens to generate in completion           |
| `skypilot.gpt3.temperature` | `1`             | Sampling temperature (0-2). Higher = more creative |
| `skypilot.gpt3.top_p`       | `1`             | Nucleus sampling parameter (0-1)                   |
| `skypilot.systemPrompt`     |                 | System prompt for the AI assistant                 |

### **DeepClaude (Reasoning + Chat) Configuration**

| Setting                               | Default                     | Description                                                                                             |
| ------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------- |
| `skypilot.gpt3.reasoning.provider`     | `Auto`                      | Provider for reasoning model (Auto, OpenAI, Azure, AzureAI, Google, DeepSeek, Groq, OpenRouter, Ollama) |
| `skypilot.gpt3.reasoning.apiKey`       |                             | API key for reasoning model                                                                             |
| `skypilot.gpt3.reasoning.apiBaseUrl`   | `https://api.openai.com/v1` | API base URL for reasoning model                                                                        |
| `skypilot.gpt3.reasoning.model`        |                             | Model to use for reasoning (e.g., deepseek-reasoner, o1)                                                |
| `skypilot.gpt3.reasoning.organization` |                             | Organization ID for reasoning model (OpenAI only)                                                       |

### **Agent & MCP Configuration**

| Setting                 | Default | Description                                         |
| ----------------------- | ------- | --------------------------------------------------- |
| `skypilot.gpt3.maxSteps` | `15`    | Maximum steps for agent mode when using MCP servers |

### **Feature Toggles**

| Setting                                | Default | Description                                                               |
| -------------------------------------- | ------- | ------------------------------------------------------------------------- |
| `skypilot.gpt3.generateCode-enabled`    | `true`  | Enable code generation context menu                                       |
| `skypilot.gpt3.searchGrounding.enabled` | `false` | Enable search grounding (Gemini models only)                              |
| `skypilot.gpt3.responsesAPI.enabled`    | `false` | Enable OpenAI Responses API. Only available for OpenAI/AzureOpenAI models |

### **Prompt Prefixes & Context Menu**

| Setting                                      | Default                                  | Description                                 |
| -------------------------------------------- | ---------------------------------------- | ------------------------------------------- |
| `skypilot.promptPrefix.addTests`              | `Implement tests for the following code` | Prompt for generating unit tests            |
| `skypilot.promptPrefix.addTests-enabled`      | `true`                                   | Enable "Add Tests" context menu item        |
| `skypilot.promptPrefix.findProblems`          | `Find problems with the following code`  | Prompt for finding bugs and issues          |
| `skypilot.promptPrefix.findProblems-enabled`  | `true`                                   | Enable "Find Problems" context menu item    |
| `skypilot.promptPrefix.optimize`              | `Optimize the following code`            | Prompt for code optimization                |
| `skypilot.promptPrefix.optimize-enabled`      | `true`                                   | Enable "Optimize" context menu item         |
| `skypilot.promptPrefix.explain`               | `Explain the following code`             | Prompt for code explanation                 |
| `skypilot.promptPrefix.explain-enabled`       | `true`                                   | Enable "Explain" context menu item          |
| `skypilot.promptPrefix.addComments`           | `Add comments for the following code`    | Prompt for adding documentation             |
| `skypilot.promptPrefix.addComments-enabled`   | `true`                                   | Enable "Add Comments" context menu item     |
| `skypilot.promptPrefix.completeCode`          | `Complete the following code`            | Prompt for code completion                  |
| `skypilot.promptPrefix.completeCode-enabled`  | `true`                                   | Enable "Complete Code" context menu item    |
| `skypilot.promptPrefix.adhoc-enabled`         | `true`                                   | Enable "Ad-hoc Prompt" context menu item    |
| `skypilot.promptPrefix.customPrompt1`         |                                          | Your first custom prompt template           |
| `skypilot.promptPrefix.customPrompt1-enabled` | `false`                                  | Enable first custom prompt in context menu  |
| `skypilot.promptPrefix.customPrompt2`         |                                          | Your second custom prompt template          |
| `skypilot.promptPrefix.customPrompt2-enabled` | `false`                                  | Enable second custom prompt in context menu |

### **User Interface**

| Setting                             | Default | Description                                     |
| ----------------------------------- | ------- | ----------------------------------------------- |
| `skypilot.response.showNotification` | `false` | Show notification when AI responds              |
| `skypilot.response.autoScroll`       | `true`  | Auto-scroll to bottom when new content is added |

</details>

## How to install locally

<details>

<summary> Build and install locally </summary>

- Install `vsce` if you don't have it on your machine (The Visual Studio Code Extension Manager)
  - `npm install --global vsce`
- Run `vsce package`
- Follow the <a href="https://code.visualstudio.com/docs/editor/extension-marketplace#_install-from-a-vsix">instructions</a> and install manually.

```sh
npm run build
npm run package
code --uninstall-extension brandonsaccount.skypilot-vscode-extension
code --install-extension skypilot-vscode-extension-*.vsix
```

Alternatively, you can do the following...

```sh
yarn install
npm run watch

# In another terminal window, navigate to the codebase and run:
code --extensionDevelopmentPath=$(pwd)
# when making code changes, just hit ctrl+r or use the command palette ("Developer: Reload Window") to reload the window
```

</details>