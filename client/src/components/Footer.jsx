import React from 'react';

export default function Footer({ query, setQuery, loading, onSubmit }) {
  return (
    <footer className="p-4 bg-white border-t border-slate-100 shrink-0">
      <form 
        onSubmit={onSubmit} 
        className="relative max-w-3xl mx-auto flex items-center bg-slate-50 border-2 border-slate-300 rounded-xl focus-within:ring-4 focus-within:ring-slate-900/10 focus-within:border-slate-900 focus-within:bg-white transition-all shadow-sm"
      >
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading}
          placeholder="Ask a compliance or general finance question..." 
          className="w-full bg-transparent p-3.5 pr-24 text-sm md:text-base text-slate-900 placeholder:text-slate-500 focus:outline-none disabled:opacity-50"
        />
        <div className="absolute right-2 flex items-center">
          <button 
            type="submit" 
            disabled={loading || !query.trim()}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg font-medium text-xs md:text-sm hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 transition-colors"
          >
            Send
          </button>
        </div>
      </form>
      <p className="text-[10px] md:text-xs text-center text-slate-400 mt-2 font-medium tracking-wide">
        CompliNode can process regulatory frameworks and standard personal banking pipelines.
      </p>
    </footer>
  );
}