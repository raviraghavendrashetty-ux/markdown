'use client';

import { useState, useRef, useCallback } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { Toolbar } from '@/components/markflow/toolbar';
import ResizablePanel from '@/components/markflow/resizable-panel';
import Editor from '@/components/markflow/editor';
import Preview from '@/components/markflow/preview';
import { useToast } from '@/hooks/use-toast';

const initialMarkdown = `# Welcome to MarkFlow!

This is a **live Markdown editor**. Type your Markdown on the left, and see it rendered in real-time on the right.

## Features

- **Side-by-side editing**: Your Markdown source and the rendered HTML are always in sync.
- **GitHub Flavored Markdown**: We support tables, strikethrough, and more.
- **Export options**: You can export your work to **PDF** and **DOCX**.
- **File management**: Save your progress or load an existing Markdown file.

### Example: Code Block
\`\`\`javascript
function greet() {
  console.log("Hello, World!");
}
greet();
\`\`\`

### Example: Blockquote
> "The beautiful thing about learning is that nobody can take it away from you."
> — B.B. King

### Example: Table
| Feature         | Status      |
| --------------- | ----------- |
| Live Preview    | ✅ Complete |
| Export to PDF   | ✅ Complete |
| Adjustable Pane | ✅ Complete |
`;

export default function Home() {
  const [markdown, setMarkdown] = useState<string>(initialMarkdown);
  const previewRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const showToast = (title: string, description: string) => {
    toast({ title, description });
  };

  const handleCopyMarkdown = useCallback(() => {
    navigator.clipboard.writeText(markdown);
    showToast('Copied!', 'Markdown source has been copied to your clipboard.');
  }, [markdown, toast]);

  const handleCopyHtml = useCallback(() => {
    if (previewRef.current) {
      navigator.clipboard.writeText(previewRef.current.innerHTML);
      showToast('Copied!', 'Rendered HTML has been copied to your clipboard.');
    }
  }, [toast]);

  const handleExportPdf = useCallback(async () => {
    const contentElement = previewRef.current;
    if (!contentElement) {
      showToast('Error', 'Could not find content to export.');
      return;
    }

    const htmlElement = document.documentElement;
    const wasDark = htmlElement.classList.contains('dark');
    if (wasDark) {
      htmlElement.classList.remove('dark');
    }

    // Create a clone to manipulate for printing without affecting the live view
    const clone = contentElement.cloneNode(true) as HTMLElement;
    
    try {
        const captureWidth = 794; // A4 paper width in pixels at 96 DPI
        clone.style.width = `${captureWidth}px`;
        clone.style.height = 'auto';
        clone.style.position = 'absolute';
        clone.style.left = '-9999px';
        clone.style.overflow = 'visible';

        document.body.appendChild(clone);

        const images = Array.from(clone.getElementsByTagName('img'));
        await Promise.all(images.map(img => new Promise(resolve => {
            if (img.complete) return resolve(true);
            img.onload = img.onerror = () => resolve(true);
        })));

        const sourceCanvas = await html2canvas(clone, {
            scale: 2,
            useCORS: true,
            width: clone.scrollWidth,
            height: clone.scrollHeight,
            windowWidth: clone.scrollWidth,
            windowHeight: clone.scrollHeight,
        });

        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'pt',
            format: 'a4',
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const margin = 40;

        const contentWidth = pdfWidth - margin * 2;
        const contentHeight = pdfHeight - margin * 2;

        const sourceWidth = sourceCanvas.width;
        const sourceHeight = sourceCanvas.height;

        const sourceRatio = sourceHeight / sourceWidth;
        const totalPdfHeight = contentWidth * sourceRatio;

        let yPosition = 0;
        let page = 1;

        while (yPosition < totalPdfHeight) {
            const sliceHeightOnPdf = Math.min(contentHeight, totalPdfHeight - yPosition);
            const sliceHeightOnSource = (sliceHeightOnPdf / totalPdfHeight) * sourceHeight;
            const sliceYOnSource = (yPosition / totalPdfHeight) * sourceHeight;

            const pageCanvas = document.createElement('canvas');
            pageCanvas.width = sourceWidth;
            pageCanvas.height = sliceHeightOnSource;
            const pageCtx = pageCanvas.getContext('2d');

            if (pageCtx) {
                pageCtx.drawImage(sourceCanvas, 0, sliceYOnSource, sourceWidth, sliceHeightOnSource, 0, 0, sourceWidth, sliceHeightOnSource);

                if (page > 1) {
                    pdf.addPage();
                }
                pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', margin, margin, contentWidth, sliceHeightOnPdf);
            }
            
            yPosition += contentHeight;
            page++;
        }
        
        pdf.save('markflow.pdf');
        showToast('Exported!', 'Your document has been exported as a PDF.');

    } catch (error) {
        console.error('Error exporting PDF:', error);
        showToast('Error', 'Failed to export PDF.');
    } finally {
        if (clone.parentNode) {
            document.body.removeChild(clone);
        }
        if (wasDark) {
            htmlElement.classList.add('dark');
        }
    }
  }, [toast]);

  const handleExportDocx = useCallback(async () => {
    if (previewRef.current) {
      try {
        const content = `
          <!DOCTYPE html>
          <html>
          <head>
          <style>
            body { font-family: 'Times New Roman', Times, serif; background-color: white; color: black; font-size: 11pt; }
            h1 { font-size: 20pt; font-weight: bold; }
            h2 { font-size: 16pt; font-weight: bold; }
            h3 { font-size: 13pt; font-weight: bold; }
            h4, h5, h6 { font-size: 11pt; font-weight: bold; }
            p { font-size: 11pt; margin-bottom: 10pt; line-height: 1.5; }
            code { font-family: 'Courier New', Courier, monospace; }
            pre { 
              background-color: #eef2f7; 
              padding: 12pt; 
              border: 1px solid #d0d7de;
              white-space: pre-wrap; 
              font-family: 'Courier New', Courier, monospace; 
              color: black;
            }
            pre code { background-color: transparent; padding: 0; border: none; font-family: 'Courier New', Courier, monospace; color: black; }
            blockquote { border-left: 2px solid #cccccc; padding-left: 10px; color: #666666; font-style: italic; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #dddddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            ul, ol { padding-left: 40px; }
            li { margin-bottom: 5px; }
            img { max-width: 100%; height: auto; }
          </style>
          </head>
          <body>
            ${previewRef.current.innerHTML}
          </body>
          </html>
        `;

        const response = await fetch('/api/export-docx', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ htmlContent: content }),
        });

        if (!response.ok) {
          throw new Error('Failed to export DOCX');
        }

        const blob = await response.blob();
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'markflow.docx';
        link.click();
        URL.revokeObjectURL(link.href);
        showToast('Exported!', 'Your document has been exported as a DOCX file.');
      } catch (error) {
        console.error('Error exporting DOCX:', error);
        showToast('Error', 'Failed to export DOCX.');
      }
    }
  }, [toast]);

  const handleSaveFile = useCallback(() => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'markflow.md';
    link.click();
    URL.revokeObjectURL(link.href);
    showToast('Saved!', 'Your file has been saved as markflow.md.');
  }, [markdown, toast]);

  const handleLoadFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setMarkdown(content);
        showToast('Loaded!', 'Your file has been loaded into the editor.');
      };
      reader.readAsText(file);
    }
    event.target.value = ''; // Reset file input
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground overflow-hidden">
      <Toolbar
        onCopyMarkdown={handleCopyMarkdown}
        onCopyHtml={handleCopyHtml}
        onExportPdf={handleExportPdf}
        onExportDocx={handleExportDocx}
        onSaveFile={handleSaveFile}
        onLoadFile={handleLoadFile}
      />
      <main className="flex-1 overflow-auto">
        <ResizablePanel>
          <Editor value={markdown} onChange={setMarkdown} />
          <Preview ref={previewRef} content={markdown} />
        </ResizablePanel>
      </main>
    </div>
  );
}
