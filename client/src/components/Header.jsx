import React, { useState, useEffect } from 'react';

export default function Header() {
  // Initialize state with current browser network status
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Handlers for network events
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white z-10 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center p-1.5 shadow-sm">
          <span className="text-white font-black text-xs tracking-wider">CN</span>
        </div>
        <div>
          <h1 className="text-md font-bold text-slate-900 tracking-tight">CompliNode</h1>
          <p className="text-xs text-slate-500 font-medium">Get your financial questions answered</p>
        </div>
      </div>
      
      {/* Dynamic Status Indicator */}
      <div className="flex items-center gap-2 transition-opacity duration-300">
        {isOnline ? (
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            System Online
          </span>
        ) : (
          <span className="inline-flex items-center rounded-md bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2"></span>
            System Offline
          </span>
        )}
      </div>
    </header>
  );
}