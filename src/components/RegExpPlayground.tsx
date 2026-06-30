import React, { useState, useEffect } from "react";
import { RegExpResult } from "../types";
import { Play, HelpCircle, Check, AlertCircle } from "lucide-react";

export default function RegExpPlayground() {
  const [pattern, setPattern] = useState<string>("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [flags, setFlags] = useState<string>("g");
  const [testString, setTestString] = useState<string>(
    "Contact us at support@genius.ai or feedback@genius.ai for direct assistance."
  );
  const [result, setResult] = useState<RegExpResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      setErrorMsg(null);
      if (!pattern) {
        setResult(null);
        return;
      }

      const regex = new RegExp(pattern, flags);
      const matches: RegExpResult["matches"] = [];
      let match;

      // Ensure we don't go into infinite loop with non-global regex
      if (flags.includes("g")) {
        while ((match = regex.exec(testString)) !== null) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.groups ? { ...match.groups } : undefined,
          });
          // Prevent infinite loop on zero-width matches
          if (match[0].length === 0) {
            regex.lastIndex++;
          }
        }
      } else {
        match = regex.exec(testString);
        if (match) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.groups ? { ...match.groups } : undefined,
          });
        }
      }

      setResult({
        pattern,
        testString,
        isValidPattern: true,
        matches,
      });
    } catch (e: any) {
      setErrorMsg(e.message || "Invalid regular expression pattern");
      setResult({
        pattern,
        testString,
        isValidPattern: false,
        matches: [],
      });
    }
  }, [pattern, flags, testString]);

  // Generate HTML highlighting the matches
  const renderHighlightedText = () => {
    if (!result || result.matches.length === 0 || !result.isValidPattern) {
      return <div className="text-neutral-400 whitespace-pre-wrap font-mono text-sm leading-relaxed">{testString}</div>;
    }

    const segments: React.ReactNode[] = [];
    let lastIndex = 0;

    // Sort matches by index
    const sortedMatches = [...result.matches].sort((a, b) => a.index - b.index);

    sortedMatches.forEach((match, i) => {
      // Add text before match
      if (match.index > lastIndex) {
        segments.push(testString.substring(lastIndex, match.index));
      }

      // Add highlighted match
      const matchedText = testString.substring(match.index, match.index + match.text.length);
      segments.push(
        <span
          key={`match-${i}`}
          className="bg-[#38bdf8]/20 text-[#38bdf8] border-b border-[#38bdf8] px-0.5 rounded-sm font-semibold group relative cursor-pointer"
          title={`Match index: ${match.index}`}
        >
          {matchedText}
        </span>
      );

      lastIndex = match.index + match.text.length;
    });

    // Add remaining text
    if (lastIndex < testString.length) {
      segments.push(testString.substring(lastIndex));
    }

    return <div className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#c9d1d9]">{segments}</div>;
  };

  const regexPresets = [
    { label: "Email Address", pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", flags: "g" },
    { label: "Phone Number (US)", pattern: "\\(?\\d{3}\\)?[-\\s.]?\\d{3}[-\\s.]?\\d{4}", flags: "g" },
    { label: "URL", pattern: "https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)", flags: "g" },
    { label: "HTML Tag", pattern: "<\\/?[a-z][a-z0-9]*[^<>]*>", flags: "g" },
    { label: "IPv4 Address", pattern: "\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\b", flags: "g" },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 bg-[#0d1117] border border-[#30363d] rounded-lg animate-fade-in" id="regex-playground">
      <div className="flex items-center justify-between border-b border-[#30363d] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#38bdf8] rounded-full animate-pulse" />
          <h3 className="text-xs font-semibold text-white">RegExp Sandbox</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {regexPresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setPattern(preset.pattern);
                setFlags(preset.flags);
              }}
              className="text-[10px] font-medium bg-[#21262d] hover:bg-[#161b22] hover:text-[#38bdf8] text-[#8b949e] border border-[#30363d] px-2 py-1 rounded transition duration-200 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-3">
          <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block mb-1">
            Regular Expression Pattern
          </label>
          <div className="flex items-center gap-2 bg-[#161b22] border border-[#30363d] rounded-md px-3 py-2 font-mono text-xs focus-within:border-[#38bdf8] transition">
            <span className="text-[#8b949e] font-semibold">/</span>
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="Enter RegExp pattern..."
              className="flex-1 bg-transparent text-[#58a6ff] border-none outline-none focus:ring-0 placeholder-[#484f58] font-mono text-xs"
            />
            <span className="text-[#8b949e] font-semibold">/</span>
            <input
              type="text"
              value={flags}
              onChange={(e) => setFlags(e.target.value)}
              placeholder="flags"
              className="w-10 bg-transparent text-[#ff7b72] border-none outline-none font-bold text-center focus:ring-0 font-mono text-xs"
              title="g (global), i (insensitive), m (multiline)"
            />
          </div>
          {errorMsg && (
            <div className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5 font-mono">
              <AlertCircle size={13} />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        <div>
          <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block mb-1">
            Flag Reference
          </label>
          <div className="grid grid-cols-3 text-[10px] font-mono text-[#8b949e] bg-[#161b22] p-2 border border-[#30363d] rounded-md text-center h-[38px] items-center">
            <div>
              <span className={flags.includes("g") ? "text-[#ff7b72] font-bold" : ""}>g</span>: global
            </div>
            <div>
              <span className={flags.includes("i") ? "text-[#ff7b72] font-bold" : ""}>i</span>: case
            </div>
            <div>
              <span className={flags.includes("m") ? "text-[#ff7b72] font-bold" : ""}>m</span>: line
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Test string editor */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block">
            Test Input Text
          </label>
          <textarea
            value={testString}
            onChange={(e) => setTestString(e.target.value)}
            placeholder="Type your test string here..."
            className="w-full h-32 bg-[#161b22] border border-[#30363d] rounded-md p-3 font-mono text-xs text-[#c9d1d9] placeholder-[#484f58] focus:outline-none focus:border-[#38bdf8] transition resize-none"
          />
        </div>

        {/* Highlight output */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block">
            Live Matches Highlighting
          </label>
          <div className="w-full h-32 bg-[#161b22] border border-[#30363d] rounded-md p-3 overflow-y-auto font-mono text-xs text-[#c9d1d9]">
            {renderHighlightedText()}
          </div>
        </div>
      </div>

      {/* Match breakdown list */}
      {result && result.isValidPattern && (
        <div className="bg-[#161b22] border border-[#30363d] rounded-md p-3">
          <div className="flex items-center justify-between border-b border-[#30363d] pb-2 mb-2">
            <span className="text-[11px] font-bold text-[#8b949e]">Match Details</span>
            <span className="text-[10px] font-mono text-[#484f58]">
              Found {result.matches.length} matches
            </span>
          </div>

          {result.matches.length === 0 ? (
            <div className="text-center py-4 text-xs text-[#484f58] font-mono">
              No matching strings found. Try adjusting your pattern or flags.
            </div>
          ) : (
            <div className="max-h-24 overflow-y-auto flex flex-col gap-1 pr-1">
              {result.matches.map((match, idx) => (
                <div
                  key={`match-details-${idx}`}
                  className="flex items-center justify-between text-[11px] font-mono bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 rounded-md"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[#484f58] w-6">#{idx + 1}</span>
                    <span className="bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 px-1.5 py-0.5 rounded-md font-bold text-[10px]">
                      {match.text}
                    </span>
                  </div>
                  <div className="text-[#8b949e]">
                    Index: <span className="text-white font-semibold">{match.index}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
