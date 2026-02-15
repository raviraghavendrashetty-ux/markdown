'use client';

import React, { useRef } from 'react';
import { Copy, FileDown, Save, FolderOpen, FileCode2, FileText, ChevronDown, BookMarked } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';

type ToolbarProps = {
  onCopyMarkdown: () => void;
  onCopyHtml: () => void;
  onExportPdf: () => void;
  onExportDocx: () => void;
  onSaveFile: () => void;
  onLoadFile: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

export function Toolbar({
  onCopyMarkdown,
  onCopyHtml,
  onExportPdf,
  onExportDocx,
  onSaveFile,
  onLoadFile,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerFileLoad = () => fileInputRef.current?.click();

  return (
    <header className="flex items-center justify-between p-2 border-b h-16 shrink-0">
      <div className="flex items-center gap-2">
        <BookMarked className="text-primary h-7 w-7" />
        <h1 className="text-xl font-bold font-headline tracking-tight">MarkFlow</h1>
      </div>
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Copy />
              Copy
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onCopyMarkdown}>
              <FileCode2 className="mr-2 h-4 w-4" />
              <span>Markdown</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onCopyHtml}>
              <FileText className="mr-2 h-4 w-4" />
              <span>HTML</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <FileDown />
              Export
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onExportPdf}>
              PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onExportDocx}>
              DOCX
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator orientation="vertical" className="h-6 mx-1" />

        <Button variant="outline" onClick={onSaveFile} aria-label="Save file">
          <Save />
          Save
        </Button>
        <Button variant="outline" onClick={triggerFileLoad} aria-label="Load file">
          <FolderOpen />
          Load
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={onLoadFile}
          hidden
          accept=".md, .markdown, .txt"
        />
      </div>
    </header>
  );
}
