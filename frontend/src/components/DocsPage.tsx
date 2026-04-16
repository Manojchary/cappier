import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Code2, Shield, Zap, Terminal, Keyboard, HelpCircle, Layers, ChevronRight } from 'lucide-react';
import { CappierLogo, GithubIcon } from './Icons';

const DOCS_CODE = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello from Cappier!";
}
`;

const DocsPage = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('getting-started');

  const handleRunCode = () => {
    localStorage.setItem('cappier_code', DOCS_CODE);
    navigate('/ide');
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['getting-started', 'how-it-works', 'compiler-details', 'features', 'shortcuts', 'security', 'faq'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && element.offsetTop + element.offsetHeight > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const SidebarItem = ({ title, id }: { title: string, id: string }) => (
    <a 
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(id);
      }}
      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
        activeSection === id ? 'bg-white/10 text-white font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      {title}
    </a>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <CappierLogo className="w-6 h-6 text-white" />
              <span className="font-medium tracking-tight text-white text-xl">Cappier</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
              <Link to="/docs" className="text-white font-medium">Docs</Link>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <GithubIcon className="w-3.5 h-3.5" /> GitHub
              </a>
            </div>
          </div>
          <div>
            <Link 
              to="/ide"
              className="bg-white text-black px-5 py-2 rounded-lg font-medium text-sm hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-white/10"
            >
              <Play size={14} fill="currentColor" /> Launch Cappier
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="flex-1 flex max-w-7xl mx-auto w-full pt-16">
        
        {/* Sidebar */}
        <aside className="w-64 fixed h-[calc(100vh-4rem)] overflow-y-auto border-r border-white/10 hidden md:block px-4 py-8">
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-3">Documentation</div>
          <nav className="space-y-1">
            <SidebarItem title="Getting Started" id="getting-started" />
            <SidebarItem title="How It Works" id="how-it-works" />
            <SidebarItem title="Compiler Details" id="compiler-details" />
            <SidebarItem title="Features" id="features" />
            <SidebarItem title="Shortcuts" id="shortcuts" />
            <SidebarItem title="Security" id="security" />
            <SidebarItem title="FAQ" id="faq" />
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 md:ml-64 px-6 md:px-16 py-12 max-w-4xl pb-32">
          
          {/* Top Interactive Code Example */}
          <div className="mb-16 bg-[#0a0a0a] rounded-2xl border border-white/10 shadow-2xl shadow-black/80 overflow-hidden">
            <div className="bg-[#111] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-300 font-mono">
                <Terminal size={14} className="text-gray-500" /> example.cpp
              </div>
              <button 
                onClick={handleRunCode}
                className="bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground px-4 py-1.5 rounded-md text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
              >
                <Play size={12} fill="currentColor" /> Run this code
              </button>
            </div>
            <div className="p-4 font-mono text-sm text-gray-300 bg-[#000] overflow-x-auto selection:bg-primary/30">
              <pre><code>
<span className="text-blue-400">#include</span> <span className="text-amber-300">&lt;iostream&gt;</span>{'\n'}
<span className="text-blue-400">using namespace</span> std;{'\n\n'}
<span className="text-blue-400">int</span> <span className="text-emerald-300">main</span>() {'{\n'}
    cout &lt;&lt; <span className="text-amber-300">"Hello from Cappier!"</span>;{'\n'}
{'}'}
              </code></pre>
            </div>
          </div>

          <div className="space-y-12">
            {/* Sections */}
            <motion.section id="getting-started" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h1 className="text-4xl font-extrabold tracking-tight mb-6">Getting Started</h1>
              <p className="text-gray-400 text-lg mb-6">Cappier is designed to be the fastest way to write and execute modern C++ right from your browser.</p>
              <div className="space-y-4 text-gray-300">
                <div className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-white shrink-0 shadow-inner shadow-white/10">1</div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Open the IDE</h3>
                    <p className="text-sm">Click the "Launch Cappier" button in the top right to open the code editor.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-white shrink-0 shadow-inner shadow-white/10">2</div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Write your Code</h3>
                    <p className="text-sm">Use the Monaco-powered editor to write your C++ snippet. Standard input is available in the bottom right panel.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-5 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-white shrink-0 shadow-inner shadow-white/10">3</div>
                  <div>
                    <h3 className="font-bold text-white mb-1">Execute Instantaneously</h3>
                    <p className="text-sm text-gray-400">Hit <kbd className="bg-white/10 px-1 py-0.5 rounded text-white">Ctrl + Enter</kbd> or click Run. Your code is compiled and executed in a secure backend container instantly.</p>
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section id="how-it-works" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Layers className="text-blue-400" /> How It Works</h2>
              <div className="text-gray-400 space-y-4 text-sm md:text-base leading-relaxed">
                <p>Cappier utilizes a modern tech stack to provide an ephemeral sandbox for C++ execution.</p>
                <ul className="list-none space-y-3 mt-4">
                  <li className="flex gap-3">
                    <span className="text-blue-400 leading-tight block translate-y-1">■</span>
                    <span><strong className="text-white">GCC Compilation:</strong> We use an optimized GCC compiler behind the scenes to build your binaries at maximum speed.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 leading-tight block translate-y-1">■</span>
                    <span><strong className="text-white">Docker Sandbox Execution:</strong> Each run request spins up an isolated Docker container, or safely proxies to a native constrained environment to execute your binary securely.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-400 leading-tight block translate-y-1">■</span>
                    <span><strong className="text-white">No Data Storage:</strong> Code is processed purely in memory and ephemeral filesystem mounts. Nothing is persisted after execution returns.</span>
                  </li>
                </ul>
              </div>
            </motion.section>

            <motion.section id="compiler-details" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Code2 className="text-emerald-400" /> Compiler Details</h2>
              <div className="bg-[#0a0a0a] rounded-xl border border-white/10 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Supported Standards</h4>
                    <p className="text-gray-300 font-medium text-sm">C++17 / C++20 / C++23</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Execution Limits</h4>
                    <p className="text-gray-300 font-medium text-sm">Timeout: 5,000 ms <br/> Memory: 128 MB</p>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Compile Command</h4>
                  <div className="bg-[#000] p-3 rounded-lg border border-white/5 font-mono text-sm text-gray-300 overflow-x-auto shadow-inner shadow-black/50">
                    g++ -std=c++23 -O2 -Wall -Wextra main.cpp
                  </div>
                </div>
              </div>
            </motion.section>

            <motion.section id="features" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Zap className="text-amber-400" /> Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/5 p-5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="font-bold text-white mb-2">Instant Execution</h3>
                  <p className="text-sm text-gray-400">Results are streamed back faster than local environments.</p>
                </div>
                <div className="bg-white/5 p-5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="font-bold text-white mb-2">No setup required</h3>
                  <p className="text-sm text-gray-400">Completely browser-based. Zero downloads.</p>
                </div>
                <div className="bg-white/5 p-5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="font-bold text-white mb-2">Secure sandbox</h3>
                  <p className="text-sm text-gray-400">Strict resource limits prevent abuse and maintain speed.</p>
                </div>
                <div className="bg-white/5 p-5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                  <h3 className="font-bold text-white mb-2">Customizable Editor</h3>
                  <p className="text-sm text-gray-400">Monaco-powered editing with syntax tokens tailored for our dark aesthetic.</p>
                </div>
              </div>
            </motion.section>

            <motion.section id="shortcuts" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Keyboard className="text-purple-400" /> Shortcuts</h2>
              <div className="bg-[#0a0a0a] rounded-xl border border-white/10 overflow-hidden text-sm">
                <div className="flex border-b border-white/10 px-5 py-4 bg-[#111]">
                  <div className="flex-1 font-medium text-gray-300">Action</div>
                  <div className="w-32 font-medium text-gray-300 text-right">Windows/Linux</div>
                  <div className="w-32 font-medium text-gray-300 text-right">Mac</div>
                </div>
                <div className="flex border-b border-white/5 px-5 py-4 hover:bg-white/5 transition-colors items-center">
                  <div className="flex-1 text-gray-400">Run code</div>
                  <div className="w-32 text-right"><kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">Ctrl</kbd> + <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">Enter</kbd></div>
                  <div className="w-32 text-right"><kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">⌘</kbd> + <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">Enter</kbd></div>
                </div>
                <div className="flex px-5 py-4 hover:bg-white/5 transition-colors items-center">
                  <div className="flex-1 text-gray-400">Save locally</div>
                  <div className="w-32 text-right"><kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">Ctrl</kbd> + <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">S</kbd></div>
                  <div className="w-32 text-right"><kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">⌘</kbd> + <kbd className="bg-white/10 rounded px-1.5 py-0.5 text-xs text-white">S</kbd></div>
                </div>
              </div>
            </motion.section>

            <motion.section id="security" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><Shield className="text-red-400" /> Security</h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm flex gap-3 leading-relaxed">
                  <Shield size={18} className="shrink-0 mt-0.5 text-red-400" />
                  <p><strong className="text-red-300">Isolated Docker containers:</strong> Every execution lives inside a one-time-use container, fully restricting networking and preventing malicious breakout attempts.</p>
                </div>
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm flex gap-3 leading-relaxed">
                  <Shield size={18} className="shrink-0 mt-0.5 text-red-400" />
                  <p><strong className="text-red-300">No system access:</strong> File system mounts are heavily sandboxed with no access beyond the temporary snippet execution directory.</p>
                </div>
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm flex gap-3 leading-relaxed">
                  <Shield size={18} className="shrink-0 mt-0.5 text-red-400" />
                  <p><strong className="text-red-300">No persistent storage:</strong> Nothing stays. Files generated are automatically destroyed, and your code leaves our servers immediately after execution finishes.</p>
                </div>
              </div>
            </motion.section>

            <motion.section id="faq" className="scroll-mt-24 min-h-[60vh] flex flex-col justify-center py-8" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, margin: "0px 0px -40% 0px" }} transition={{ duration: 1.2, ease: "easeOut" }}>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3"><HelpCircle className="text-cyan-400" /> FAQ</h2>
              <div className="space-y-4">
                <details className="group bg-[#0a0a0a] rounded-xl border border-white/10 p-5 [&_summary::-webkit-details-marker]:hidden open:border-white/20 transition-colors">
                  <summary className="font-bold text-white md:text-lg cursor-pointer flex justify-between items-center outline-none">
                    Does Cappier save code?
                    <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">No. All code is completely ephemeral. It's stored locally in your browser's local storage so you don't lose progress on refresh, but the backend erases execution files immediately upon completion.</p>
                </details>

                <details className="group bg-[#0a0a0a] rounded-xl border border-white/10 p-5 [&_summary::-webkit-details-marker]:hidden open:border-white/20 transition-colors">
                  <summary className="font-bold text-white md:text-lg cursor-pointer flex justify-between items-center outline-none">
                    Is it free?
                    <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">Yes, completely free for non-commercial individual use. We run on restricted hardware clusters making it fast and lightweight to maintain.</p>
                </details>

                <details className="group bg-[#0a0a0a] rounded-xl border border-white/10 p-5 [&_summary::-webkit-details-marker]:hidden open:border-white/20 transition-colors" open>
                  <summary className="font-bold text-white md:text-lg cursor-pointer flex justify-between items-center outline-none">
                    Can I provide standard input?
                    <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">Yes! Simply use the <strong>Stdin</strong> panel located in the bottom right corner of the IDE to feed arguments manually before clicking Run.</p>
                </details>
              </div>
            </motion.section>
          </div>
        </main>
      </div>

    </div>
  );
};

export default DocsPage;
