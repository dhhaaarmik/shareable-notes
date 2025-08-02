import React, { useState, useRef, useEffect } from 'react';
import { GlossaryTerm, GrammarError } from '../types';

interface GlossaryTooltipProps {
  terms: GlossaryTerm[];
  grammarErrors: GrammarError[];
  children: React.ReactNode;
}

export const GlossaryTooltip: React.FC<GlossaryTooltipProps> = ({
  terms,
  grammarErrors,
  children,
}) => {
  const [tooltip, setTooltip] = useState<{
    content: string;
    x: number;
    y: number;
    type: 'glossary' | 'grammar';
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const rect = target.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      // Check for glossary terms
      const glossaryTerm = terms.find(term => 
        target.textContent?.toLowerCase().includes(term.term.toLowerCase())
      );

      if (glossaryTerm) {
        setTooltip({
          content: glossaryTerm.definition,
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top - 10,
          type: 'glossary',
        });
        return;
      }

      // Check for grammar errors
      const grammarError = grammarErrors.find(error =>
        target.textContent?.includes(error.text)
      );

      if (grammarError) {
        setTooltip({
          content: `${grammarError.type}: ${grammarError.suggestion}`,
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top - 10,
          type: 'grammar',
        });
      }
    };

    const handleMouseOut = () => {
      setTooltip(null);
    };

    container.addEventListener('mouseover', handleMouseOver);
    container.addEventListener('mouseout', handleMouseOut);

    return () => {
      container.removeEventListener('mouseover', handleMouseOver);
      container.removeEventListener('mouseout', handleMouseOut);
    };
  }, [terms, grammarErrors]);

  // Highlight terms and errors in the content
  const highlightContent = (element: HTMLElement) => {
    if (!element) return;

    let html = element.innerHTML;

    // Highlight glossary terms
    terms.forEach(term => {
      const regex = new RegExp(`\\b(${term.term})\\b`, 'gi');
      html = html.replace(regex, '<span class="glossary-term bg-blue-100 border-b-2 border-blue-300 cursor-help">$1</span>');
    });

    // Highlight grammar errors
    grammarErrors.forEach(error => {
      const regex = new RegExp(`\\b(${error.text})\\b`, 'gi');
      const className = error.type === 'grammar' ? 'grammar-error border-b-2 border-red-400 cursor-help' 
                      : error.type === 'spelling' ? 'spelling-error border-b-2 border-orange-400 cursor-help'
                      : 'style-error border-b-2 border-yellow-400 cursor-help';
      html = html.replace(regex, `<span class="${className}">$1</span>`);
    });

    if (html !== element.innerHTML) {
      element.innerHTML = html;
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const editor = container.querySelector('[contenteditable]') as HTMLElement;
      if (editor) {
        highlightContent(editor);
      }
    }
  }, [terms, grammarErrors]);

  return (
    <div ref={containerRef} className="relative">
      {children}
      
      {tooltip && (
        <div
          className={`
            absolute z-50 px-3 py-2 text-sm rounded-lg shadow-lg max-w-xs
            ${tooltip.type === 'glossary' 
              ? 'bg-blue-900 text-white' 
              : 'bg-red-900 text-white'
            }
          `}
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translateX(-50%) translateY(-100%)',
          }}
        >
          <div className="relative">
            {tooltip.content}
            <div
              className={`
                absolute top-full left-1/2 transform -translate-x-1/2
                w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent
                ${tooltip.type === 'glossary' ? 'border-t-blue-900' : 'border-t-red-900'}
              `}
            />
          </div>
        </div>
      )}
    </div>
  );
};