'use client';

import { cn } from '@/lib/utils';
import React, { useState, useRef, useCallback, useEffect } from 'react';

const ResizablePanel = ({ children }: { children: React.ReactNode }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [leftWidth, setLeftWidth] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      if (newLeftWidth >= 10 && newLeftWidth <= 90) {
        setLeftWidth(newLeftWidth);
      }
    },
    [isResizing]
  );

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMove(e);
    const handleGlobalMouseUp = () => handleMouseUp();

    if (isResizing) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  const [leftPanel, rightPanel] = React.Children.toArray(children);

  return (
    <div ref={containerRef} className="flex h-full w-full">
      <div style={{ width: `${leftWidth}%`, minWidth: '10%' }}>{leftPanel}</div>
      <div
        onMouseDown={handleMouseDown}
        className={cn(
          'w-2 cursor-col-resize bg-border/50 hover:bg-primary/50 transition-colors duration-200',
          isResizing && 'bg-primary'
        )}
        aria-hidden="true"
        role="separator"
        aria-orientation="vertical"
      />
      <div style={{ width: `${100 - leftWidth}%`, minWidth: '10%' }}>{rightPanel}</div>
    </div>
  );
};

export default ResizablePanel;
