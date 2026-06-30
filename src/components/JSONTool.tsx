import { useState, useEffect } from "react";
import { JSONResult } from "../types";
import { Copy, Sparkles, RefreshCw, Check, AlertCircle } from "lucide-react";

export default function JSONTool() {
  const [rawInput, setRawInput] = useState<string>(`{
  "project": "Genius AI Workspace",
  "status": "online",
  "features": [
    "AI Chat Assistant",
    "Tailwind Sandbox",
    "RegExp Tester",
    "JSON Formatter"
  ],
  "dependencies": {
    "react": "^19.0.0",
    "typescript": "~5.8.0"
  }
}`);
  const [result, setResult] = useState<JSONResult>({
    raw: "",
    formatted: "",
    isValid: true,
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!rawInput.trim()) {
      setResult({ raw: "", formatted: "", isValid: true });
      return;
    }

    try {
      const parsed = JSON.parse(rawInput);
      const formatted = JSON.stringify(parsed, null, 2);
      setResult({
        raw: rawInput,
        formatted,
        isValid: true,
      });
    } catch (e: any) {
      setResult({
        raw: rawInput,
        formatted: "",
        isValid: false,
        error: e.message || "Invalid JSON format",
      });
    }
  }, [rawInput]);

  const handleFormat = () => {
    if (result.isValid && result.formatted) {
      setRawInput(result.formatted);
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(rawInput);
      const minified = JSON.stringify(parsed);
      setRawInput(minified);
    } catch (e: any) {
      // Do nothing if invalid
    }
  };

  const handleCopy = () => {
    const textToCopy = result.isValid && result.formatted ? result.formatted : rawInput;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const jsonPresets = [
    {
      label: "User Profile",
      value: `{
  "id": "usr_9921",
  "username": "alex_dev",
  "profile": {
    "fullName": "Alex Rivera",
    "roles": ["developer", "admin"],
    "preferences": {
      "theme": "dark",
      "notifications": true
    }
  }
}`,
    },
    {
      label: "API Response",
      value: `{
  "status": 200,
  "success": true,
  "data": {
    "items": [
      { "id": 1, "name": "Standard Laptop", "price": 1200 },
      { "id": 2, "name": "Mechanical Keyboard", "price": 150 }
    ],
    "pagination": { "page": 1, "per_page": 10, "total": 2 }
  }
}`,
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 bg-[#0d1117] border border-[#30363d] rounded-lg animate-fade-in" id="json-tool">
      <div className="flex items-center justify-between border-b border-[#30363d] pb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-[#d2a8ff] rounded-full animate-pulse" />
          <h3 className="text-xs font-semibold text-white">JSON Formatter & Validator</h3>
        </div>
        <div className="flex gap-1.5">
          {jsonPresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => setRawInput(preset.value)}
              className="text-[10px] font-medium bg-[#21262d] hover:bg-[#161b22] hover:text-[#38bdf8] text-[#8b949e] border border-[#30363d] px-2.5 py-1 rounded transition duration-200 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Editor side */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block">
              Raw JSON Input
            </label>
            <div className="flex gap-2">
              <button
                onClick={handleFormat}
                disabled={!result.isValid}
                className="text-[10px] font-mono bg-[#238636] hover:bg-[#2ea043] text-white disabled:opacity-30 px-2.5 py-1 rounded-md transition duration-200 cursor-pointer font-bold shadow-sm"
              >
                Pretty Print
              </button>
              <button
                onClick={handleMinify}
                disabled={!result.isValid}
                className="text-[10px] font-mono bg-[#21262d] border border-[#30363d] text-[#c9d1d9] hover:bg-[#161b22] disabled:opacity-40 px-2.5 py-1 rounded-md transition duration-200 cursor-pointer font-semibold"
              >
                Minify
              </button>
            </div>
          </div>
          <textarea
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="Paste your JSON string here..."
            className="w-full h-72 bg-[#161b22] border border-[#30363d] rounded-md p-3 font-mono text-xs text-[#c9d1d9] placeholder-[#484f58] focus:outline-none focus:border-[#38bdf8] transition resize-none"
          />
        </div>

        {/* Status / Output side */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-[#8b949e] uppercase tracking-wider block">
              Validation & Formatted Output
            </label>
            {rawInput.trim() && (
              <button
                onClick={handleCopy}
                className="text-[10px] font-mono flex items-center gap-1 bg-[#21262d] border border-[#30363d] hover:bg-[#161b22] text-[#c9d1d9] px-2.5 py-1 rounded-md transition duration-200 cursor-pointer"
              >
                {copied ? <Check size={11} className="text-[#27c93f]" /> : <Copy size={11} />}
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </div>

          <div className="flex-1 min-h-[18rem] bg-[#161b22] border border-[#30363d] rounded-md p-3 relative flex flex-col justify-between">
            {/* Status indicator */}
            <div className="absolute top-3 right-3 z-10">
              {rawInput.trim() ? (
                result.isValid ? (
                  <span className="flex items-center gap-1 text-[9px] bg-[#238636]/10 text-[#238636] border border-[#238636]/30 px-2 py-0.5 rounded-md font-bold uppercase tracking-tight select-none">
                    <Check size={10} /> Valid JSON
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[9px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-tight select-none">
                    <AlertCircle size={10} /> Invalid JSON
                  </span>
                )
              ) : (
                <span className="text-[10px] text-[#484f58] font-semibold font-mono select-none">
                  Empty
                </span>
              )}
            </div>

            {/* Output code area */}
            <div className="flex-1 overflow-auto max-h-56 pr-1">
              {rawInput.trim() ? (
                result.isValid ? (
                  <pre className="font-mono text-xs text-[#58a6ff] whitespace-pre-wrap leading-relaxed">
                    {result.formatted}
                  </pre>
                ) : (
                  <div className="text-rose-400 font-mono text-xs whitespace-pre-wrap leading-relaxed bg-rose-500/5 p-3 rounded-md border border-rose-500/10 mt-6">
                    <div className="font-bold flex items-center gap-1 mb-1 text-sm">
                      <AlertCircle size={14} /> Syntax Error:
                    </div>
                    {result.error}
                  </div>
                )
              ) : (
                <div className="text-[#484f58] font-mono text-xs h-full flex items-center justify-center select-none">
                  Waiting for input...
                </div>
              )}
            </div>

            {/* Simple stat line */}
            {rawInput.trim() && result.isValid && (
              <div className="text-[10px] text-[#8b949e] font-mono border-t border-[#30363d]/40 pt-2 mt-2 flex justify-between items-center select-none">
                <span>Characters: {rawInput.length}</span>
                <span>Lines: {rawInput.split("\n").length}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
