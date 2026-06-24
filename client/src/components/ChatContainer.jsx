import React from 'react';
import { FormatMessage } from '../utils/formatText';

export default function ChatContainer({ chat, loading, chatBottomRef }) {
  return (
    <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 space-y-6 scrollbar-thin bg-slate-50/50">
      {chat.length === 0 ? (
        /* Welcome Screen */
        <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-slate-900">Welcome to CompliNode</h2>
            <p className="text-sm text-slate-500">
              Ask targeted compliance questions about RBI lending constraints or broad personal finance queries like home loan pipelines.
            </p>
          </div>
        </div>
      ) : (
        /* Chat Messages */
        chat.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex gap-4 p-4 md:p-5 rounded-2xl max-w-[85%] transition-all ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white ml-auto shadow-sm rounded-br-none' 
                : 'bg-white border border-slate-100 text-slate-800 mr-auto shadow-sm rounded-bl-none'
            }`}
          >
            {msg.role !== 'user' && (
              <div className="w-6 h-6 rounded bg-slate-900 text-white font-black text-[10px] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                CN
              </div>
            )}
            <div className="flex-1 overflow-hidden">
              {msg.role === 'user' ? (
                <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              ) : (
                <FormatMessage text={msg.text} />
              )}
            </div>
          </div>
        ))
      )}

      {/* Loading Indicator */}
      {loading && (
        <div className="flex gap-4 p-4 max-w-[85%] bg-white border border-slate-100 rounded-2xl rounded-bl-none shadow-sm mr-auto items-center">
          <div className="w-6 h-6 rounded bg-slate-900 text-white font-black text-[10px] flex items-center justify-center shrink-0 shadow-sm">
            CN
          </div>
          <div className="flex space-x-1.5 py-2">
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
          </div>
        </div>
      )}

      {/* Auto-scroll anchor node */}
      <div ref={chatBottomRef} />
    </main>
  );
}