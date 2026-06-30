import React, { useState } from "react";
import { Code, Check, Copy, Play } from "lucide-react";

interface MarkdownViewProps {
  content: string;
  onSendToSandbox?: (code: string) => void;
}

export default function MarkdownView({ content, onSendToSandbox }: MarkdownViewProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Helper to parse simple markdown structures and output React nodes
  const parseMarkdown = (text: string) => {
    if (!text) return null;

    // Pattern to detect code blocks: ```[lang]\n[code]```
    const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
    const elements: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;
    let blockIndex = 0;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      // Add text before the code block
      const precedingText = text.substring(lastIndex, match.index);
      if (precedingText.trim()) {
        elements.push(
          <div key={`text-${lastIndex}`} className="text-neutral-300 space-y-2 my-2 text-sm leading-relaxed">
            {parseTextParagraphs(precedingText)}
          </div>
        );
      }

      // Add the code block
      const language = match[1] || "code";
      const codeContent = match[2];
      const currentIndex = blockIndex++;

      // Detect if code is likely HTML/Tailwind so we can show "Send to Sandbox"
      const isHtmlLike =
        language.toLowerCase() === "html" ||
        codeContent.trim().startsWith("<div") ||
        codeContent.includes("className=");

      elements.push(
        <div key={`code-block-${currentIndex}`} className="my-4 border border-neutral-800 rounded-lg overflow-hidden bg-neutral-950 font-mono text-xs shadow-lg">
          {/* Header of code block */}
          <div className="flex items-center justify-between bg-neutral-900 border-b border-neutral-800 px-3 py-1.5 text-3xs text-neutral-400 select-none">
            <span className="font-semibold uppercase tracking-wider text-neutral-500">{language}</span>
            <div className="flex items-center gap-2">
              {isHtmlLike && onSendToSandbox && (
                <button
                  onClick={() => onSendToSandbox(codeContent)}
                  className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-2 py-0.5 rounded transition border border-emerald-500/20 cursor-pointer"
                  title="Render in Live Sandbox"
                >
                  <Play size={10} />
                  Render in Sandbox
                </button>
              )}
              <button
                onClick={() => handleCopyCode(codeContent, currentIndex)}
                className="flex items-center gap-1 text-neutral-400 hover:text-neutral-200 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded transition cursor-pointer"
              >
                {copiedIndex === currentIndex ? (
                  <>
                    <Check size={10} className="text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={10} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
          {/* Code content */}
          <pre className="p-4 overflow-x-auto text-emerald-400/90 whitespace-pre scrollbar-thin">
            <code>{codeContent}</code>
          </pre>
        </div>
      );

      lastIndex = codeBlockRegex.lastIndex;
    }

    // Add remaining text after last code block
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      if (remainingText.trim()) {
        elements.push(
          <div key={`text-${lastIndex}`} className="text-neutral-300 space-y-2 my-2 text-sm leading-relaxed">
            {parseTextParagraphs(remainingText)}
          </div>
        );
      }
    }

    return elements;
  };

  // Helper to parse standard paragraph styles like bold, inline code, and bullet lists
  const parseTextParagraphs = (blockText: string) => {
    const lines = blockText.split("\n");
    return lines.map((line, lineIdx) => {
      const trimmedLine = line.trim();

      // Check for bullet lists
      if (trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ")) {
        return (
          <ul key={`list-${lineIdx}`} className="list-disc pl-5 my-1.5 space-y-1">
            <li className="text-neutral-300 text-sm">
              {parseInlineStyles(trimmedLine.substring(2))}
            </li>
          </ul>
        );
      }

      // Check for numbered lists
      const numListMatch = trimmedLine.match(/^(\d+)\.\s(.*)/);
      if (numListMatch) {
        return (
          <ol key={`num-list-${lineIdx}`} className="list-decimal pl-5 my-1.5 space-y-1">
            <li className="text-neutral-300 text-sm">
              {parseInlineStyles(numListMatch[2])}
            </li>
          </ol>
        );
      }

      // Check for headers
      if (trimmedLine.startsWith("### ")) {
        return (
          <h4 key={`h3-${lineIdx}`} className="text-sm font-bold text-neutral-100 mt-4 mb-2">
            {parseInlineStyles(trimmedLine.substring(4))}
          </h4>
        );
      }
      if (trimmedLine.startsWith("## ")) {
        return (
          <h3 key={`h2-${lineIdx}`} className="text-md font-bold text-neutral-100 mt-5 mb-2 border-b border-neutral-900 pb-1">
            {parseInlineStyles(trimmedLine.substring(3))}
          </h3>
        );
      }
      if (trimmedLine.startsWith("# ")) {
        return (
          <h2 key={`h1-${lineIdx}`} className="text-lg font-extrabold text-neutral-500 mt-6 mb-3">
            {parseInlineStyles(trimmedLine.substring(2))}
          </h2>
        );
      }

      // Empty line -> simple spacer
      if (!trimmedLine) {
        return <div key={`spacer-${lineIdx}`} className="h-1.5" />;
      }

      // Standard paragraph line
      return (
        <p key={`p-${lineIdx}`} className="text-sm text-neutral-300 leading-relaxed my-1">
          {parseInlineStyles(line)}
        </p>
      );
    });
  };

  // Helper to parse inline bold `**text**` and inline code `` `code` ``
  const parseInlineStyles = (lineText: string) => {
    const boldAndCodeRegex = /(\*\*.*?\*\*|`.*?`)/g;
    const parts = lineText.split(boldAndCodeRegex);

    return parts.map((part, partIdx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={partIdx} className="font-bold text-neutral-100">
            {part.substring(2, part.length - 2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={partIdx} className="font-mono text-xs bg-neutral-950 border border-neutral-800 px-1 py-0.5 rounded text-pink-400">
            {part.substring(1, part.length - 1)}
          </code>
        );
      }
      return part;
    });
  };

  return <div className="markdown-body select-text">{parseMarkdown(content)}</div>;
}
