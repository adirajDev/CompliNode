// src/utils/formatText.jsx
import React from 'react';

export function FormatMessage({ text }) {
  if (!text) return null;

  const lines = text.split('\n');
  
  // State tracker to maintain context across line iterations
  let isInsideSubList = false;

  return (
    <div className="space-y-2 text-sm md:text-base leading-relaxed break-words">
      {lines.map((line, lineIdx) => {
        // Find natural markdown indentation (if the LLM provides it)
        const leadingSpaces = line.search(/\S|$/);
        let trimmed = line.trim();
        
        const bulletRegex = /^[\*\-]\s+/;
        const isBullet = bulletRegex.test(trimmed);
        
        if (isBullet) {
          trimmed = trimmed.replace(bulletRegex, '');
        }

        // Parse bold tags
        const parts = trimmed.split(/(\*\*.*?\*\*)/g);
        const renderedText = parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-semibold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          // Determine nesting logic
          let isNested = leadingSpaces > 0; // Trust markdown spaces first

          // Structural Heuristic: Rebuild flat lists
          if (trimmed.startsWith('**')) {
            // It's a main heading. Reset nesting, but track that children are coming.
            isInsideSubList = true;
            isNested = false;
          } else if (isInsideSubList && !isNested) {
            // It lacks bolding but follows a heading, so it belongs inside.
            isNested = true;
          }

          return (
            <ul 
              key={lineIdx} 
              className={`list-disc my-1 space-y-1 transition-all ${
                isNested 
                  ? 'ml-8 pl-2 text-slate-600 marker:text-slate-400 text-[0.95em]' 
                  : 'pl-5 text-slate-800 marker:text-slate-800'
              }`}
            >
              <li>{renderedText}</li>
            </ul>
          );
        } else if (trimmed) {
          // If we hit a normal paragraph, break the sub-list relationship
          isInsideSubList = false;
        }

        // Render standard paragraphs
        return trimmed ? (
          <p key={lineIdx} className="text-slate-700">{renderedText}</p>
        ) : (
          <div key={lineIdx} className="h-2" />
        );
      })}
    </div>
  );
}