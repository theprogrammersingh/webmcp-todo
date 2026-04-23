# WebMCP Todo Application

## Introduction

A modern, clean, and simple Todo application built with HTML, CSS, and Vanilla JavaScript. This project is designed to be highly functional for end users while also integrating imperative APIs for AI-agent interaction via WebMCP. It features a responsive UI, beautiful design, and data persistence using the browser's LocalStorage.

### Features

- **Task Management**: Add, view, complete, and delete todo items.
- **Data Persistence**: Automatically saves all tasks locally using the browser's LocalStorage.
- **Modern UI/UX**: Clean layout, clear typography (Inter font), and SVG icons for a premium feel.
- **AI-Agent Ready**: Includes exposed global JavaScript APIs (WebMCP) allowing AI agents to interact with the application programmatically.
- **Task Utilities**: View detailed task descriptions and easily copy Task IDs to the clipboard.

## Setup and Run Documentation

Since this is a vanilla HTML/CSS/JS project, there are no complex build steps or dependencies to install.

### WebMCP Setup (Required for AI Features)

To enable and test the WebMCP (Model Context Protocol) AI agent interactions, you need a compatible browser setup:

1. **Chrome Version**: Ensure you are using **Chrome version 146.0.7672.0 or higher**.
2. **Enable WebMCP Flags**:
   - Open Chrome and navigate to `chrome://flags/#enable-webmcp-testing`
   - Set the flag to **Enabled**.
   - Relaunch Chrome to apply the changes.
3. **Install Inspector Extension**: To test the agent interaction, [Install the Model Context Tool Inspector Extension](https://chromewebstore.google.com/detail/model-context-tool-inspec/gbpdfapgefenggkahomfgkhfehlcenpd). This allows you to view registered tools, execute them manually, and chat with an AI agent.
4. **Join the Preview**: Share feedback and questions in the [Chrome AI Dev Preview Group](https://groups.google.com/a/chromium.org/g/chrome-ai-dev-preview-discuss/).

### Running the App Locally

### Option 1: Direct File Open (Quickest)

You can simply open the `index.html` file directly in any modern web browser.

1. Clone or download the repository to your local machine.
2. Navigate to the project folder.
3. Double-click on `index.html` (or drag and drop it into your browser window).

### Option 2: Local Web Server (Recommended for Development)

If you are modifying the code and want to avoid any potential CORS issues or just prefer a proper local server environment, you can use any basic HTTP server.

**Using Python:**
If you have Python installed, you can start a simple server from the project directory:

```bash
# Python 3
python -m http.server 8000
```

Then, navigate to `http://localhost:8000` in your web browser.

**Using Node.js (npx):**
If you have Node.js installed, you can use `serve`:

```bash
npx serve .
```

Then, navigate to the URL provided in your terminal (usually `http://localhost:3000`).

**Using VS Code Live Server Extension:**

1. Open the project folder in VS Code.
2. Install the "Live Server" extension by Ritwick Dey.
3. Right-click on `index.html` and select **"Open with Live Server"**.

## Project Structure

- `index.html`: The main HTML structure of the application.
- `style.css`: All styling, CSS variables, and responsive layouts.
- `script.js`: Application logic, LocalStorage integration, DOM manipulation, and WebMCP API endpoints.
