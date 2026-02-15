'use client';

import React, { useRef } from 'react';
import { Copy, FileDown, Save, FolderOpen, FileCode2, FileText, ChevronDown, BookMarked } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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
    <header className="flex items-center justify-between px-4 py-2 border-b h-14 shrink-0">
      <div className="flex items-center gap-2">
        <BookMarked className="text-primary h-6 w-6" />
        <h1 className="text-lg font-bold font-headline tracking-tight">MarkFlow</h1>
      </div>
      <div className="flex items-center gap-2">
        <TooltipProvider>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Copy className="h-4 w-4" />
                <span className="ml-2">Copy</span>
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
              <Button variant="outline" size="sm">
                <FileDown className="h-4 w-4" />
                <span className="ml-2">Export</span>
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

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9" onClick={onSaveFile} aria-label="Save file">
                <Save className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Save (.md)</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9" onClick={triggerFileLoad} aria-label="Load file">
                <FolderOpen className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Load file</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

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
