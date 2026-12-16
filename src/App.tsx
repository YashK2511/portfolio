import { useState, useEffect, useRef, useCallback } from 'react';
import { profile, education, skills, proofMetrics } from './content/profile';
import { projects } from './content/projects';
import { timeline } from './content/timeline';
import { SnakeGame } from './components/games/SnakeGame';
import { TetrisGame } from './components/games/TetrisGame';
import './index.css';

/* ============================
   Types
   ============================ */
interface WindowState {
  id: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  w: number;
  h: number;
  zIndex: number;
  minimized: boolean;
}

type WindowId = 'terminal' | 'projects' | 'about' | 'experience' | 'techstack' | 'resume' | 'contact' | 'mycomputer' | 'games';

const WINDOW_DEFS: Record<WindowId, { title: string; icon: string; defaultW: number; defaultH: number }> = {
  mycomputer: { title: 'My Computer', icon: 'PC', defaultW: 480, defaultH: 440 },
  terminal: { title: 'TERMINAL.exe', icon: '>_', defaultW: 640, defaultH: 600 },
  projects: { title: 'PROJECTS/', icon: '[]', defaultW: 520, defaultH: 420 },
  about: { title: 'ABOUT_ME.txt', icon: 'i', defaultW: 460, defaultH: 400 },
  experience: { title: 'EXPERIENCE.log', icon: '#', defaultW: 500, defaultH: 420 },
  techstack: { title: 'TECH_STACK.cfg', icon: '{}', defaultW: 440, defaultH: 380 },
  resume: { title: 'RESUME.pdf', icon: 'CV', defaultW: 480, defaultH: 620 },
  contact: { title: 'CONTACT.exe', icon: '@', defaultW: 420, defaultH: 360 },
  games: { title: 'GAMES/', icon: '🎮', defaultW: 600, defaultH: 640 },
};

type ThemeId = 'classic' | 'matrix' | 'amber' | 'cyberpunk' | 'hacker';
type WallpaperId = 'default' | 'matrix' | 'synthwave' | 'teal' | 'void' | 'stars' | 'amber';

interface ThemeDef { id: ThemeId; label: string; desktop: string; titlebar: string; text: string }
const THEMES: ThemeDef[] = [
  { id: 'classic', label: 'Classic Win95', desktop: '#000080', titlebar: '#000080', text: '#ffffff' },
  { id: 'matrix', label: 'Matrix', desktop: '#000a00', titlebar: '#003300', text: '#00ff41' },
  { id: 'amber', label: 'Amber CRT', desktop: '#1a0f00', titlebar: '#3d2800', text: '#ffb000' },
  { id: 'cyberpunk', label: 'Cyberpunk', desktop: '#1a0030', titlebar: '#6b00b3', text: '#e040fb' },
  { id: 'hacker', label: 'Hacker Green', desktop: '#001100', titlebar: '#004400', text: '#33ff33' },
];

interface WallpaperDef { id: WallpaperId; label: string; preview: string }
const WALLPAPERS: WallpaperDef[] = [
  { id: 'default', label: 'Classic Blue', preview: '#000080' },
  { id: 'matrix', label: 'Matrix Rain', preview: '#000a00' },
  { id: 'synthwave', label: 'Synthwave', preview: 'linear-gradient(180deg, #1a0030, #2d1b69)' },
  { id: 'teal', label: 'Win95 Teal', preview: '#008080' },
  { id: 'void', label: 'Deep Void', preview: '#0a0a0a' },
  { id: 'stars', label: 'Pixel Stars', preview: '#0b0b2a' },
  { id: 'amber', label: 'Amber Mesh', preview: '#1a0f00' },
];

const DESKTOP_ICONS: { id: WindowId; label: string; icon: string }[] = [
  { id: 'mycomputer', label: 'My Computer', icon: 'PC' },
  { id: 'terminal', label: 'Terminal', icon: '>_' },
  { id: 'projects', label: 'Projects', icon: '[]' },
  { id: 'about', label: 'About Me', icon: 'i' },
  { id: 'experience', label: 'Experience', icon: '#' },
  { id: 'techstack', label: 'Tech Stack', icon: '{}' },
  { id: 'resume', label: 'Resume', icon: 'CV' },
  { id: 'contact', label: 'Contact', icon: '@' },
  { id: 'games', label: 'Games', icon: '🎮' },
];

/* ============================
   Tips Popup Component
   ============================ */
const TIPS = [
  "🎮 Try classic games! Start → Games → Snake or Tetris",
  "💼 Need a developer? Contact Yash for opportunities!",
  "📄 Download my resume from the Resume window",
  "⌨️ Use the Terminal for quick navigation and info",
  "🎨 Customize your desktop in My Computer → Themes",
  "🖥️ Right-click desktop for quick actions",
];

function TipsPopup({ onClose }: { onClose: () => void }) {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % TIPS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 40,
        right: 8,
        width: 280,
        background: '#ffffcc',
        border: '2px solid #000',
        boxShadow: '2px 2px 0 rgba(0,0,0,0.3)',
        fontFamily: 'var(--pixel)',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: '#000080',
          color: '#fff',
          padding: '4px 8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.85rem',
        }}
      >
        <span>💡 Tip of the Moment</span>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '1rem',
            padding: 0,
            width: 16,
            height: 16,
          }}
          aria-label="Close tips"
          title="Close tips"
        >
          ×
        </button>
      </div>
      <div style={{ padding: '12px', fontSize: '0.85rem', color: '#000', lineHeight: 1.5 }}>
        {TIPS[currentTip]}
      </div>
      <div
        style={{
          padding: '4px 8px',
          borderTop: '1px solid #ccc',
          fontSize: '0.7rem',
          color: '#666',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>Tip {currentTip + 1} of {TIPS.length}</span>
        <button
          onClick={() => setCurrentTip((prev) => (prev + 1) % TIPS.length)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#000080',
            cursor: 'pointer',
            fontSize: '0.7rem',
            padding: 0,
            textDecoration: 'underline',
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

/* ============================
   Boot Screen
   ============================ */
const BOOT_LINES = [
  'YashOS BIOS v1.0',
  'Copyright (C) 2024-2027 Yash Kamble',
  '',
  'Detecting hardware...',
  'CPU: Neural Processing Unit .............. [OK]',
  'RAM: 9.32 / 10.00 CGPA loaded ........... [OK]',
  'GPU: Computer Vision Module .............. [OK]',
  'DISK: 3 Projects mounted ................ [OK]',
  'NET:  GitHub, LinkedIn connected ......... [OK]',
  '',
  'Loading AI & Data Science modules...',
  'Python runtime ........................... [OK]',
  'TensorFlow engine ........................ [OK]',
  'NLP pipeline ............................. [OK]',
  'Compiler toolchain ....................... [OK]',
  '',
  'All systems operational.',
  '',
  'Welcome to YashOS v1.0',
  'Press ENTER to continue...',
];

function BootScreen({ onEnter }: { onEnter: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (visibleLines < BOOT_LINES.length) {
      const t = setTimeout(() => setVisibleLines((v) => v + 1), 120);
      return () => clearTimeout(t);
    } else {
      setShowButton(true);
    }
  }, [visibleLines]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && showButton) onEnter();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [showButton, onEnter]);

  return (
    <div className="boot-screen" role="dialog" aria-label="Boot screen">
      <div className="boot-logo">YashOS v1.0</div>
      <div className="boot-lines" aria-live="polite">
        {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
          <span key={i} className="boot-line">
            {line.includes('[OK]') ? (
              <>{line.replace('[OK]', '')}<span className="boot-ok">[OK]</span></>
            ) : (
              line
            )}
            {'\n'}
          </span>
        ))}
      </div>
      {showButton && (
        <button className="boot-enter-btn" onClick={onEnter} autoFocus>
          [ Enter Portfolio ]
        </button>
      )}
    </div>
  );
}

/* ============================
   Clock
   ============================ */
function Clock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <div className="taskbar-clock">{time}</div>;
}

/* ============================
   Terminal
   ============================ */
interface TermLine { type: 'prompt' | 'output' | 'accent' | 'error' | 'link'; text: string; href?: string }

function buildNeofetch(): TermLine[] {
  return [
    { type: 'accent', text: '                   yash@yashos' },
    { type: 'accent', text: '                   -----------' },
    { type: 'output', text: '       .--.        OS: YashOS v1.0' },
    { type: 'output', text: '      |o_o |       Host: ' + profile.location },
    { type: 'output', text: '      |:_/ |       Kernel: Neural Core' },
    { type: 'output', text: '     //   \\ \\      Uptime: ' + education.duration },
    { type: 'output', text: '    (|     | )     Shell: bash 5.1.16' },
    { type: 'output', text: '   /\'\\_   _/`\\     Resolution: ' + education.cgpa + ' CGPA' },
    { type: 'output', text: '   \\___)=(___/     DE: Portfolio Desktop' },
    { type: 'output', text: '                   WM: YashWM' },
    { type: 'output', text: '                   Theme: ' + (profile.role || 'Developer') },
    { type: 'output', text: '                   Icons: ' + projects.length + ' Projects' },
    { type: 'output', text: '                   Terminal: YashOS Terminal' },
    { type: 'output', text: '                   CPU: ' + education.degree },
    { type: 'output', text: '                   Memory: ' + skills.reduce((a, g) => a + g.skills.length, 0) + ' skills loaded' },
    { type: 'output', text: '' },
    { type: 'accent', text: '   ████████████████████████████' },
  ];
}

function runTerminalCommand(cmd: string): TermLine[] {
  const c = cmd.trim().toLowerCase();
  if (c === '') return [];
  if (c === 'help') return [
    { type: 'accent', text: 'Available commands:' },
    { type: 'output', text: '  help        - Show this help' },
    { type: 'output', text: '  about       - About Yash Kamble' },
    { type: 'output', text: '  projects    - List projects' },
    { type: 'output', text: '  experience  - Work & hackathon history' },
    { type: 'output', text: '  skills      - Technical skills' },
    { type: 'output', text: '  resume      - Download resume' },
    { type: 'output', text: '  contact     - Contact information' },
    { type: 'output', text: '  neofetch    - System info' },
    { type: 'output', text: '  clear       - Clear terminal' },
  ];
  if (c === 'about') return [
    { type: 'accent', text: `${profile.name}` },
    { type: 'output', text: `${profile.role}` },
    { type: 'output', text: `${profile.headline}` },
    { type: 'output', text: '' },
    { type: 'output', text: profile.summary },
    { type: 'output', text: '' },
    { type: 'output', text: `Education: ${education.degree}` },
    { type: 'output', text: `Institution: ${education.institution}, ${education.location}` },
    { type: 'output', text: `Duration: ${education.duration}` },
    { type: 'output', text: `CGPA: ${education.cgpa}` },
  ];
  if (c === 'projects') {
    const lines: TermLine[] = [{ type: 'accent', text: `Found ${projects.length} project(s):` }, { type: 'output', text: '' }];
    projects.forEach((p) => {
      lines.push({ type: 'accent', text: `[${p.category}] ${p.title}` });
      lines.push({ type: 'output', text: `  ${p.tagline}` });
      lines.push({ type: 'output', text: `  ${p.evidence}` });
      if (p.repoUrl) lines.push({ type: 'link', text: `  GitHub: ${p.repoUrl}`, href: p.repoUrl });
      if (p.liveUrl) lines.push({ type: 'link', text: `  Live: ${p.liveUrl}`, href: p.liveUrl });
      if (!p.repoUrl && !p.liveUrl) lines.push({ type: 'output', text: '  Links: Coming Soon' });
      lines.push({ type: 'output', text: '' });
    });
    return lines;
  }
  if (c === 'experience') {
    const lines: TermLine[] = [];
    timeline.forEach((e) => {
      const badge = e.type === 'hackathon' ? '[HACKATHON]' : '[INTERNSHIP]';
      lines.push({ type: 'accent', text: `${badge} ${e.title}` });
      lines.push({ type: 'output', text: `  ${e.organization} | ${e.date}${e.duration ? ` | ${e.duration}` : ''}` });
      e.contributions.forEach((ct) => lines.push({ type: 'output', text: `  > ${ct}` }));
      if (e.outcome) lines.push({ type: 'accent', text: `  -> ${e.outcome}` });
      lines.push({ type: 'output', text: '' });
    });
    return lines;
  }
  if (c === 'skills') {
    const lines: TermLine[] = [];
    skills.forEach((g) => {
      lines.push({ type: 'accent', text: `[${g.category}]` });
      lines.push({ type: 'output', text: `  ${g.skills.join(', ')}` });
    });
    return lines;
  }
  if (c === 'resume') return [
    { type: 'output', text: 'Opening resume download...' },
    { type: 'link', text: 'Click here to download: /yash-kamble-resume.pdf', href: '/yash-kamble-resume.pdf' },
  ];
  if (c === 'contact') {
    const lines: TermLine[] = [
      { type: 'accent', text: 'Contact Information:' },
      { type: 'output', text: `  Email: ${profile.email}` },
    ];
    if (profile.github) lines.push({ type: 'link', text: `  GitHub: ${profile.github}`, href: profile.github });
    if (profile.linkedin) lines.push({ type: 'link', text: `  LinkedIn: ${profile.linkedin}`, href: profile.linkedin });
    if (!profile.github) lines.push({ type: 'output', text: '  GitHub: Coming Soon' });
    if (!profile.linkedin) lines.push({ type: 'output', text: '  LinkedIn: Coming Soon' });
    return lines;
  }
  if (c === 'neofetch') return buildNeofetch();
  if (c === 'clear') return [];
  return [{ type: 'error', text: `Command not found: ${cmd}. Type "help" for available commands.` }];
}

const INIT_CMD = 'sh ./init_portfolio.sh';

function TerminalWindow() {
  const [history, setHistory] = useState<TermLine[]>([
    ...buildNeofetch(),
    { type: 'output', text: '' },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [typingCmd, setTypingCmd] = useState('');
  const [initDone, setInitDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Typing animation on mount
  useEffect(() => {
    let i = 0;
    const type = () => {
      i++;
      setTypingCmd(INIT_CMD.slice(0, i));
      if (i < INIT_CMD.length) {
        setTimeout(type, 55);
      } else {
        // After typing finishes, show output lines sequentially
        setTimeout(() => {
          setHistory(prev => [...prev,
            { type: 'prompt', text: `yash@portfolio:~$ ${INIT_CMD}` },
          ]);
          setTypingCmd('');
          setTimeout(() => {
            setHistory(prev => [...prev,
              { type: 'accent', text: 'Portfolio initialized successfully! ✓' },
            ]);
            setTimeout(() => {
              setHistory(prev => [...prev,
                { type: 'output', text: '' },
                { type: 'output', text: "Type 'help' for commands." },
                { type: 'output', text: '' },
              ]);
              setInitDone(true);
            }, 300);
          }, 400);
        }, 180);
      }
    };
    const start = setTimeout(type, 600);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'auto' }); }, [history, typingCmd]);

  const submit = () => {
    const cmd = input.trim();
    if (!cmd) return;
    setCmdHistory((h) => [cmd, ...h]);
    setHistIdx(-1);
    if (cmd.toLowerCase() === 'clear') {
      setHistory([]); setInput(''); return;
    }
    const promptLine: TermLine = { type: 'prompt', text: `yash@portfolio:~$ ${cmd}` };
    const result = runTerminalCommand(cmd);
    setHistory((h) => [...h, promptLine, ...result]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { submit(); return; }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const next = Math.min(histIdx + 1, cmdHistory.length - 1);
        setHistIdx(next);
        setInput(cmdHistory[next]);
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) { setHistIdx(histIdx - 1); setInput(cmdHistory[histIdx - 1]); }
      else { setHistIdx(-1); setInput(''); }
    }
  };

  return (
    <div className="terminal-content" onClick={() => inputRef.current?.focus()} role="log" aria-label="Terminal output">
      {history.map((line, i) => (
        <span key={i} className="term-line">
          {line.type === 'prompt' && <span className="term-prompt">{line.text}</span>}
          {line.type === 'output' && <span className="term-output">{line.text}</span>}
          {line.type === 'accent' && <span className="term-accent">{line.text}</span>}
          {line.type === 'error' && <span className="term-error">{line.text}</span>}
          {line.type === 'link' && (
            <a className="term-link" href={line.href} target="_blank" rel="noreferrer">{line.text}</a>
          )}
        </span>
      ))}
      {typingCmd && (
        <div className="term-input-row">
          <span className="term-prompt">yash@portfolio:~$ </span>
          <span className="term-output">{typingCmd}</span>
          <span className="cursor-blink" />
        </div>
      )}
      {initDone && (
        <div className="term-input-row">
          <span className="term-prompt">yash@portfolio:~$ </span>
          <input
            ref={inputRef}
            className="term-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
          />
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

/* ============================
   Window Content Panels
   ============================ */
function AboutContent() {
  return (
    <div className="win-panel">
      <div className="win-section">
        <div className="win-label">// IDENTITY</div>
        <div className="win-field"><span className="win-field-key">Name:</span><span className="win-field-val">{profile.name}</span></div>
        <div className="win-field"><span className="win-field-key">Role:</span><span className="win-field-val">{profile.role}</span></div>
        <div className="win-field"><span className="win-field-key">Location:</span><span className="win-field-val">{profile.location}</span></div>
        <div className="win-field"><span className="win-field-key">Email:</span><span className="win-field-val">{profile.email}</span></div>
      </div>
      <div className="win-section">
        <div className="win-label">// HEADLINE</div>
        <div style={{ color: '#000', padding: '4px 0' }}>{profile.headline}</div>
        <div style={{ color: '#333', padding: '4px 0', fontSize: '0.8rem' }}>{profile.summary}</div>
      </div>
      <div className="win-section">
        <div className="win-label">// EDUCATION</div>
        <div className="win-field"><span className="win-field-key">Degree:</span><span className="win-field-val">{education.degree}</span></div>
        <div className="win-field"><span className="win-field-key">Institution:</span><span className="win-field-val">{education.institution}</span></div>
        <div className="win-field"><span className="win-field-key">Duration:</span><span className="win-field-val">{education.duration}</span></div>
        <div className="win-field"><span className="win-field-key">CGPA:</span><span className="win-field-val">{education.cgpa}</span></div>
      </div>
      <div className="win-section">
        <div className="win-label">// COURSEWORK</div>
        {education.coursework.map((c, i) => <div key={i} className="win-list-item">{c}</div>)}
      </div>
      <div className="win-section">
        <div className="win-label">// METRICS</div>
        <div className="metric-grid">
          {proofMetrics.map((m, i) => (
            <div key={i} className="metric-box">
              <span className="metric-val">{m.value}</span>
              <span className="metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsContent() {
  return (
    <div className="win-panel">
      <div className="win-label" style={{ marginBottom: 8 }}>C:\PROJECTS\ - {projects.length} item(s)</div>
      {projects.map((p) => (
        <div key={p.slug} className="project-card">
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
            <span className="project-title">{p.title}</span>
            <span className="retro-tag">{p.category}</span>
            {p.linkStatus === 'coming-soon' && <span style={{ fontFamily: 'var(--pixel)', fontSize: '0.8rem', color: '#808080' }}>[Coming Soon]</span>}
          </div>
          <div className="project-tagline">{p.tagline}</div>
          <div style={{ fontSize: '0.8rem', color: '#444', marginBottom: 4 }}>{p.evidence}</div>
          <div style={{ fontSize: '0.78rem', color: '#555', marginBottom: 4 }}>{p.problem}</div>
          {p.details && (
            <>
              {p.details.keyHighlights && (
                <div style={{ marginBottom: 4 }}>
                  {p.details.keyHighlights.map((h, i) => <div key={i} className="win-list-item" style={{ fontSize: '0.78rem' }}>{h}</div>)}
                </div>
              )}
            </>
          )}
          <div className="tag-row">
            {p.technologies.map((t, i) => <span key={i} className="retro-tag" style={{ fontSize: '0.8rem' }}>{t}</span>)}
          </div>
          <div style={{ marginTop: 4 }}>
            {p.repoUrl ? (
              <a href={p.repoUrl} target="_blank" rel="noreferrer" className="project-link-btn">View Source</a>
            ) : (
              <span className="project-link-btn coming-soon">Source (Coming Soon)</span>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="project-link-btn">Live Demo</a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExperienceContent() {
  return (
    <div className="win-panel">
      <div className="win-label" style={{ marginBottom: 8 }}>EXPERIENCE.log - {timeline.length} entries</div>
      {timeline.map((e) => (
        <div key={e.id} style={{ marginBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.15)', paddingBottom: 8 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
            <span className={e.type === 'hackathon' ? 'badge-hackathon' : 'badge-internship'}>
              {e.type === 'hackathon' ? 'HACKATHON' : 'INTERNSHIP'}
            </span>
            <span style={{ fontFamily: 'var(--pixel)', fontSize: '1.05rem', color: '#000080' }}>{e.title}</span>
          </div>
          <div style={{ fontSize: '0.82rem', color: '#333' }}>
            {e.organization} | {e.date}{e.duration ? ` | ${e.duration}` : ''}
          </div>
          {e.role && <div style={{ fontSize: '0.8rem', color: '#555' }}>Role: {e.role}</div>}
          <div style={{ marginTop: 4 }}>
            {e.contributions.map((ct, i) => <div key={i} className="win-list-item" style={{ fontSize: '0.8rem' }}>{ct}</div>)}
          </div>
          {e.outcome && <div style={{ fontFamily: 'var(--pixel)', fontSize: '0.95rem', color: '#006400', marginTop: 2 }}>Result: {e.outcome}</div>}
          {e.technologies && (
            <div className="tag-row" style={{ marginTop: 4 }}>
              {e.technologies.map((t, i) => <span key={i} className="retro-tag" style={{ fontSize: '0.8rem' }}>{t}</span>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function TechStackContent() {
  return (
    <div className="win-panel">
      <div className="win-label" style={{ marginBottom: 8 }}>TECH_STACK.cfg - {skills.length} categories</div>
      {skills.map((g, i) => (
        <div key={i} className="win-section">
          <div style={{ fontFamily: 'var(--pixel)', fontSize: '1rem', color: '#000080', marginBottom: 2 }}>[{g.category}]</div>
          <div className="tag-row">
            {g.skills.map((s, j) => <span key={j} className="retro-tag">{s}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

function ResumeContent() {
  return (
    <div className="win-panel" style={{ overflowY: 'auto', maxHeight: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid var(--win-border-dark)', paddingBottom: 10 }}>
        <div>
          <div className="win-field-key" style={{ fontFamily: 'var(--pixel)', fontSize: '1.4rem' }}>{profile.name}</div>
          <div className="win-field-val" style={{ fontSize: '0.85rem' }}>{profile.role}</div>
        </div>
        <a
          href="/yash-kamble-resume.pdf"
          download
          className="project-link-btn"
          style={{ fontSize: '0.9rem', padding: '6px 12px' }}
        >
          [ DOWNLOAD .PDF ]
        </a>
      </div>

      <div className="win-section">
        <div className="win-label">// SUMMARY</div>
        <div className="win-field-val" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
          {profile.summary}
        </div>
      </div>

      <div className="win-section">
        <div className="win-label">// EDUCATION</div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="win-field-key" style={{ fontWeight: 'bold' }}>{education.degree}</span>
          <span className="win-field-val" style={{ fontSize: '0.8rem' }}>{education.duration}</span>
        </div>
        <div className="win-field">
          <span className="win-field-val">{education.institution} - CGPA: {education.cgpa}</span>
        </div>
      </div>

      <div className="win-section">
        <div className="win-label">// EXPERIENCE</div>
        {timeline.map((e) => (
          <div key={e.id} style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="win-field-key" style={{ fontWeight: 'bold' }}>{e.title}</span>
              <span className="win-field-val" style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                {e.date}
              </span>
            </div>
            <div className="win-field-val" style={{ fontSize: '0.8rem', opacity: 0.9, marginBottom: 4 }}>
              {e.organization} {e.duration ? `(${e.duration})` : ''}
            </div>
            <ul className="win-list-item" style={{ margin: '4px 0 0 16px', padding: 0, fontSize: '0.8rem' }}>
              {e.contributions.map((c, i) => (
                <li key={i} style={{ marginBottom: 4 }}>{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="win-section">
        <div className="win-label">// SKILLS</div>
        <div className="win-field-val" style={{ fontSize: '0.8rem' }}>
          {skills.map(g => g.skills).flat().slice(0, 15).join(', ')}...
        </div>
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="win-panel">
      <div className="win-label" style={{ marginBottom: 8 }}>CONTACT.exe - Reach Out</div>
      <div className="win-section">
        <div className="win-field">
          <span className="win-field-key">Email:</span>
          <span className="win-field-val"><a href={`mailto:${profile.email}`} className="retro-link">{profile.email}</a></span>
        </div>
        <div className="win-field">
          <span className="win-field-key">GitHub:</span>
          <span className="win-field-val">
            {profile.github ? (
              <a href={profile.github} target="_blank" rel="noreferrer" className="retro-link">{profile.github}</a>
            ) : 'Coming Soon'}
          </span>
        </div>
        <div className="win-field">
          <span className="win-field-key">LinkedIn:</span>
          <span className="win-field-val">
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="retro-link">{profile.linkedin}</a>
            ) : 'Coming Soon'}
          </span>
        </div>
        <div className="win-field">
          <span className="win-field-key">Location:</span>
          <span className="win-field-val">{profile.location}</span>
        </div>
      </div>
      <div className="win-section">
        <div className="win-label">// RESUME</div>
        <div style={{ padding: '4px 0' }}>
          <a href="/yash-kamble-resume.pdf" download className="project-link-btn">Download Resume PDF</a>
        </div>
      </div>
    </div>
  );
}

function GamesContent() {
  const [activeGame, setActiveGame] = useState<'menu' | 'snake' | 'tetris'>('menu');

  if (activeGame === 'snake') {
    return (
      <div className="win-panel">
        <button
          onClick={() => setActiveGame('menu')}
          style={{
            marginBottom: '8px',
            padding: '4px 8px',
            fontFamily: 'var(--pixel)',
            fontSize: '0.8rem',
            background: '#c0c0c0',
            border: '2px outset #fff',
            cursor: 'pointer',
          }}
        >
          ← Back to Games Menu
        </button>
        <SnakeGame />
      </div>
    );
  }

  if (activeGame === 'tetris') {
    return (
      <div className="win-panel">
        <button
          onClick={() => setActiveGame('menu')}
          style={{
            marginBottom: '8px',
            padding: '4px 8px',
            fontFamily: 'var(--pixel)',
            fontSize: '0.8rem',
            background: '#c0c0c0',
            border: '2px outset #fff',
            cursor: 'pointer',
          }}
        >
          ← Back to Games Menu
        </button>
        <TetrisGame />
      </div>
    );
  }

  return (
    <div className="win-panel">
      <div className="win-label" style={{ marginBottom: 12 }}>GAMES/ - Classic Retro Games</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          onClick={() => setActiveGame('snake')}
          style={{
            padding: '16px',
            background: '#c0c0c0',
            border: '2px outset #fff',
            cursor: 'pointer',
            fontFamily: 'var(--pixel)',
          }}
          onMouseDown={(e) => (e.currentTarget.style.border = '2px inset #fff')}
          onMouseUp={(e) => (e.currentTarget.style.border = '2px outset #fff')}
          onMouseLeave={(e) => (e.currentTarget.style.border = '2px outset #fff')}
        >
          <div style={{ fontSize: '1.1rem', marginBottom: 4, color: '#000080' }}>🐍 SNAKE.exe</div>
          <div style={{ fontSize: '0.8rem', color: '#555' }}>
            Classic snake game. Eat food, grow longer, avoid hitting yourself!
          </div>
        </div>

        <div
          onClick={() => setActiveGame('tetris')}
          style={{
            padding: '16px',
            background: '#c0c0c0',
            border: '2px outset #fff',
            cursor: 'pointer',
            fontFamily: 'var(--pixel)',
          }}
          onMouseDown={(e) => (e.currentTarget.style.border = '2px inset #fff')}
          onMouseUp={(e) => (e.currentTarget.style.border = '2px outset #fff')}
          onMouseLeave={(e) => (e.currentTarget.style.border = '2px outset #fff')}
        >
          <div style={{ fontSize: '1.1rem', marginBottom: 4, color: '#000080' }}>🧱 TETRIS.exe</div>
          <div style={{ fontSize: '0.8rem', color: '#555' }}>
            Arrange falling blocks to clear lines. Rotate and stack strategically!
          </div>
        </div>
      </div>

      <div style={{ marginTop: 16, fontSize: '0.75rem', color: '#666', borderTop: '1px solid #999', paddingTop: 8 }}>
        <div>💡 Tip: Use arrow keys to control the games</div>
        <div>Press SPACE to pause during gameplay</div>
      </div>
    </div>
  );
}

/* ============================
   My Computer / Settings Panel
   ============================ */
function MyComputerContent({
  theme,
  wallpaper,
  crtEnabled,
  onThemeChange,
  onWallpaperChange,
  onCrtToggle,
}: {
  theme: ThemeId;
  wallpaper: WallpaperId;
  crtEnabled: boolean;
  onThemeChange: (t: ThemeId) => void;
  onWallpaperChange: (w: WallpaperId) => void;
  onCrtToggle: (on: boolean) => void;
}) {
  const [activeTab, setActiveTab] = useState<'system' | 'wallpaper' | 'theme'>('system');

  return (
    <div className="win-panel">
      <div className="settings-tabs">
        <button
          className={`settings-tab ${activeTab === 'system' ? 'active' : ''}`}
          onClick={() => setActiveTab('system')}
        >
          System
        </button>
        <button
          className={`settings-tab ${activeTab === 'wallpaper' ? 'active' : ''}`}
          onClick={() => setActiveTab('wallpaper')}
        >
          Wallpaper
        </button>
        <button
          className={`settings-tab ${activeTab === 'theme' ? 'active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          Themes
        </button>
      </div>

      {activeTab === 'system' && (
        <>
          <div className="settings-group">
            <div className="settings-group-title">System Properties</div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">OS:</span>
              <span className="sysinfo-val">YashOS v1.0 (Build 2024.2027)</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Processor:</span>
              <span className="sysinfo-val">Neural Core @ {education.cgpa} CGPA</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Memory:</span>
              <span className="sysinfo-val">{education.degree}</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Institution:</span>
              <span className="sysinfo-val">{education.institution}</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Registered to:</span>
              <span className="sysinfo-val">{profile.name}</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Location:</span>
              <span className="sysinfo-val">{profile.location}</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Projects:</span>
              <span className="sysinfo-val">{projects.length} installed</span>
            </div>
            <div className="sysinfo-field">
              <span className="sysinfo-key">Skills:</span>
              <span className="sysinfo-val">{skills.reduce((a, g) => a + g.skills.length, 0)} modules loaded</span>
            </div>
          </div>
          <div className="settings-group">
            <div className="settings-group-title">Display</div>
            <div className="settings-toggle">
              <input
                type="checkbox"
                id="crt-toggle"
                className="retro-checkbox"
                checked={crtEnabled}
                onChange={(e) => onCrtToggle(e.target.checked)}
              />
              <label htmlFor="crt-toggle">CRT Scanlines Effect</label>
            </div>
          </div>
        </>
      )}

      {activeTab === 'wallpaper' && (
        <div className="settings-group">
          <div className="settings-group-title">Select Wallpaper</div>
          <div className="wallpaper-grid">
            {WALLPAPERS.map((wp) => (
              <div
                key={wp.id}
                className={`wallpaper-swatch ${wallpaper === wp.id ? 'selected' : ''}`}
                style={{ background: wp.preview }}
                onClick={() => onWallpaperChange(wp.id)}
                role="button"
                tabIndex={0}
                aria-label={`Wallpaper: ${wp.label}`}
                aria-pressed={wallpaper === wp.id}
                onKeyDown={(e) => { if (e.key === 'Enter') onWallpaperChange(wp.id); }}
              >
                <span className="wallpaper-swatch-label">{wp.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'theme' && (
        <div className="settings-group">
          <div className="settings-group-title">Select Theme</div>
          {THEMES.map((t) => (
            <div
              key={t.id}
              className={`theme-option ${theme === t.id ? 'selected' : ''}`}
              onClick={() => onThemeChange(t.id)}
              role="button"
              tabIndex={0}
              aria-label={`Theme: ${t.label}`}
              aria-pressed={theme === t.id}
              onKeyDown={(e) => { if (e.key === 'Enter') onThemeChange(t.id); }}
            >
              <div className="theme-preview" style={{ background: t.desktop, flexDirection: 'column' }}>
                <div className="theme-preview-bar" style={{ background: t.titlebar }} />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: t.text, fontSize: '7px', fontFamily: 'var(--pixel)' }}>Aa</span>
                </div>
              </div>
              <span className="theme-option-label">{t.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================
   Retro Window Component
   ============================ */
function RetroWindow({
  win,
  isActive,
  onClose,
  onFocus,
  onMinimize,
  onDragStart,
  children,
}: {
  win: WindowState;
  isActive: boolean;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  onDragStart: (e: React.MouseEvent) => void;
  children: React.ReactNode;
}) {
  if (win.minimized) return null;

  return (
    <div
      className="retro-window"
      style={{
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.zIndex,
      }}
      onMouseDown={onFocus}
      role="dialog"
      aria-label={win.title}
    >
      <div
        className={`retro-window-titlebar ${isActive ? '' : 'inactive'}`}
        onMouseDown={onDragStart}
      >
        <span className="retro-window-title">{win.title}</span>
        <div className="retro-window-controls">
          <button className="win-ctrl-btn" onClick={onMinimize} aria-label="Minimize" title="Minimize">_</button>
          <button className="win-ctrl-btn close-btn" onClick={onClose} aria-label="Close" title="Close">X</button>
        </div>
      </div>
      <div className="retro-window-content">
        {children}
      </div>
    </div>
  );
}

/* ============================
   Main Desktop App
   ============================ */
function App() {
  const [booted, setBooted] = useState(false);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWinId, setActiveWinId] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [topZ, setTopZ] = useState(10);
  const [isMobile, setIsMobile] = useState(false);
  const [theme, setTheme] = useState<ThemeId>('classic');
  const [wallpaper, setWallpaper] = useState<WallpaperId>('default');
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [showTips, setShowTips] = useState(true);

  // Dragging state
  const dragRef = useRef<{ winId: string; offsetX: number; offsetY: number } | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    setStartMenuOpen(false);
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        const newZ = topZ + 1;
        setTopZ(newZ);
        return prev.map((w) => w.id === id ? { ...w, minimized: false, zIndex: newZ } : w);
      }
      const def = WINDOW_DEFS[id];
      const count = prev.length;
      const newZ = topZ + 1;
      setTopZ(newZ);
      const vw = window.innerWidth;
      const vh = window.innerHeight - 32;
      const w = Math.min(def.defaultW, vw - 20);
      const h = Math.min(def.defaultH, vh - 20);
      const x = Math.min(100 + count * 30, vw - w - 10);
      const y = Math.min(40 + count * 30, vh - h - 10);
      const win: WindowState = { id, title: def.title, icon: def.icon, x, y, w, h, zIndex: newZ, minimized: false };
      return [...prev, win];
    });
    setActiveWinId(id);
  }, [topZ]);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeWinId === id) setActiveWinId(null);
  }, [activeWinId]);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, minimized: true } : w));
    if (activeWinId === id) setActiveWinId(null);
  }, [activeWinId]);

  const focusWindow = useCallback((id: string) => {
    const newZ = topZ + 1;
    setTopZ(newZ);
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, zIndex: newZ } : w));
    setActiveWinId(id);
    setStartMenuOpen(false);
    setContextMenu(null);
  }, [topZ]);

  const handleTaskbarClick = useCallback((id: string) => {
    setContextMenu(null);
    setWindows((prev) => {
      const win = prev.find((w) => w.id === id);
      if (!win) return prev;
      if (win.minimized) {
        const newZ = topZ + 1;
        setTopZ(newZ);
        setActiveWinId(id);
        return prev.map((w) => w.id === id ? { ...w, minimized: false, zIndex: newZ } : w);
      }
      if (activeWinId === id) {
        setActiveWinId(null);
        return prev.map((w) => w.id === id ? { ...w, minimized: true } : w);
      }
      const newZ = topZ + 1;
      setTopZ(newZ);
      setActiveWinId(id);
      return prev.map((w) => w.id === id ? { ...w, zIndex: newZ } : w);
    });
  }, [topZ, activeWinId]);

  // Dragging logic
  const onDragStart = useCallback((winId: string, e: React.MouseEvent) => {
    if (isMobile) return;
    e.preventDefault();
    const win = windows.find((w) => w.id === winId);
    if (!win) return;
    dragRef.current = { winId, offsetX: e.clientX - win.x, offsetY: e.clientY - win.y };
    focusWindow(winId);
  }, [windows, isMobile, focusWindow]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragRef.current) return;
      const { winId, offsetX, offsetY } = dragRef.current;
      setWindows((prev) => prev.map((w) =>
        w.id === winId ? { ...w, x: e.clientX - offsetX, y: Math.max(0, e.clientY - offsetY) } : w
      ));
    };
    const onMouseUp = () => { dragRef.current = null; };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => { window.removeEventListener('mousemove', onMouseMove); window.removeEventListener('mouseup', onMouseUp); };
  }, []);

  const handleDesktopContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  }, []);

  const renderWindowContent = (id: string) => {
    switch (id) {
      case 'terminal': return <TerminalWindow />;
      case 'projects': return <ProjectsContent />;
      case 'about': return <AboutContent />;
      case 'experience': return <ExperienceContent />;
      case 'techstack': return <TechStackContent />;
      case 'resume': return <ResumeContent />;
      case 'contact': return <ContactContent />;
      case 'games': return <GamesContent />;
      case 'mycomputer': return (
        <MyComputerContent
          theme={theme}
          wallpaper={wallpaper}
          crtEnabled={crtEnabled}
          onThemeChange={setTheme}
          onWallpaperChange={setWallpaper}
          onCrtToggle={setCrtEnabled}
        />
      );
      default: return null;
    }
  };

  // Boot screen
  if (!booted) {
    return <BootScreen onEnter={() => setBooted(true)} />;
  }

  // Mobile: show stacked panels
  if (isMobile) {
    return (
      <div className={crtEnabled ? '' : 'no-crt'} data-theme={theme !== 'classic' ? theme : undefined} data-wallpaper={wallpaper !== 'default' ? wallpaper : undefined}>
        <div className="crt-overlay" />
        {/* Mobile taskbar at top */}
        <div className="taskbar">
          <button
            className={`start-button ${startMenuOpen ? 'active' : ''}`}
            onClick={() => setStartMenuOpen(!startMenuOpen)}
            aria-label="Start menu"
            aria-expanded={startMenuOpen}
          >
            START
          </button>
          <div className="taskbar-divider" />
          <div className="taskbar-buttons" />
          <Clock />
        </div>
        {startMenuOpen && (
          <div className="start-menu" style={{ bottom: 'auto', top: 32 }} role="menu" aria-label="Start menu">
            <div className="start-menu-sidebar"><span className="start-menu-brand">YashOS</span></div>
            <div className="start-menu-items">
              {DESKTOP_ICONS.map((ic) => (
                <div
                  key={ic.id}
                  className="start-menu-item"
                  role="menuitem"
                  tabIndex={0}
                  onClick={() => { openWindow(ic.id); setStartMenuOpen(false); }}
                  onKeyDown={(e) => { if (e.key === 'Enter') { openWindow(ic.id); setStartMenuOpen(false); } }}
                >
                  <span>[{ic.icon}]</span> {ic.label}
                </div>
              ))}
            </div>
          </div>
        )}
        {/* Mobile stacked panels - all open by default */}
        <div style={{ background: 'var(--os-bg)', minHeight: '100vh', paddingBottom: 8 }}>
          {DESKTOP_ICONS.map((ic) => (
            <div key={ic.id} className="retro-window" style={{ position: 'static', width: '100%', marginBottom: 0 }}>
              <div className="retro-window-titlebar">
                <span className="retro-window-title">{WINDOW_DEFS[ic.id].title}</span>
              </div>
              <div className="retro-window-content">
                {renderWindowContent(ic.id)}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop view
  return (
    <div className={crtEnabled ? '' : 'no-crt'} data-theme={theme !== 'classic' ? theme : undefined} data-wallpaper={wallpaper !== 'default' ? wallpaper : undefined}>
      <div className="crt-overlay" />

      {/* Desktop area */}
      <div
        className="desktop"
        onClick={() => { setStartMenuOpen(false); setContextMenu(null); }}
        onContextMenu={handleDesktopContextMenu}
      >
        {/* Available to Work Indicator */}
        <div
          style={{
            position: 'fixed',
            top: 8,
            right: 8,
            background: '#c0c0c0',
            border: '2px outset #fff',
            padding: '6px 12px',
            fontFamily: 'var(--pixel)',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            zIndex: 1000,
            boxShadow: '2px 2px 0 rgba(0,0,0,0.2)',
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#00ff00',
              boxShadow: '0 0 8px #00ff00',
              animation: 'pulse 2s infinite',
            }}
          />
          <span style={{ color: '#000' }}>Available to Work</span>
        </div>

        {/* Desktop Icons */}
        <div className="desktop-icons-grid">
          {DESKTOP_ICONS.map((ic) => (
            <div
              key={ic.id}
              className="desktop-icon"
              tabIndex={0}
              role="button"
              aria-label={`Open ${ic.label}`}
              onDoubleClick={() => openWindow(ic.id)}
              onKeyDown={(e) => { if (e.key === 'Enter') openWindow(ic.id); }}
            >
              <span className="desktop-icon-img">[{ic.icon}]</span>
              <span className="desktop-icon-label">{ic.label}</span>
            </div>
          ))}
        </div>

        {/* Windows */}
        {windows.map((win) => (
          <RetroWindow
            key={win.id}
            win={win}
            isActive={activeWinId === win.id}
            onClose={() => closeWindow(win.id)}
            onFocus={() => focusWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onDragStart={(e) => onDragStart(win.id, e)}
          >
            {renderWindowContent(win.id)}
          </RetroWindow>
        ))}
      </div>

      {/* Taskbar */}
      <div className="taskbar" onClick={(e) => e.stopPropagation()}>
        <button
          className={`start-button ${startMenuOpen ? 'active' : ''}`}
          onClick={() => setStartMenuOpen((o) => !o)}
          aria-label="Start menu"
          aria-expanded={startMenuOpen}
        >
          START
        </button>
        <div className="taskbar-divider" />
        <div className="taskbar-buttons">
          {windows.map((win) => (
            <button
              key={win.id}
              className={`taskbar-btn ${activeWinId === win.id && !win.minimized ? 'active' : ''}`}
              onClick={() => handleTaskbarClick(win.id)}
              title={win.title}
            >
              {win.title}
            </button>
          ))}
        </div>
        <Clock />
      </div>

      {/* Start Menu */}
      {startMenuOpen && (
        <div className="start-menu" role="menu" aria-label="Start menu">
          <div className="start-menu-sidebar">
            <span className="start-menu-brand">YashOS</span>
          </div>
          <div className="start-menu-items">
            {DESKTOP_ICONS.map((ic) => (
              <div
                key={ic.id}
                className="start-menu-item"
                role="menuitem"
                tabIndex={0}
                onClick={() => { openWindow(ic.id); setStartMenuOpen(false); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { openWindow(ic.id); setStartMenuOpen(false); } }}
              >
                <span>[{ic.icon}]</span> {ic.label}
              </div>
            ))}
            <div className="start-menu-separator" />
            <div
              className="start-menu-item"
              role="menuitem"
              tabIndex={0}
              onClick={() => setStartMenuOpen(false)}
              onKeyDown={(e) => { if (e.key === 'Enter') setStartMenuOpen(false); }}
            >
              <span>[X]</span> Close Menu
            </div>
          </div>
        </div>
      )}

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="context-menu"
          style={{
            left: contextMenu.x,
            top: contextMenu.y,
            zIndex: topZ + 100
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="context-menu-item" onClick={() => window.location.reload()}>
            Refresh
          </div>
          <div className="context-menu-separator" />
          <div className="context-menu-item" onClick={() => { openWindow('terminal'); setContextMenu(null); }}>
            Open Terminal
          </div>
          <div className="context-menu-item" onClick={() => { openWindow('mycomputer'); setContextMenu(null); }}>
            Properties
          </div>
          <div className="context-menu-item" onClick={() => { openWindow('resume'); setContextMenu(null); }}>
            Resume
          </div>
        </div>
      )}

      {/* Tips Popup */}
      {showTips && <TipsPopup onClose={() => setShowTips(false)} />}
    </div>
  );
}

export default App;
