/**
 * Interactive Mainframe CLI Terminal Emulator
 * Emulates a classified 1987 Unix-like terminal environment
 */

class MainframeTerminal {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.body = this.container.querySelector('.terminal-body');
    this.input = this.container.querySelector('.term-input');
    this.history = [];
    this.historyIndex = -1;

    this.commands = {
      help: () => this.cmdHelp(),
      projects: () => this.cmdProjects(),
      skills: () => this.cmdSkills(),
      bio: () => this.cmdBio(),
      whoami: () => this.cmdBio(),
      contact: () => this.cmdContact(),
      clear: () => this.cmdClear(),
      resume: () => this.cmdResume(),
      repo: (args) => this.cmdRepo(args),
      matrix: () => this.cmdMatrix(),
      date: () => `CURRENT SYS TIME: ${new Date().toUTCString()} // LOCATION: CHENNAI_IN`,
      sudo: () => `ACCESS DENIED: Operator 'guest' does not possess root clearance level 5.`
    };

    this.init();
  }

  init() {
    if (!this.input) return;

    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const line = this.input.value.trim();
        if (line) {
          this.history.push(line);
          this.historyIndex = this.history.length;
          this.execute(line);
          this.input.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        if (this.history.length && this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      }
    });

    // Handle Quick Command Chips
    const chips = document.querySelectorAll('.term-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) {
          this.execute(cmd);
          this.input.focus();
        }
      });
    });
  }

  execute(rawCommand) {
    // Print User Prompt Line
    this.printLine(`<span style="color: var(--neon-green)">guest@rishi:~$</span> <span style="color: #fff">${this.escapeHtml(rawCommand)}</span>`);

    const parts = rawCommand.toLowerCase().trim().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    if (cmd in this.commands) {
      const output = this.commands[cmd](args);
      if (output) {
        this.printLine(output);
      }
    } else {
      this.printLine(`<span style="color: #ff5f56">Command not found: '${this.escapeHtml(cmd)}'. Type <strong style="color: var(--neon-cyan)">help</strong> for available operations.</span>`);
    }

    this.scrollToBottom();
  }

  printLine(htmlContent) {
    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = htmlContent;
    this.body.appendChild(line);
  }

  scrollToBottom() {
    this.body.scrollTop = this.body.scrollHeight;
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // --- COMMAND IMPLEMENTATIONS ---

  cmdHelp() {
    return `
<span style="color: var(--neon-cyan)">=== MAINFRAME AVAILABLE COMMANDS ===</span>
  <strong style="color: var(--neon-green)">help</strong>        - Display this operations list
  <strong style="color: var(--neon-green)">projects</strong>    - List all 14 active & experimental project repositories
  <strong style="color: var(--neon-green)">skills</strong>      - Print full-stack, AI/ML, and systems capability matrix
  <strong style="color: var(--neon-green)">bio</strong>         - View developer background, focus areas & location
  <strong style="color: var(--neon-green)">contact</strong>     - Get communication channels (GitHub, Email, LinkedIn)
  <strong style="color: var(--neon-green)">resume</strong>      - Print core background & experience overview
  <strong style="color: var(--neon-green)">matrix</strong>      - Trigger classified system simulation
  <strong style="color: var(--neon-green)">date</strong>        - Print real-time telemetry timestamp
  <strong style="color: var(--neon-green)">clear</strong>       - Flush terminal buffer screen
    `;
  }

  cmdProjects() {
    if (typeof PROJECTS_DATA === 'undefined') return "Project catalog loading...";
    
    let out = `<span style="color: var(--neon-cyan)">=== RISHI REPOSITORY CATALOG (14 REPOS) ===</span><br/>`;
    PROJECTS_DATA.forEach((p, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const live = p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" style="color: var(--neon-cyan); text-decoration: underline;">[DEMO]</a>` : `<span style="color: var(--text-muted)">[BACKEND/SERVICE]</span>`;
      out += `[${num}] ${p.icon} <strong style="color: #fff">${p.title}</strong> (${p.tierLabel}) — ${live}<br/>
      <span style="color: var(--text-secondary); font-size: 0.8rem;">↳ ${p.tagline}</span><br/>`;
    });
    return out;
  }

  cmdSkills() {
    return `
<span style="color: var(--neon-cyan)">=== OPERATOR TECHNICAL PROFILE ===</span>
<span style="color: var(--neon-cyan)">[FRONTEND]</span> React 18, TypeScript, Next.js, Three.js, WebGL, Tailwind CSS 4, HTML5 Canvas
<span style="color: var(--neon-magenta)">[BACKEND]</span>  Spring Boot 3, FastAPI (Python), Node.js, PostgreSQL, MongoDB, Redis
<span style="color: var(--neon-green)">[AI & ML]</span>  Google Gemini AI, OpenCV, Scikit-learn, XGBoost, Pandas, NumPy, DSP
<span style="color: var(--neon-amber)">[DEVOPS]</span>   Docker, Vercel, Netlify, Railway, Supabase, AES-256 Security
    `;
  }

  cmdBio() {
    return `
<span style="color: var(--neon-cyan)">OPERATOR ID:</span> Rishi
<span style="color: var(--neon-cyan)">ROLE:</span> Full-Stack Developer & Tech Enthusiast
<span style="color: var(--neon-cyan)">BASE:</span> Chennai, India (13.0827° N, 80.2707° E)
<span style="color: var(--neon-cyan)">STATS:</span> 161 GitHub Contributions · 14 Repositories · 7 Flagships
<span style="color: var(--neon-cyan)">FOCUS:</span> Full-Stack Systems, AI/ML Integrations & Geospatial Intelligence
    `;
  }

  cmdContact() {
    return `
<span style="color: var(--neon-cyan)">=== DIRECT COMMUNICATION CHANNELS ===</span>
  <strong style="color: #fff">GitHub:</strong>   <a href="https://github.com/Rishi006knight" target="_blank" style="color: var(--neon-cyan);">github.com/Rishi006knight</a>
  <strong style="color: #fff">Portfolio:</strong> <a href="https://portfolio-five-theta-812q8o42et.vercel.app/" target="_blank" style="color: var(--neon-cyan);">portfolio-v1.vercel.app</a>
  <strong style="color: #fff">Location:</strong>  Chennai, India
    `;
  }

  cmdResume() {
    return `
<span style="color: var(--neon-green)">[SUMMARY]</span> Rishi is a Full-Stack Engineer building enterprise web platforms, AI/ML systems, and high-performance data applications.
<span style="color: var(--neon-cyan)">[FLAGSHIPS]</span> FastRailapp (Spring Boot + React), FleetDispatch (Logistics ML + GIS), OceanShield OPS (Maritime Security), Space Race (3D WebGL).
    `;
  }

  cmdMatrix() {
    return `<span style="color: var(--neon-green)">SYSTEM ALERT: Mainframe diagnostic simulation unlocked. All 14 subsystems running at 100% efficiency.</span>`;
  }

  cmdClear() {
    this.body.innerHTML = '';
    return null;
  }
}

window.MainframeTerminal = MainframeTerminal;
