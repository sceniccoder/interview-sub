import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-darkBg/80 backdrop-blur-md">
      <div className="relative flex flex-col items-center justify-center p-8 rounded-2xl glass-panel glow-cyan max-w-xs w-full text-center">
        <Loader2 className="h-8 w-8 text-accentCyan animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wider text-gray-200 uppercase font-mono">{message}</p>
      </div>
    </div>
  );
};

export default Loader;
