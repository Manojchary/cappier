import React from 'react';
import { Terminal as TerminalIcon, XCircle, AlertCircle } from 'lucide-react';

interface TerminalProps {
  stdout: string;
  stderr: string;
  compilationError: string;
  isRunning: boolean;
}

const Terminal: React.FC<TerminalProps> = ({ stdout, stderr, compilationError, isRunning }) => {
  return (
    <div className="h-full w-full bg-card flex flex-col font-mono text-sm">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/30">
        <TerminalIcon size={14} className="text-muted-foreground" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Output</span>
        {isRunning && (
          <div className="flex items-center gap-2 ml-auto">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-[10px] text-muted-foreground">Running...</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {compilationError && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-red-500 font-bold">
              <XCircle size={14} />
              <span>Compilation Error</span>
            </div>
            <pre className="text-red-400 whitespace-pre-wrap pl-5 border-l border-red-900/50">
              {compilationError}
            </pre>
          </div>
        )}

        {stderr && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-500 font-bold">
              <AlertCircle size={14} />
              <span>Runtime Error</span>
            </div>
            <pre className="text-amber-400 whitespace-pre-wrap pl-5 border-l border-amber-900/50">
              {stderr}
            </pre>
          </div>
        )}

        {stdout && (
          <div className="space-y-1">
            <pre className="text-emerald-400 whitespace-pre-wrap">
              {stdout}
            </pre>
          </div>
        )}

        {!stdout && !stderr && !compilationError && !isRunning && (
          <div className="h-full flex items-center justify-center text-muted-foreground/30 italic">
            Run your code to see output
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
