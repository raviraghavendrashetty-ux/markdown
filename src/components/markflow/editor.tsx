'use client';

import { Textarea } from '@/components/ui/textarea';

type EditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function Editor({ value, onChange }: EditorProps) {
  return (
    <div className="h-full w-full bg-background">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-full w-full resize-none border-0 rounded-none bg-background p-6 font-code text-base focus-visible:ring-0 focus-visible:ring-offset-0"
        placeholder="Type your Markdown here..."
        aria-label="Markdown Editor"
      />
    </div>
  );
}
