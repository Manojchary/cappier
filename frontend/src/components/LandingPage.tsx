import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, Zap, Shield, BookOpen, Terminal, Code2, Settings, Cpu } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import { CappierLogo, GithubIcon } from './Icons';

const LandingPage = () => {
  return (
    <div className="min-h-screen w-full bg-black relative font-sans text-white overflow-y-auto overflow-x-hidden">
      {/* Background Video Layer */}
      <div className="fixed inset-0 z-0 flex flex-col justify-start opacity-40 pointer-events-none">
        <VideoPlayer src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <CappierLogo className="w-6 h-6 text-white" />
              <span className="font-medium tracking-tight text-white text-xl">Cappier</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
              <Link to="/docs" className="hover:text-white transition-colors">Docs</Link>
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

      <main className="relative z-10 pt-32 pb-24 px-4 w-full flex flex-col items-center">
        
        {/* Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="flex flex-col items-center text-center max-w-4xl mt-12"
        >
          {/* Badges */}
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex flex-wrap justify-center gap-3 mb-10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-gray-300">
              <Zap size={12} className="text-amber-400" /> Instant Execution
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-gray-300">
              <Shield size={12} className="text-emerald-400" /> Secure Sandbox
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-gray-300">
              <Code2 size={12} className="text-blue-400" /> Modern C++
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-5xl md:text-7xl leading-[1.1] font-extrabold tracking-tighter mb-6 text-white"
          >
            Zero Setup <br /> C++ Execution
          </motion.h1>

          {/* Subtext */}
          <motion.p 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10"
          >
            Write, compile, and run C++ instantly. No setup required.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link 
              to="/ide"
              className="bg-white text-black px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95"
            >
              <Play size={18} fill="currentColor" /> Launch Cappier
            </Link>
            <a 
              href="https://github.com" 
              target="_blank" rel="noreferrer"
              className="bg-white/5 text-white border border-white/10 px-8 py-3.5 rounded-xl font-medium flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> View on GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* IDE Preview Section */}
        <motion.div 
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "0px 0px -50% 0px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-6xl mt-24 mb-32 p-4 relative"
        >
          {/* Glow backdrop */}
          <div className="absolute inset-0 bg-white/5 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative w-full aspect-[16/9] bg-[#000] rounded-2xl border border-white/10 flex flex-col overflow-hidden shadow-2xl shadow-black/80">
            {/* Mock Header */}
            <div className="h-12 border-b border-white/10 bg-[#0a0a0a] flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <CappierLogo className="w-5 h-5" />
                <span className="text-sm font-bold">main.cpp</span>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
            </div>
            {/* Mock Body */}
            <div className="flex-1 flex gap-2 p-2 bg-[#050505]">
              {/* Editor Mock */}
              <div className="flex-[3] bg-[#000] border border-white/5 rounded-xl p-4 font-mono text-sm overflow-hidden flex">
                <div className="w-8 text-white/30 text-right pr-4 select-none flex flex-col gap-1">
                  <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
                </div>
                <div className="flex-1 text-white/90 flex flex-col gap-1">
                  <div><span className="text-blue-400">#include</span> <span className="text-amber-300">&lt;iostream&gt;</span></div>
                  <br/>
                  <div><span className="text-blue-400">int</span> <span className="text-emerald-300">main</span>() {"{"}</div>
                  <div className="pl-4">std::cout &lt;&lt; <span className="text-amber-300">"Zero setup execution."</span> &lt;&lt; std::endl;</div>
                  <div className="pl-4"><span className="text-blue-400">return</span> <span className="text-emerald-300">0</span>;</div>
                  <div>{"}"}</div>
                </div>
              </div>
              {/* Terminal Mock */}
              <div className="flex-[2] flex flex-col gap-2">
                <div className="flex-[2] bg-[#000] border border-white/5 rounded-xl p-4 font-mono text-sm flex flex-col">
                  <div className="text-white/40 text-xs font-bold mb-4 uppercase flex items-center gap-2"><Terminal size={12}/> Output</div>
                  <div className="text-emerald-400">Zero setup execution.</div>
                </div>
                <div className="flex-1 bg-[#000] border border-white/5 rounded-xl p-4 font-mono text-sm flex flex-col">
                  <div className="text-white/40 text-xs font-bold mb-2 uppercase flex items-center gap-2"><Settings size={12}/> Stdin</div>
                  <div className="text-white/20 italic">Enter input...</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          id="features" 
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "0px 0px -50% 0px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl py-20 border-t border-white/10"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for Performance</h2>
            <p className="text-gray-400">Everything you need to write and test C++ code natively in the browser.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <Zap className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-bold mb-2">No Setup Required</h3>
              <p className="text-gray-400 text-sm">Jump straight into coding. Forget complex build systems, CMake configurations, or local compiler installations.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <Shield className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-bold mb-2">Secure Execution</h3>
              <p className="text-gray-400 text-sm">Every compilation runs inside an isolated, strictly-timed ephemeral Docker sandbox ensuring perfect host security.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <Cpu className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-bold mb-2">Fast Compile Times</h3>
              <p className="text-gray-400 text-sm">Leveraging GCC with optimized native fallbacks to deliver near-instantaneous compilation and execution feedback.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
              <Settings className="w-8 h-8 text-white mb-4" />
              <h3 className="text-xl font-bold mb-2">Customizable Editor</h3>
              <p className="text-gray-400 text-sm">Powered by Monaco (the engine behind VS Code) with full syntax highlighting, hot-reloading, and deep monochrome styling.</p>
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="w-full bg-[#050505] border-t border-white/10 relative z-20 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <CappierLogo className="w-5 h-5 text-gray-400" />
            <span className="font-medium tracking-tight text-gray-400">Cappier</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="https://github.com" className="hover:text-white transition-colors flex items-center gap-2"><GithubIcon className="w-3.5 h-3.5"/> GitHub</a>
            <Link to="/docs" className="hover:text-white transition-colors flex items-center gap-2"><BookOpen size={14}/> Docs</Link>
            <a href="#" className="hover:text-white transition-colors">License</a>
          </div>
          <div className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Cappier. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
