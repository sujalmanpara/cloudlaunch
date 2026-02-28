"use client";

import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language = "bash", filename, className }: CodeBlockProps) {
  return (
    <div className={cn("relative rounded-lg border bg-black/95 text-sm", className)}>
      {filename && (
        <div className="flex items-center justify-between border-b px-4 py-2 text-xs text-gray-400">
          <span>{filename}</span>
          <CopyButton value={code} />
        </div>
      )}
      {!filename && (
        <div className="absolute right-2 top-2">
          <CopyButton value={code} />
        </div>
      )}
      <pre className="overflow-x-auto p-4">
        <code className={`language-${language} text-gray-300`}>{code}</code>
      </pre>
    </div>
  );
}
