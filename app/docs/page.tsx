"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Command, ChevronRight, BookOpen, Shield, Zap, Key, Smartphone, Terminal, ArrowLeft, Download, Settings, Play, AlertCircle } from 'lucide-react';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-slate-950 rounded-2xl p-6 my-4 font-mono text-sm text-slate-300 border border-slate-800 overflow-x-auto leading-loose">
    {children}
  </div>
);

const Step = ({ num, title, children }: { num: number; title: string; children: React.ReactNode }) => (
  <div className="flex gap-5 items-start mb-10">
    <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-sm shadow-lg shadow-slate-900/10">
      {num}
    </div>
    <div className="flex-grow pt-0.5">
      <h3 className="font-bold text-xl mb-3 text-slate-900">{title}</h3>
      {children}
    </div>
  </div>
);

const Alert = ({ type, children }: { type: 'info' | 'warning'; children: React.ReactNode }) => (
  <div className={`flex gap-3 p-5 rounded-2xl border mb-6 ${type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-blue-50 border-blue-100 text-blue-900'}`}>
    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
    <p className="text-sm font-medium leading-relaxed">{children}</p>
  </div>
);

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('introduction');

  const sections = [
    { id: 'introduction',    title: 'Introduction',     icon: <BookOpen size={16} /> },
    { id: 'installation',    title: 'Installation',     icon: <Download size={16} /> },
    { id: 'api-keys',        title: 'API Keys Setup',   icon: <Key size={16} /> },
    { id: 'whatsapp',        title: 'WhatsApp Setup',   icon: <Smartphone size={16} /> },
    { id: 'running',         title: 'Running the Agent',icon: <Play size={16} /> },
    { id: 'configuration',   title: 'Configuration',    icon: <Settings size={16} /> },
    { id: 'security',        title: 'Security & Vault', icon: <Shield size={16} /> },
    { id: 'cli',             title: 'CLI Reference',    icon: <Terminal size={16} /> },
  ];

  const content: Record<string, React.ReactNode> = {
    introduction: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">Introduction</h1>
        <p className="text-slate-500 text-base font-medium mb-2">theITguy v1.0.0-beta · Windows · Python 3.10+</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>
        <p className="text-slate-600 text-lg mb-6 leading-relaxed">
          <strong className="text-slate-900">theITguy</strong> is an autonomous, proactive IT agent that runs silently on your Windows PC and manages it entirely via WhatsApp. It monitors your system in real-time, detects problems before they crash your machine, and texts you asking for permission to fix them.
        </p>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          You never need to open a dashboard or read a log file. Just reply <strong className="text-slate-900">"Yes"</strong> to approve a fix.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { title: 'LLM Brain', desc: 'Powered by Claude via OpenRouter. Understands your system logs and makes intelligent repair decisions.' },
            { title: 'WhatsApp Interface', desc: 'All interactions happen over your personal WhatsApp via Twilio.' },
            { title: 'Proactive Monitoring', desc: 'CPU, RAM, Disk, and Temp are watched 24/7 with configurable thresholds.' },
            { title: 'Encrypted Vault', desc: 'Credentials stored locally with AES encryption. Nothing leaves your machine.' },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">{f.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </>
    ),

    installation: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">Installation</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Estimated time: ~5 minutes</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <Alert type="info">
          Before you begin, you need <strong>Python 3.10+</strong> and <strong>Node.js 18+</strong> installed on your PC. Download Python from <a href="https://python.org/downloads" className="underline">python.org</a> (check &quot;Add Python to PATH&quot;) and Node from <a href="https://nodejs.org" className="underline">nodejs.org</a>.
        </Alert>

        <Step num={1} title="Download the Package">
          <p className="text-slate-500 mb-4 leading-relaxed">Click the button below to download the automated installer, or clone the repository manually.</p>
          <a href="/theITguy_Installer.bat" download className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-slate-900/10">
            <Download size={16} />
            Download Installer (.bat)
          </a>
          <p className="text-slate-400 text-sm mt-4">Or manually clone via Git:</p>
          <CodeBlock>git clone https://github.com/theitguy/app.git<br/>cd theitguy-app</CodeBlock>
        </Step>

        <Step num={2} title="Run setup.bat">
          <p className="text-slate-500 mb-4 leading-relaxed">Double-click <strong className="text-slate-700">setup.bat</strong> in the extracted folder. This will automatically:</p>
          <ul className="space-y-2 text-slate-500 text-sm mb-4">
            {[
              'Install all Node.js frontend dependencies (npm install)',
              'Install all Python backend dependencies (pip install -r requirements.txt)',
              'Install Playwright browsers for autonomous web research',
              'Create your backend/.env file from the template',
            ].map((item) => (
              <li key={item} className="flex gap-2 items-start">
                <span className="text-blue-600 font-bold mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </Step>

        <Step num={3} title="Configure API Keys">
          <p className="text-slate-500 leading-relaxed">Open <code className="bg-slate-100 px-2 py-0.5 rounded-lg font-mono text-xs">backend/.env</code> in Notepad and fill in your keys. See the <button onClick={() => setActiveSection('api-keys')} className="text-blue-600 font-bold underline">API Keys Setup</button> section for full instructions.</p>
        </Step>

        <Step num={4} title="Launch the Agent">
          <p className="text-slate-500 mb-3 leading-relaxed">Once your keys are saved, launch the full system:</p>
          <CodeBlock>npm run dev</CodeBlock>
          <p className="text-slate-500 text-sm">Or double-click <code className="bg-slate-100 px-2 py-0.5 rounded-lg font-mono text-xs">start.bat</code>. The Electron dashboard will open and the Python monitoring daemon will start in the background.</p>
        </Step>
      </>
    ),

    'api-keys': (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">API Keys Setup</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Required before first launch</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <p className="text-slate-600 mb-8 leading-relaxed">theITguy uses two external services: <strong className="text-slate-900">OpenRouter</strong> for the AI brain and <strong className="text-slate-900">Twilio</strong> for WhatsApp messaging. Both have free tiers sufficient to get started.</p>

        <h2 className="text-2xl font-bold font-heading mb-6 text-slate-900">1. OpenRouter (AI Brain)</h2>
        <Alert type="info">OpenRouter gives you access to Claude 3.5 Sonnet — the model powering theITguy&apos;s decision-making. The free tier includes $5 of credits.</Alert>
        <ol className="space-y-3 text-slate-600 text-sm mb-8">
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">1.</span>Go to <a href="https://openrouter.ai/keys" className="text-blue-600 underline">openrouter.ai/keys</a> and create a free account.</li>
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">2.</span>Click <strong>&quot;Create Key&quot;</strong> and copy the key (starts with <code className="bg-slate-100 px-1 rounded text-xs">sk-or-v1-</code>).</li>
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">3.</span>Paste it into <code className="bg-slate-100 px-1 rounded text-xs">backend/.env</code>:</li>
        </ol>
        <CodeBlock>OPENROUTER_API_KEY=sk-or-v1-your-key-here</CodeBlock>

        <h2 className="text-2xl font-bold font-heading mb-6 text-slate-900 mt-10">2. Twilio (WhatsApp)</h2>
        <Alert type="warning">Twilio&apos;s WhatsApp Sandbox is free. You need a Twilio account and to join the sandbox from your phone number once.</Alert>
        <ol className="space-y-3 text-slate-600 text-sm mb-6">
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">1.</span>Sign up at <a href="https://twilio.com" className="text-blue-600 underline">twilio.com</a> (free).</li>
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">2.</span>Go to <strong>Console → Messaging → Try it out → Send a WhatsApp message</strong>.</li>
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">3.</span>Copy your Account SID, Auth Token, and the sandbox phone number.</li>
          <li className="flex gap-2"><span className="font-bold text-slate-900 w-5">4.</span>Add them to your <code className="bg-slate-100 px-1 rounded text-xs">backend/.env</code>:</li>
        </ol>
        <CodeBlock>
          TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx<br/>
          TWILIO_AUTH_TOKEN=your_auth_token_here<br/>
          TWILIO_PHONE_NUMBER=whatsapp:+14155238886<br/>
          USER_PHONE_NUMBER=whatsapp:+1YOURPHONE
        </CodeBlock>
      </>
    ),

    whatsapp: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">WhatsApp Setup</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Connect your phone to the agent</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <Step num={1} title="Join the Twilio Sandbox">
          <p className="text-slate-500 mb-3 leading-relaxed">From your personal WhatsApp, send the following message to the Twilio Sandbox number (<strong className="text-slate-700">+1 415 523 8886</strong>):</p>
          <CodeBlock>join [your-sandbox-code]</CodeBlock>
          <p className="text-slate-400 text-sm">Your sandbox code is shown in the Twilio Console under Messaging → WhatsApp Sandbox.</p>
        </Step>

        <Step num={2} title="Test the Connection">
          <p className="text-slate-500 mb-3 leading-relaxed">Once the system is running, send <strong className="text-slate-700">&quot;Hello&quot;</strong> to the same Twilio number. theITguy should respond within seconds.</p>
        </Step>

        <Step num={3} title="Receive Proactive Alerts">
          <p className="text-slate-500 leading-relaxed">When the monitoring daemon detects an issue (e.g. RAM &gt; 88%), it will automatically send you a WhatsApp message. Reply <strong className="text-slate-700">&quot;Yes&quot;</strong> to approve the fix or <strong className="text-slate-700">&quot;No&quot;</strong> to dismiss it.</p>
        </Step>

        <Alert type="info">Example commands you can text the agent: &quot;Install VLC&quot;, &quot;What processes are eating RAM?&quot;, &quot;Run a full system scan&quot;, &quot;What&apos;s my disk usage?&quot;</Alert>
      </>
    ),

    running: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">Running the Agent</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Start, stop, and manage the system</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <h2 className="text-2xl font-bold font-heading mb-4 text-slate-900">Start</h2>
        <p className="text-slate-600 mb-3">Run this from the root project folder:</p>
        <CodeBlock>npm run dev</CodeBlock>
        <p className="text-slate-500 text-sm mb-8">This starts both the Electron dashboard (frontend) and the Python backend simultaneously using <code className="bg-slate-100 px-1 rounded text-xs">concurrently</code>.</p>

        <h2 className="text-2xl font-bold font-heading mb-4 text-slate-900">Dashboard</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">The Electron desktop app will open automatically. Press <kbd className="bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono font-bold">Ctrl + Shift + Space</kbd> anywhere on your computer to bring up the ARIA chat interface.</p>

        <h2 className="text-2xl font-bold font-heading mb-4 text-slate-900">Background Mode</h2>
        <p className="text-slate-600 mb-3 leading-relaxed">Once running, you can minimize the dashboard. The Python monitoring daemon continues to run silently and will text you on WhatsApp if any issue is detected.</p>

        <Alert type="warning">Do not close the terminal window where you ran <code>npm run dev</code> — this will stop the backend daemon.</Alert>
      </>
    ),

    configuration: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">Configuration</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Tuning thresholds and intervals</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <p className="text-slate-600 mb-6 leading-relaxed">All configuration is done in <code className="bg-slate-100 px-2 py-0.5 rounded-lg font-mono text-xs">backend/.env</code>. The monitoring daemon reads these at startup.</p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-8">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-900">Variable</th>
                <th className="px-6 py-4 font-bold text-slate-900">Default</th>
                <th className="px-6 py-4 font-bold text-slate-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { v: 'MONITOR_INTERVAL_SECONDS', d: '60', desc: 'How often (in seconds) the daemon checks system health.' },
                { v: 'CPU_ALERT_THRESHOLD', d: '85', desc: 'CPU usage % that triggers an alert.' },
                { v: 'RAM_ALERT_THRESHOLD', d: '88', desc: 'RAM usage % that triggers an alert.' },
                { v: 'DISK_ALERT_THRESHOLD', d: '90', desc: 'Disk usage % that triggers an alert.' },
                { v: 'TEMP_ALERT_THRESHOLD', d: '88', desc: 'CPU temperature (°C) that triggers an alert.' },
                { v: 'ARIA_MASTER_KEY', d: 'auto', desc: 'Master AES key for the encrypted vault. Auto-generated on first run.' },
              ].map((row) => (
                <tr key={row.v} className="text-slate-600 hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-xs text-blue-600">{row.v}</td>
                  <td className="px-6 py-4 font-mono text-xs">{row.d}</td>
                  <td className="px-6 py-4">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),

    security: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">Security & The Vault</h1>
        <p className="text-slate-500 text-base font-medium mb-2">Privacy-first architecture</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <p className="text-slate-600 text-lg mb-8 leading-relaxed">Privacy is the foundation. theITguy is built with a <strong className="text-slate-900">local-first architecture</strong> — your system data, logs, and vault contents never leave your machine.</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {[
            { title: 'Zero Cloud Logging', desc: 'Monitoring metrics and system scans run entirely on-device.' },
            { title: 'Permission-First', desc: 'No high-risk command is executed without your explicit WhatsApp approval.' },
            { title: 'AES Encryption', desc: 'The Vault uses military-grade AES encryption for stored credentials.' },
            { title: 'Auto-Key Generation', desc: 'A master encryption key is generated on first run and stored only locally.' },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">{f.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold font-heading mb-4 text-slate-900">Using the Vault</h2>
        <p className="text-slate-600 mb-4 leading-relaxed">You can manage credentials directly via WhatsApp. Ask the agent:</p>
        <CodeBlock>
          &quot;What accounts do you manage?&quot;<br/>
          &quot;Add a new credential for Netflix&quot;<br/>
          &quot;Delete the GitHub credential from the vault&quot;
        </CodeBlock>
      </>
    ),

    cli: (
      <>
        <h1 className="text-4xl font-bold mb-4 font-heading">CLI Reference</h1>
        <p className="text-slate-500 text-base font-medium mb-2">npm scripts and useful commands</p>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-8">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left">
              <tr>
                <th className="px-6 py-4 font-bold text-slate-900">Command</th>
                <th className="px-6 py-4 font-bold text-slate-900">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { cmd: 'npm run dev', desc: 'Starts the Vite dev server + Electron app together.' },
                { cmd: 'npm run vite', desc: 'Starts only the Vite frontend dev server.' },
                { cmd: 'npm run electron', desc: 'Launches only the Electron shell.' },
                { cmd: 'npm run build', desc: 'Builds the frontend and packages the Electron app for distribution.' },
                { cmd: 'setup.bat', desc: 'Automated one-click setup (Windows only).' },
                { cmd: 'start.bat', desc: 'Quick-launch script after setup is complete.' },
              ].map((row) => (
                <tr key={row.cmd} className="text-slate-600 hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-xs text-blue-600">{row.cmd}</td>
                  <td className="px-6 py-4">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold font-heading mb-4 text-slate-900">Python Backend</h2>
        <p className="text-slate-600 mb-3">You can also run the backend independently for debugging:</p>
        <CodeBlock>
          cd backend<br/>
          python -m uvicorn main:app --reload --port 8000
        </CodeBlock>
      </>
    ),
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-jakarta">
      {/* Navbar */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
              <Command size={16} strokeWidth={3} />
            </div>
            <span className="font-heading text-xl font-bold tracking-tight">theITguy</span>
            <span className="text-slate-300 mx-1">/</span>
            <span className="text-slate-500 font-bold text-sm uppercase tracking-widest">Docs</span>
          </a>
          <a href="/" className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft size={16} />
            Back to Site
          </a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-16">
        {/* Sidebar */}
        <aside className="w-full md:w-60 flex-shrink-0">
          <div className="sticky top-28">
            <h5 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-5">On this page</h5>
            <div className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-left ${
                    activeSection === section.id
                      ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {section.icon}
                  {section.title}
                </button>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/20">
              <h4 className="font-bold mb-2">Need help?</h4>
              <p className="text-xs text-blue-100 mb-4 leading-relaxed">Can&apos;t find what you&apos;re looking for? Join the community.</p>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg text-xs font-bold transition-all">
                Discord Server
              </button>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-grow max-w-3xl min-w-0">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {content[activeSection]}

            <div className="mt-20 pt-10 border-t border-slate-100 flex justify-between items-center">
              <div className="text-sm">
                <span className="text-slate-400 block mb-1 text-xs uppercase tracking-widest font-bold">Last updated</span>
                <span className="font-bold text-slate-900">May 2026 · v1.0.0-beta</span>
              </div>
              <a href="https://github.com/theitguy/app" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
                Edit on GitHub
                <ChevronRight size={16} />
              </a>
            </div>
          </motion.div>
        </main>
      </div>

      <footer className="py-12 border-t border-slate-100 mt-10">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
          © 2026 theITguy · Built with privacy in mind.
        </div>
      </footer>
    </div>
  );
}
