/* -------------------------------------------------------------
   WebDev Playground & Hub - Main Frontend Controller
   Handles UI Tabs, HTML Preview, CSS Generator, JS Console, and PHP API Requests
------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initHtmlSandbox();
    initCssGenerator();
    initJsConsole();
    initPhpTriggers();
    initSnippets();
});

/* ==========================================================================
   1. UTILITIES & TOAST NOTIFICATIONS
   ========================================================================== */
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-xmark";
    else if (type === "info") iconClass = "fa-circle-info";

    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(50px)";
        toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

/* ==========================================================================
   2. TAB TOGGLING MANAGEMENT
   ========================================================================== */
function initTabs() {
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const target = tab.getAttribute("data-tab");

            // Deactivate all
            tabs.forEach(t => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            contents.forEach(c => c.classList.remove("active"));

            // Activate target
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
            
            const targetContent = document.getElementById(`content-${target}`);
            if (targetContent) {
                targetContent.classList.add("active");
            }
        });
    });
}

/* ==========================================================================
   3. HTML LIVE SANDBOX
   ========================================================================== */
function initHtmlSandbox() {
    const htmlEditor = document.getElementById("html-editor");
    const htmlPreview = document.getElementById("html-preview");
    const compileBtn = document.getElementById("run-html-btn");

    if (!htmlEditor || !htmlPreview || !compileBtn) return;

    const compileHtml = () => {
        const code = htmlEditor.value;
        htmlPreview.srcdoc = code;
        showToast("HTML Canvas re-compiled!", "success");
    };

    // Compile on button click
    compileBtn.addEventListener("click", compileHtml);

    // Initial compile
    compileHtml();
}

/* ==========================================================================
   4. CSS STYLE GENERATOR
   ========================================================================== */
function initCssGenerator() {
    const cssBox = document.getElementById("css-box");
    const cssCodeText = document.getElementById("css-code-text");
    const copyCssBtn = document.getElementById("copy-css-btn");

    // Inputs
    const widthInput = document.getElementById("input-css-width");
    const heightInput = document.getElementById("input-css-height");
    const radiusInput = document.getElementById("input-css-radius");
    const shadowInput = document.getElementById("input-css-shadow");
    const colorInput = document.getElementById("input-css-color");
    const shadowColorInput = document.getElementById("input-css-shadow-color");

    // Labels
    const widthVal = document.getElementById("val-css-width");
    const heightVal = document.getElementById("val-css-height");
    const radiusVal = document.getElementById("val-css-radius");
    const shadowVal = document.getElementById("val-css-shadow");

    if (!cssBox || !widthInput) return;

    const updateCssStyles = () => {
        const width = widthInput.value;
        const height = heightInput.value;
        const radius = radiusInput.value;
        const shadow = shadowInput.value;
        const color = colorInput.value;
        const shadowColor = shadowColorInput.value;

        // Update Labels
        widthVal.textContent = `${width}px`;
        heightVal.textContent = `${height}px`;
        radiusVal.textContent = `${radius}px`;
        shadowVal.textContent = `${shadow}px`;

        // Update Box styles
        cssBox.style.width = `${width}px`;
        cssBox.style.height = `${height}px`;
        cssBox.style.borderRadius = `${radius}px`;
        cssBox.style.backgroundColor = color;
        
        // Generate shadow value (RGB helper approximation)
        const shadowString = `0px 10px ${shadow}px ${shadowColor}`;
        cssBox.style.boxShadow = shadowString;

        // Format and show CSS code block
        const formattedCode = `width: ${width}px;\nheight: ${height}px;\nbackground-color: ${color};\nborder-radius: ${radius}px;\nbox-shadow: ${shadowString};`;
        cssCodeText.textContent = formattedCode;
    };

    // Add event listeners
    [widthInput, heightInput, radiusInput, shadowInput, colorInput, shadowColorInput].forEach(input => {
        input.addEventListener("input", updateCssStyles);
    });

    // Copy to clipboard
    copyCssBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(cssCodeText.textContent)
            .then(() => showToast("CSS code copied to clipboard!", "success"))
            .catch(() => showToast("Failed to copy code.", "error"));
    });

    // Initial compile
    updateCssStyles();
}

/* ==========================================================================
   5. JAVASCRIPT CONSOLE RUNNER
   ========================================================================== */
function initJsConsole() {
    const jsEditor = document.getElementById("js-editor");
    const jsConsole = document.getElementById("js-console");
    const runBtn = document.getElementById("run-js-btn");
    const clearBtn = document.getElementById("clear-js-btn");

    if (!jsEditor || !jsConsole || !runBtn) return;

    const logToConsole = (content, isError = false) => {
        const line = document.createElement("div");
        line.className = `console-line${isError ? " error" : ""}`;
        
        const prefix = document.createElement("span");
        prefix.className = "console-prompt";
        prefix.innerHTML = isError ? "⚠" : "&gt;";

        const text = document.createElement("span");
        
        // Pretty print arrays/objects
        if (typeof content === "object") {
            try {
                text.textContent = JSON.stringify(content);
            } catch (e) {
                text.textContent = String(content);
            }
        } else {
            text.textContent = String(content);
        }

        line.appendChild(prefix);
        line.appendChild(text);
        jsConsole.appendChild(line);
        
        // Scroll to bottom
        jsConsole.scrollTop = jsConsole.scrollHeight;
    };

    runBtn.addEventListener("click", () => {
        // Clear log on run
        jsConsole.innerHTML = "";
        logToConsole("Console Execution Started...");

        // Temporarily override console.log
        const originalLog = console.log;
        console.log = (...args) => {
            args.forEach(arg => logToConsole(arg));
            originalLog.apply(console, args);
        };

        try {
            const code = jsEditor.value;
            // Execute JavaScript code safely in global scope
            const executor = new Function(code);
            executor();
            logToConsole("Code executed successfully without runtime exceptions.");
            showToast("JavaScript run completed!", "success");
        } catch (error) {
            logToConsole(`Runtime Error: ${error.message}`, true);
            showToast("JavaScript finished with errors.", "error");
        } finally {
            // Restore console.log
            console.log = originalLog;
        }
    });

    clearBtn.addEventListener("click", () => {
        jsConsole.innerHTML = '<div class="console-line"><span class="console-prompt">&gt;</span>Console cleared. Ready.</div>';
        showToast("Console cleared.", "info");
    });
}

/* ==========================================================================
   6. PHP DYNAMIC AJAX TRIGGERS
   ========================================================================== */
function initPhpTriggers() {
    const phpConsole = document.getElementById("php-console");
    const clearBtn = document.getElementById("clear-php-btn");
    const triggerButtons = document.querySelectorAll(".php-trigger-btn");

    if (!phpConsole) return;

    const logPhpOutput = (action, data) => {
        const separator = "-".repeat(50);
        const logBlock = document.createElement("div");
        logBlock.className = "console-line";
        
        let headerText = `[PHP SERVER REQUEST: ${action.toUpperCase()}]`;
        let outputHTML = `<span style="color:#e9d5ff; font-weight:700;">${headerText}</span>\n`;
        
        if (data.status === "success") {
            outputHTML += `<span style="color:#34d399;">✔ HTTP 200 OK - Processed Successfully</span>\n`;
            
            // Format nice layout for parameters
            for (const [key, value] of Object.entries(data)) {
                if (key === 'status') continue;
                
                let valStr = typeof value === 'object' ? JSON.stringify(value) : value;
                outputHTML += `<span style="color:#a78bfa;">${key}:</span> <span style="color:#f3f4f6;">${valStr}</span>\n`;
            }
        } else {
            outputHTML += `<span style="color:#f87171;">✘ Error Response: ${data.message || 'Unknown server error'}</span>\n`;
        }

        outputHTML += `<span style="color:var(--text-muted);">${separator}</span>`;
        logBlock.innerHTML = `<pre style="white-space:pre-wrap; font-family:var(--font-mono);">${outputHTML}</pre>`;
        
        phpConsole.appendChild(logBlock);
        phpConsole.scrollTop = phpConsole.scrollHeight;
    };

    triggerButtons.forEach(btn => {
        btn.addEventListener("click", async () => {
            const action = btn.getAttribute("data-action");
            let payload = { action };

            // Construct payload based on actions
            if (action === "string_processing") {
                const strInput = document.getElementById("php-string-input");
                payload.text = strInput ? strInput.value : "";
            } else if (action === "math_calc") {
                const num1Val = document.getElementById("php-calc-num1");
                const num2Val = document.getElementById("php-calc-num2");
                const opVal = document.getElementById("php-calc-op");

                payload.num1 = num1Val ? num1Val.value : 0;
                payload.num2 = num2Val ? num2Val.value : 0;
                payload.op = opVal ? opVal.value : "add";
            }

            try {
                const response = await fetch("backend.php", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    throw new Error(`HTTP Error status: ${response.status}`);
                }

                const data = await response.json();
                logPhpOutput(action, data);
                showToast("PHP response retrieved!", "success");
            } catch (err) {
                const errorData = {
                    status: "error",
                    message: `${err.message}. Make sure your local Apache XAMPP server is running at http://localhost/monasfolder/`
                };
                logPhpOutput(action, errorData);
                showToast("Connection to PHP backend failed.", "error");
            }
        });
    });

    clearBtn.addEventListener("click", () => {
        phpConsole.innerHTML = '<div class="console-line"><span class="console-prompt">&gt;</span>PHP Log cleared. Ready.</div>';
        showToast("PHP logs cleared.", "info");
    });
}

/* ==========================================================================
   7. CODING SNIPPETS PRESETS LOADER
   ========================================================================== */
function initSnippets() {
    const snippets = document.querySelectorAll(".snippet-item");
    if (!snippets.length) return;

    snippets.forEach(item => {
        item.addEventListener("click", () => {
            const type = item.getAttribute("data-snippet");

            if (type === "html-form") {
                const htmlEditor = document.getElementById("html-editor");
                if (htmlEditor) {
                    htmlEditor.value = `<!-- Dynamic Form Demo -->
<div class="feedback-card">
  <h2>Submit Feedback</h2>
  <form id="my-form" onsubmit="event.preventDefault(); document.getElementById('msg').style.display='block';">
    <div class="field">
      <input type="text" placeholder="Name" required>
    </div>
    <div class="field">
      <input type="email" placeholder="Email Address" required>
    </div>
    <button type="submit">Submit Details</button>
  </form>
  
  <p id="msg" style="display:none; color:#10b981; font-weight:bold; margin-top:1rem;">
    ✔ Success! Data sent locally.
  </p>
</div>

<style>
  body {
    background: #0f172a;
    font-family: sans-serif;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
  }
  .feedback-card {
    background: #1e293b;
    padding: 2.5rem;
    border-radius: 12px;
    border: 1px solid #334155;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
    width: 320px;
  }
  h2 { margin-top:0; color:#3b82f6; }
  .field { margin-bottom: 1rem; }
  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #475569;
    background: #0f172a;
    border-radius: 6px;
    color: white;
    box-sizing: border-box;
  }
  button {
    width: 100%;
    padding: 0.75rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
  }
  button:hover { background: #2563eb; }
</style>`;
                    document.getElementById("tab-html").click();
                    document.getElementById("run-html-btn").click();
                    showToast("HTML custom form snippet loaded!", "info");
                }
            } else if (type === "css-neumorphic") {
                const widthInput = document.getElementById("input-css-width");
                const heightInput = document.getElementById("input-css-height");
                const radiusInput = document.getElementById("input-css-radius");
                const shadowInput = document.getElementById("input-css-shadow");
                const colorInput = document.getElementById("input-css-color");
                const shadowColorInput = document.getElementById("input-css-shadow-color");

                if (widthInput) {
                    widthInput.value = 180;
                    heightInput.value = 180;
                    radiusInput.value = 50;
                    shadowInput.value = 24;
                    colorInput.value = "#2e1065"; // dark purple
                    shadowColorInput.value = "#12052b"; // deep shadow

                    // Trigger input event
                    widthInput.dispatchEvent(new Event("input"));
                    document.getElementById("tab-css").click();
                    showToast("CSS Neumorphic preset generated!", "info");
                }
            } else if (type === "js-api") {
                const jsEditor = document.getElementById("js-editor");
                if (jsEditor) {
                    jsEditor.value = `// Using Async/Await to fetch users from public mock REST API
async function fetchMockUsers() {
  console.log("Connecting to API endpoint...");
  
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("HTTP error " + response.status);
    
    const users = await response.json();
    console.log("Data fetched successfully! Total Users: " + users.length);
    
    // Display first 3 user names and locations
    users.slice(0, 3).forEach((user, index) => {
      console.log(\`User \${index + 1}: \${user.name} (\${user.email})\`);
      console.log(\`City: \${user.address.city}\`);
    });
  } catch (error) {
    console.log("Fetch failed: " + error.message);
  }
}

fetchMockUsers();`;
                    document.getElementById("tab-js").click();
                    showToast("JS Async/Await API snippet loaded!", "info");
                }
            } else if (type === "php-hash") {
                const phpStringInput = document.getElementById("php-string-input");
                if (phpStringInput) {
                    phpStringInput.value = "StudyBuddySecretPasswordHash2026";
                    document.getElementById("tab-php").click();
                    showToast("PHP Crypto Preset loaded! Press 'Run Processing' to hash.", "info");
                }
            }
            
            // Scroll smoothly to dashboard title
            document.getElementById("app-title").scrollIntoView({ behavior: 'smooth' });
        });
    });
}
