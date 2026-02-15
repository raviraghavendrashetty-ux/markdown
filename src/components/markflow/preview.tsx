'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type PreviewProps = {
  content: string;
};

const Preview = React.forwardRef<HTMLDivElement, PreviewProps>(({ content }, ref) => {
  return (
    <div className="h-full w-full overflow-y-auto bg-background p-6">
      <div ref={ref}>
        <ReactMarkdown
          className="markdown-preview"
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({node, ...props}) => <a {...props} target="_blank" rel="noopener noreferrer" />
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
});

Preview.displayName = 'Preview';

export default Preview;
