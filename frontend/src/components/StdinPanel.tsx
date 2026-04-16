import React from 'react';
import { Keyboard } from 'lucide-react';

interface StdinPanelProps {
  value: string;
  onChange: (value: string) => void;
}

const StdinPanel: React.FC<StdinPanelProps> = ({ value, onChange }) => {
  return (
    <div className="h-full w-full flex flex-col bg-card">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/30">
        <Keyboard size={14} className="text-muted-foreground" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Input (Stdin)</span>
      </div>
      <textarea
        className="flex-1 w-full bg-transparent p-4 outline-none resize-none font-mono text-sm text-foreground/80 placeholder:text-muted-foreground/30"
        placeholder="Enter stdin here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default StdinPanel;
