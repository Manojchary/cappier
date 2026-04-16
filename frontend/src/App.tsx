import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Play, Download, Share2, Layers, Code2, Sun, Moon } from 'lucide-react';
import { PanelResizeHandle as ResizableHandle, Panel as ResizablePanel, PanelGroup as ResizablePanelGroup } from "react-resizable-panels";

import Editor from './components/Editor';
import Terminal from './components/Terminal';
import StdinPanel from './components/StdinPanel';
import LandingPage from './components/LandingPage';
import DocsPage from './components/DocsPage';
import { CappierLogo } from './components/Icons';

const DEFAULT_CODE = `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
`;

function IdeView() {
  const [code, setCode] = useState(() => localStorage.getItem('cappier_code') || DEFAULT_CODE);
  const [stdin, setStdin] = useState('');
  const [theme, setTheme] = useState<'vs-dark' | 'light'>(() => 
    (localStorage.getItem('cappier_theme') as 'vs-dark' | 'light') || 'vs-dark'
  );
  const [isRunning, setIsRunning] = useState(false);
  const [isServerAvailable, setIsServerAvailable] = useState<boolean | null>(null);
  const [output, setOutput] = useState<{
    stdout: string;
    stderr: string;
    compilationError: string;
    time?: number;
  }>({ stdout: '', stderr: '', compilationError: '' });

  // Get API Base URL with robust environment support
  const API_BASE = import.meta.env.VITE_API_URL || '';
  
  // Health Check logic
  const checkHealth = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/run`, { method: 'GET' });
      if (response.ok) {
        setIsServerAvailable(true);
      } else {
        setIsServerAvailable(false);
      }
    } catch (e) {
      setIsServerAvailable(false);
    }
  }, [API_BASE]);

  useEffect(() => {
    checkHealth();
    // Re-check every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, [checkHealth]);

  useEffect(() => {
    localStorage.setItem('cappier_code', code);
  }, [code]);

  useEffect(() => {
    localStorage.setItem('cappier_theme', theme);
  }, [theme]);

  const handleRun = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    
    try {
      const response = await fetch(`${API_BASE}/api/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, stdin }),
      });
      
      if (!response.ok) {
        let errorMsg = `Server error (${response.status})`;
        try {
          const errData = await response.json();
          errorMsg = errData.details || errData.error || errorMsg;
        } catch (e) {
          // Fallback to basic status text
          errorMsg = response.statusText ? `${errorMsg}: ${response.statusText}` : errorMsg;
        }
        throw new Error(errorMsg);
      }

      const result = await response.json();
      setOutput(result);
      setIsServerAvailable(true); // Confirmation of health
    } catch (error: any) {
      setOutput({
        stdout: '',
        stderr: `Runtime Error: ${error.message || 'Failed to connect to backend server'}.`,
        compilationError: ''
      });
      setIsServerAvailable(false);
    } finally {
      setIsRunning(false);
    }
  }, [code, stdin, isRunning, API_BASE]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Hotkeys for IDE mode
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRun]);

  const downloadFile = () => {
    const blob = new Blob([code], { type: 'text/x-c++src' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'main.cpp';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`flex flex-col h-screen text-foreground bg-background selection:bg-primary/30 ${theme === 'vs-dark' ? 'dark' : ''}`}>
      <div className="flex flex-col h-full bg-background mt-4 sm:mt-0 max-w-[100vw] overflow-x-hidden">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card px-4 sm:px-6 flex items-center justify-between z-10 shrink-0">
        <Link to="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-card text-foreground border border-border shadow-sm">
            <CappierLogo className="w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold tracking-tight text-foreground leading-none">Cappier</h1>
            <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-[0.2em] mt-0.5">C++ Execution Core</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1 bg-muted/40 border border-border rounded-lg p-1">
            <button
              onClick={() => setTheme(theme === 'vs-dark' ? 'light' : 'vs-dark')}
              className="p-1.5 sm:px-2 hover:bg-muted/50 rounded-md transition-colors text-muted-foreground hover:text-foreground"
              title="Toggle Theme"
            >
              {theme === 'vs-dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button 
              onClick={downloadFile}
              className="p-1.5 sm:px-2 hover:bg-muted/50 rounded-md transition-colors text-muted-foreground hover:text-foreground hidden sm:block"
              title="Download Code"
            >
              <Download size={16} />
            </button>
            <button 
              className="p-1.5 sm:px-2 hover:bg-muted/50 rounded-md transition-colors text-muted-foreground hover:text-foreground"
              title="Share Snippet"
            >
              <Share2 size={16} />
            </button>
          </div>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className={`
              flex items-center gap-2 px-4 sm:px-6 py-2 rounded-lg font-bold transition-all border
              ${isRunning 
                ? 'bg-muted text-muted-foreground border-border cursor-not-allowed' 
                : 'bg-primary text-primary-foreground border-transparent hover:scale-105 active:scale-95 shadow-lg shadow-primary/10'}
            `}
          >
            {isRunning ? (
              <div className="w-4 h-4 border-2 border-[currentColor] border-t-transparent opacity-50 rounded-full animate-spin" />
            ) : (
              <Play size={16} fill="currentColor" />
            )}
            <span>RUN</span>
            <span className="text-[10px] opacity-60 font-mono ml-2 hidden sm:inline">^Enter</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full min-h-0 bg-background p-2 sm:p-4 relative overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full w-full">
          <ResizablePanel defaultSize={60} minSize={30} className="h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
            <Editor code={code} onChange={(v) => setCode(v || '')} theme={theme} onRun={handleRun} />
          </ResizablePanel>
          
          <ResizableHandle className="w-2 sm:w-4 bg-transparent transition-colors z-10" />
          
          <ResizablePanel defaultSize={40} minSize={20} className="h-full flex flex-col">
            <ResizablePanelGroup direction="vertical" className="h-full">
              <ResizablePanel defaultSize={70} minSize={20} className="h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
                <Terminal 
                  stdout={output.stdout} 
                  stderr={output.stderr} 
                  compilationError={output.compilationError}
                  isRunning={isRunning}
                />
              </ResizablePanel>
              
              <ResizableHandle className="h-2 sm:h-4 bg-transparent transition-colors z-10" />
              
              <ResizablePanel defaultSize={30} minSize={10} className="h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
                <StdinPanel value={stdin} onChange={setStdin} />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>

      {/* Footer Info */}
      <footer className="h-8 border-t border-border bg-card px-2 sm:px-4 flex items-center justify-between text-[11px] font-medium text-muted-foreground shrink-0 overflow-hidden hidden sm:flex">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Code2 size={12} />
            <span>C++20</span>
          </div>
          <div className="flex items-center gap-1">
            <Layers size={12} />
            <span>GCC 13.2</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {output.time && <span>Time: {output.time}ms</span>}
          <div className="flex items-center gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${
              isServerAvailable === null ? 'bg-amber-400 animate-pulse' : 
              isServerAvailable ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
              'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'
            }`} />
            <span>
              {isServerAvailable === null ? 'Checking Server...' : 
               isServerAvailable ? 'Server Ready' : 
               'Server Offline'}
            </span>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/ide" element={<IdeView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
