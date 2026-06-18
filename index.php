<?php include 'includes/header.php'; ?>

<!-- Top Dashboard Branding -->
<header class="app-header">
    <h1 id="app-title"><i class="fa-solid fa-laptop-code"></i> WebDev Playground & Hub</h1>
    <p>Develop, execute, and test interactive scripts across HTML, CSS, JavaScript, and PHP dynamically.</p>
</header>

<!-- Navigation Tabs -->
<nav class="tab-navigation" aria-label="Language Playgrounds">
    <button class="tab-btn active" data-tab="html" id="tab-html" aria-selected="true" role="tab">
        <i class="fa-brands fa-html5"></i>
        <span>HTML Sandbox</span>
    </button>
    <button class="tab-btn" data-tab="css" id="tab-css" aria-selected="false" role="tab">
        <i class="fa-brands fa-css3-alt"></i>
        <span>CSS Generator</span>
    </button>
    <button class="tab-btn" data-tab="js" id="tab-js" aria-selected="false" role="tab">
        <i class="fa-brands fa-square-js"></i>
        <span>JS Console</span>
    </button>
    <button class="tab-btn" data-tab="php" id="tab-php" aria-selected="false" role="tab">
        <i class="fa-brands fa-php"></i>
        <span>PHP Server</span>
    </button>
</nav>

<!-- Main Playground Contents -->
<main class="playground-wrapper">

    <!-- 1. HTML PLAYGROUND -->
    <section class="tab-content active" id="content-html" role="tabpanel" aria-labelledby="tab-html">
        <div class="playground-section">
            <h2 class="section-title" style="color: var(--color-html);"><i class="fa-brands fa-html5"></i> HTML Live Sandbox</h2>
            <div class="playground-grid">
                <!-- Editor Panel -->
                <div class="panel">
                    <div class="panel-header">
                        <span>HTML Code Editor</span>
                        <span>Press 'Compile Live Preview'</span>
                    </div>
                    <div class="code-editor-wrapper">
                        <textarea id="html-editor" class="code-editor" spellcheck="false" aria-label="HTML Input Editor"><div class="card">
  <h2>HTML Sandbox Card</h2>
  <p>Modify this HTML or CSS structure to see changes compile in real time.</p>
  <button class="card-btn">Click Me!</button>
</div>

<style>
  body {
    font-family: system-ui, -apple-system, sans-serif;
    background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
  }
  .card {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    text-align: center;
    max-width: 300px;
  }
  h2 {
    color: #4f46e5;
    margin-top: 0;
  }
  p {
    color: #4b5563;
    font-size: 0.95rem;
  }
  .card-btn {
    background: #4f46e5;
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
  }
  .card-btn:hover {
    background: #4338ca;
  }
</style></textarea>
                    </div>
                    <button class="action-btn" id="run-html-btn" style="background: linear-gradient(135deg, var(--color-html) 0%, #ff8b6a 100%); box-shadow: 0 4px 12px rgba(var(--color-html-rgb), 0.3);">
                        <i class="fa-solid fa-play"></i> Compile Live Preview
                    </button>
                </div>
                <!-- Preview Panel -->
                <div class="panel">
                    <div class="panel-header">
                        <span>Live Sandbox Output</span>
                        <span>Isolated Canvas</span>
                    </div>
                    <div class="preview-container">
                        <iframe id="html-preview" class="preview-iframe" title="HTML live output preview"></iframe>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 2. CSS PLAYGROUND -->
    <section class="tab-content" id="content-css" role="tabpanel" aria-labelledby="tab-css">
        <div class="playground-section">
            <h2 class="section-title" style="color: var(--color-css);"><i class="fa-brands fa-css3-alt"></i> CSS Visual Generator</h2>
            <div class="playground-grid">
                <!-- Visual Controllers -->
                <div class="panel">
                    <div class="panel-header">
                        <span>CSS Variables Controller</span>
                        <span>Adjust values below</span>
                    </div>
                    <div class="control-group">
                        <!-- Width slider -->
                        <div class="control-item">
                            <div class="control-label">
                                <span>Width</span>
                                <span id="val-css-width">160px</span>
                            </div>
                            <input type="range" class="control-input-range" id="input-css-width" min="100" max="300" value="160">
                        </div>
                        <!-- Height slider -->
                        <div class="control-item">
                            <div class="control-label">
                                <span>Height</span>
                                <span id="val-css-height">160px</span>
                            </div>
                            <input type="range" class="control-input-range" id="input-css-height" min="100" max="300" value="160">
                        </div>
                        <!-- Border Radius slider -->
                        <div class="control-item">
                            <div class="control-label">
                                <span>Border Radius</span>
                                <span id="val-css-radius">16px</span>
                            </div>
                            <input type="range" class="control-input-range" id="input-css-radius" min="0" max="100" value="16">
                        </div>
                        <!-- Box Shadow Blur slider -->
                        <div class="control-item">
                            <div class="control-label">
                                <span>Shadow Blur</span>
                                <span id="val-css-shadow">12px</span>
                            </div>
                            <input type="range" class="control-input-range" id="input-css-shadow" min="0" max="50" value="12">
                        </div>
                        <!-- Color Pickers -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="control-item">
                                <label class="control-label" for="input-css-color">Box Color</label>
                                <input type="color" class="control-input-color" id="input-css-color" value="#3b82f6">
                            </div>
                            <div class="control-item">
                                <label class="control-label" for="input-css-shadow-color">Shadow Color</label>
                                <input type="color" class="control-input-color" id="input-css-shadow-color" value="#000000">
                            </div>
                        </div>
                    </div>
                </div>
                <!-- Visual Preview & Output Code -->
                <div class="panel">
                    <div class="panel-header">
                        <span>Live Output Element</span>
                        <span>Copy Code Below</span>
                    </div>
                    <div class="preview-container" style="background: rgba(255,255,255,0.05);">
                        <div class="css-preview-box" id="css-box"></div>
                    </div>
                    <div class="panel-header">
                        <span>Generated CSS</span>
                        <span>Ready to use</span>
                    </div>
                    <div class="copy-code-container">
                        <button class="copy-btn" id="copy-css-btn"><i class="fa-regular fa-copy"></i> Copy</button>
                        <pre><code id="css-code-text">width: 160px;
height: 160px;
background-color: #3b82f6;
border-radius: 16px;
box-shadow: 0px 10px 12px rgba(0, 0, 0, 0.4);</code></pre>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. JS PLAYGROUND -->
    <section class="tab-content" id="content-js" role="tabpanel" aria-labelledby="tab-js">
        <div class="playground-section">
            <h2 class="section-title" style="color: var(--color-js);"><i class="fa-brands fa-square-js"></i> JavaScript Runner Console</h2>
            <div class="playground-grid">
                <!-- JS Code Editor -->
                <div class="panel">
                    <div class="panel-header">
                        <span>JavaScript Code</span>
                        <span>Runs client-side</span>
                    </div>
                    <div class="code-editor-wrapper">
                        <textarea id="js-editor" class="code-editor" spellcheck="false" aria-label="JavaScript Input Editor">// 1. Working with lists / arrays
const students = [
  { name: "Mona", age: 17, grade: "A" },
  { name: "Anbu", age: 18, grade: "B" },
  { name: "Kavi", age: 16, grade: "A" }
];

console.log("Welcome to StudyBuddy JS runner!");
console.log("Analyzing students list...");

// 2. Filter & Map operations
const honorsRoll = students
  .filter(student => student.grade === "A")
  .map(student => student.name);

console.log("Honors Roll Students:", honorsRoll);

// 3. Fibonacci Sequence Generator Function
function fibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i-1] + seq[i-2]);
  }
  return seq;
}

console.log("First 8 numbers of Fibonacci:", fibonacci(8));
</textarea>
                    </div>
                    <button class="action-btn" id="run-js-btn" style="background: linear-gradient(135deg, var(--color-js) 0%, #fbbf24 100%); box-shadow: 0 4px 12px rgba(var(--color-js-rgb), 0.3); color: #0b0f19;">
                        <i class="fa-solid fa-play"></i> Run Code
                    </button>
                </div>
                <!-- JS Console Output -->
                <div class="panel">
                    <div class="panel-header">
                        <span>Output Console Logs</span>
                        <button class="copy-btn" id="clear-js-btn" style="position: static; font-size: 0.8rem; padding: 0.15rem 0.5rem;"><i class="fa-solid fa-trash-can"></i> Clear</button>
                    </div>
                    <div class="console-output" id="js-console" aria-live="polite">
                        <div class="console-line"><span class="console-prompt">&gt;</span>Console initialized. Press 'Run Code' to execute JavaScript.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. PHP PLAYGROUND -->
    <section class="tab-content" id="content-php" role="tabpanel" aria-labelledby="tab-php">
        <div class="playground-section">
            <h2 class="section-title" style="color: var(--color-php);"><i class="fa-brands fa-php"></i> PHP Server-Side Controller</h2>
            <div class="playground-grid">
                <!-- PHP AJAX Actions -->
                <div class="panel">
                    <div class="panel-header">
                        <span>Server Action Triggers</span>
                        <span>Requires local Apache server (XAMPP)</span>
                    </div>
                    <div class="php-dashboard-grid">
                        <!-- Action 1: Server Info -->
                        <div class="php-demo-card">
                            <div class="php-card-title"><i class="fa-solid fa-server"></i> Server Info</div>
                            <div class="php-card-desc">Fetch details on PHP version, Apache specifications, and server status.</div>
                            <button class="action-btn php-trigger-btn" data-action="server_info" style="background: rgba(167, 139, 250, 0.15); border: 1px solid var(--color-php); color: var(--color-php); box-shadow: none;">
                                Run Query
                            </button>
                        </div>
                        <!-- Action 2: String Process -->
                        <div class="php-demo-card">
                            <div class="php-card-title"><i class="fa-solid fa-key"></i> Crypto Hashing</div>
                            <div class="php-card-desc">Process strings to calculate md5, sha256, base64 encryption options.</div>
                            <div class="control-item">
                                <input type="text" id="php-string-input" placeholder="Enter text to hash..." style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); padding: 0.4rem; border-radius: 4px; color: white; outline: none; font-size: 0.85rem;" value="Hello Tamil Nadu StudyBuddy!">
                            </div>
                            <button class="action-btn php-trigger-btn" data-action="string_processing" style="background: rgba(167, 139, 250, 0.15); border: 1px solid var(--color-php); color: var(--color-php); box-shadow: none;">
                                Run Processing
                            </button>
                        </div>
                        <!-- Action 3: Server Math -->
                        <div class="php-demo-card">
                            <div class="php-card-title"><i class="fa-solid fa-calculator"></i> Remote Calculator</div>
                            <div class="php-card-desc">Send numeric inputs to calculate on server backend variables.</div>
                            <div style="display: flex; gap: 0.5rem;">
                                <input type="number" id="php-calc-num1" value="25" style="width: 30%; background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); padding: 0.4rem; border-radius: 4px; color: white; text-align: center;">
                                <select id="php-calc-op" style="width: 40%; background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); padding: 0.4rem; border-radius: 4px; color: white;">
                                    <option value="add">+</option>
                                    <option value="sub">-</option>
                                    <option value="mul">*</option>
                                    <option value="div">/</option>
                                </select>
                                <input type="number" id="php-calc-num2" value="5" style="width: 30%; background: rgba(0,0,0,0.3); border: 1px solid var(--border-color); padding: 0.4rem; border-radius: 4px; color: white; text-align: center;">
                            </div>
                            <button class="action-btn php-trigger-btn" data-action="math_calc" style="background: rgba(167, 139, 250, 0.15); border: 1px solid var(--color-php); color: var(--color-php); box-shadow: none;">
                                Calculate
                            </button>
                        </div>
                        <!-- Action 4: System Memory -->
                        <div class="php-demo-card">
                            <div class="php-card-title"><i class="fa-solid fa-gauge"></i> Memory Watch</div>
                            <div class="php-card-desc">Probe actual backend memory logs, limits, and server runtime flags.</div>
                            <button class="action-btn php-trigger-btn" data-action="system_status" style="background: rgba(167, 139, 250, 0.15); border: 1px solid var(--color-php); color: var(--color-php); box-shadow: none;">
                                Analyze Memory
                            </button>
                        </div>
                    </div>
                </div>
                <!-- PHP Console Output -->
                <div class="panel">
                    <div class="panel-header">
                        <span>Server Console Response (AJAX)</span>
                        <button class="copy-btn" id="clear-php-btn" style="position: static; font-size: 0.8rem; padding: 0.15rem 0.5rem;"><i class="fa-solid fa-trash-can"></i> Clear</button>
                    </div>
                    <div class="console-output" id="php-console" style="color: #c084fc;" aria-live="polite">
                        <div class="console-line"><span class="console-prompt">&gt;</span>Click any server action to fetch response from backend.php.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Coding Presets Snippets Cards -->
    <section class="playground-section" style="margin-top: 1rem;">
        <h2 class="section-title"><i class="fa-solid fa-tags"></i> Practice Coding Presets</h2>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">Click any snippet card below to automatically load custom boilerplate examples into their respective editors.</p>
        <div class="snippets-list" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem;">
            <div class="snippet-item" data-snippet="html-form">
                <div>
                    <div class="snippet-name">Interactive Input Form</div>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">Styled form with submission handlers</span>
                </div>
                <span class="snippet-lang html">HTML</span>
            </div>
            <div class="snippet-item" data-snippet="css-neumorphic">
                <div>
                    <div class="snippet-name">Neumorphic Glass Button</div>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">Custom shadows and gradients style</span>
                </div>
                <span class="snippet-lang css">CSS</span>
            </div>
            <div class="snippet-item" data-snippet="js-api">
                <div>
                    <div class="snippet-name">Promises & Async/Await</div>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">Fetch mock user data dynamically</span>
                </div>
                <span class="snippet-lang js">JS</span>
            </div>
            <div class="snippet-item" data-snippet="php-hash">
                <div>
                    <div class="snippet-name">Password Encryption Check</div>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">Encrypt values inside backend.php</span>
                </div>
                <span class="snippet-lang php">PHP</span>
            </div>
        </div>
    </section>
</main>

<!-- Custom Toast Notifications Container -->
<div class="toast-container" id="toast-container"></div>

<?php include 'includes/footer.php'; ?>
