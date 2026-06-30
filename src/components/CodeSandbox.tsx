import { useState, useEffect, useRef } from "react";
import { SandboxCode } from "../types";
import { Play, RotateCcw, Copy, Check, Eye, Code, ExternalLink, Sparkles } from "lucide-react";

interface CodeSandboxProps {
  code?: string;
  onCodeChange?: (code: string) => void;
}

export default function CodeSandbox({ code: externalCode, onCodeChange }: CodeSandboxProps) {
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html");
  const [previewMode, setPreviewMode] = useState<"editor" | "preview" | "split">("split");
  const [copied, setCopied] = useState(false);

  const [code, setCode] = useState<SandboxCode>({
    html: `<div className="min-h-full bg-neutral-950 text-white flex flex-col items-center justify-center p-8 font-sans">
  <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
    <!-- Top Decorative Line -->
    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
    
    <div className="flex items-start justify-between mb-4">
      <div>
        <span className="text-3xs font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
          Tailwind Sandbox
        </span>
        <h3 className="text-lg font-bold text-neutral-100 mt-2">Genius Interactive Card</h3>
      </div>
      <div className="w-10 h-10 bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-700/50">
        <span className="text-xl">✨</span>
      </div>
    </div>
    
    <p className="text-neutral-400 text-xs leading-relaxed mb-6">
      Write custom markup with utility-first Tailwind classes. Click the buttons below or edit the code in the HTML pane to watch real-time updates!
    </p>
    
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800/80">
        <div className="text-2xs text-neutral-500 font-mono">RENDER STATUS</div>
        <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> Active
        </div>
      </div>
      <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-800/80">
        <div className="text-2xs text-neutral-500 font-mono">FRAMEWORK</div>
        <div className="text-xs font-semibold text-neutral-300 mt-0.5">Tailwind v4</div>
      </div>
    </div>
    
    <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold text-xs py-2.5 px-4 rounded-xl transition duration-200 shadow-lg shadow-emerald-500/15 cursor-pointer">
      Interactive Action
    </button>
  </div>
</div>`,
    css: `/* Custom CSS added here will inject into the preview head */
body {
  margin: 0;
  padding: 0;
  background-color: #0a0a0a;
}`,
    js: `// Add dynamic interactivity here
document.querySelector('button')?.addEventListener('click', () => {
  alert('Greetings from the Genius AI Interactive Sandbox!');
});`
  });

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync external code if passed (useful when AI pushes generated code directly)
  useEffect(() => {
    if (externalCode) {
      setCode(prev => ({ ...prev, html: externalCode }));
    }
  }, [externalCode]);

  // Update preview
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      updateIframe();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [code]);

  const updateIframe = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // Build standard Tailwind Play CDN HTML document structure
    const srcDoc = `
      <!DOCTYPE html>
      <html lang="en" class="h-full">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <!-- Load modern Tailwind v3 / Play CDN for standard utility class parsing -->
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
          tailwind.config = {
            theme: {
              extend: {
                fontSize: {
                  '2xs': '0.65rem',
                  '3xs': '0.55rem',
                }
              }
            }
          }
        </script>
        <style>
          ${code.css}
          /* Fix simple rendering container defaults */
          html, body {
            height: 100%;
            margin: 0;
            padding: 0;
            background-color: #0a0a0a;
            color: #f3f4f6;
          }
        </style>
      </head>
      <body class="h-full overflow-auto">
        ${code.html}
        <script>
          try {
            ${code.js}
          } catch (e) {
            console.error("Sandbox JS Error:", e);
          }
        </script>
      </body>
      </html>
    `;

    iframe.srcdoc = srcDoc;
  };

  const handleTextChange = (val: string) => {
    setCode(prev => {
      const updated = { ...prev, [activeTab]: val };
      if (activeTab === "html" && onCodeChange) {
        onCodeChange(val);
      }
      return updated;
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode({
      html: `<!-- Put standard HTML structure here -->\n<div className="p-8 text-center text-neutral-400 font-mono text-sm">\n  Start editing to see changes live...\n</div>`,
      css: "",
      js: ""
    });
  };

  const sandboxPresets = [
    {
      name: "Bento Feature Card",
      html: `<div className="min-h-full bg-neutral-950 text-white flex flex-col items-center justify-center p-8 font-sans">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full">
    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
      <span className="text-3xs font-mono text-purple-400 uppercase tracking-widest bg-purple-500/10 px-2 py-0.5 rounded-full font-bold">Performance</span>
      <h4 className="text-md font-bold mt-3 text-neutral-100">Zero Ingress Latency</h4>
      <p className="text-xs text-neutral-400 mt-2 leading-relaxed">Our Edge computing nodes stream execution pipelines instantly, avoiding high cold starts completely.</p>
    </div>
    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl" />
      <span className="text-3xs font-mono text-teal-400 uppercase tracking-widest bg-teal-500/10 px-2 py-0.5 rounded-full font-bold">API Proxy</span>
      <h4 className="text-md font-bold mt-3 text-neutral-100">Secure Vault Server</h4>
      <p className="text-xs text-neutral-400 mt-2 leading-relaxed">All standard third-party request models route through encrypted micro-environments, shielding sensitive API secrets.</p>
    </div>
  </div>
</div>`
    },
    {
      name: "Price Card UI",
      html: `<div className="min-h-full bg-neutral-950 text-white flex flex-col items-center justify-center p-8 font-sans">
  <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 w-72 shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-500" />
    <div className="text-3xs text-purple-400 font-mono uppercase font-bold tracking-widest">PRO PLAN</div>
    <div className="text-3xl font-extrabold text-neutral-100 mt-2 flex items-baseline gap-1">
      $29<span className="text-xs text-neutral-500 font-normal">/mo</span>
    </div>
    <p className="text-xs text-neutral-400 mt-3">Full platform capabilities, unlimited API calls, and instant developer routing.</p>
    
    <div className="h-px bg-neutral-800/80 my-5" />
    
    <ul className="space-y-3 text-xs text-neutral-300">
      <li className="flex items-center gap-2">✓ <span className="text-neutral-400">Unlimited instances</span></li>
      <li className="flex items-center gap-2">✓ <span className="text-neutral-400">Edge API proxy keys</span></li>
      <li className="flex items-center gap-2">✓ <span className="text-neutral-400">99.9% Ingress SLA</span></li>
    </ul>
    
    <button className="w-full bg-neutral-800 border border-neutral-700 hover:bg-neutral-700 text-white font-semibold text-xs py-2 px-4 rounded-xl mt-6 transition duration-200 cursor-pointer">
      Start Trial
    </button>
  </div>
</div>`
    }
  ];

  return (
    <div className="flex flex-col bg-[#0d1117] border border-[#30363d] rounded-lg overflow-hidden" id="code-sandbox">
      {/* Sandbox Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#161b22] border-b border-[#30363d] px-4 py-2.5 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-[#27c93f] rounded-full animate-pulse" />
          <h3 className="text-xs font-semibold text-white flex items-center gap-1.5">
            Interactive Sandbox <span className="text-[10px] font-mono text-[#8b949e] bg-[#0d1117] border border-[#30363d] px-1.5 py-0.5 rounded">Tailwind Play</span>
          </h3>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Preset Buttons */}
          <div className="hidden md:flex gap-1.5 mr-2">
            {sandboxPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setCode({ html: preset.html, css: "", js: "" })}
                className="text-[10px] font-medium bg-[#21262d] hover:bg-[#161b22] hover:text-[#38bdf8] text-[#8b949e] border border-[#30363d] px-2.5 py-1 rounded transition duration-200 cursor-pointer flex items-center gap-1"
              >
                <Sparkles size={9} className="text-[#38bdf8]" />
                {preset.name}
              </button>
            ))}
          </div>

          {/* Preview Layout Selection */}
          <div className="bg-[#161b22] border border-[#30363d] p-0.5 rounded flex">
            <button
              onClick={() => setPreviewMode("editor")}
              className={`text-[10px] font-medium px-2 py-1 rounded transition cursor-pointer ${previewMode === "editor" ? "bg-[#21262d] text-white border border-[#30363d]" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
              title="Editor only"
            >
              <Code size={11} />
            </button>
            <button
              onClick={() => setPreviewMode("preview")}
              className={`text-[10px] font-medium px-2 py-1 rounded transition cursor-pointer ${previewMode === "preview" ? "bg-[#21262d] text-white border border-[#30363d]" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
              title="Preview only"
            >
              <Eye size={11} />
            </button>
            <button
              onClick={() => setPreviewMode("split")}
              className={`text-[10px] font-medium px-2 py-1 rounded transition cursor-pointer ${previewMode === "split" ? "bg-[#21262d] text-white border border-[#30363d]" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
              title="Split View"
            >
              <div className="flex gap-0.5 items-center">
                <Code size={10} />
                <span className="text-[9px]">|</span>
                <Eye size={10} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Editor & Preview Workspace layout */}
      <div className={`grid ${previewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"} min-h-[400px]`}>
        {/* Code Editor Pane */}
        {(previewMode === "split" || previewMode === "editor") && (
          <div className="flex flex-col border-r border-[#30363d] bg-[#0d1117]">
            {/* Tab Toggles */}
            <div className="flex items-center justify-between bg-[#161b22] border-b border-[#30363d] px-3 py-1.5">
              <div className="flex gap-1.5">
                {(["html", "css", "js"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-[11px] font-mono px-2.5 py-1 transition uppercase ${activeTab === tab ? "bg-[#0d1117] text-[#58a6ff] font-bold border-t-2 border-t-[#58a6ff] border-x border-x-[#30363d]" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
                  >
                    {tab === "html" ? "HTML / Tailwind" : tab}
                  </button>
                ))}
              </div>

              {/* Editor action utilities */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopy}
                  className="text-[10px] font-mono text-[#8b949e] hover:text-white bg-[#21262d] border border-[#30363d] px-2 py-1 rounded flex items-center gap-1 transition cursor-pointer"
                >
                  {copied ? <Check size={11} className="text-[#27c93f]" /> : <Copy size={11} />}
                  Copy
                </button>
                <button
                  onClick={handleReset}
                  className="text-[10px] font-mono text-[#8b949e] hover:text-[#ff7b72] bg-[#21262d] border border-[#30363d] px-2 py-1 rounded flex items-center gap-1 transition cursor-pointer"
                  title="Reset code"
                >
                  <RotateCcw size={11} />
                  Reset
                </button>
              </div>
            </div>

            {/* Input Code Textarea with custom styling to mimic an IDE */}
            <div className="flex-1 flex bg-[#0d1117] font-mono text-[11px] text-[#c9d1d9] relative">
              {/* Fake line numbers */}
              <div className="p-3 select-none text-[#484f58] text-right pr-3 bg-[#0d1117] border-r border-[#30363d] font-mono text-[11px] leading-relaxed w-10">
                {Array.from({ length: Math.max(10, code[activeTab].split("\n").length) }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              <textarea
                value={code[activeTab]}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={`Write standard ${activeTab.toUpperCase()} code...`}
                className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-3 font-mono text-[11px] text-[#c9d1d9] leading-relaxed resize-none h-[400px] overflow-y-auto scrollbar-thin"
                spellCheck={false}
              />
            </div>
          </div>
        )}

        {/* Live Preview Pane */}
        {(previewMode === "split" || previewMode === "preview") && (
          <div className="flex flex-col bg-[#0d1117] relative h-full">
            {/* Preview Status Bar */}
            <div className="bg-[#161b22] border-b border-[#30363d] px-3 py-2 flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#8b949e] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#27c93f] rounded-full animate-pulse" />
                Live Preview Frame
              </span>
              <span className="text-[10px] font-mono text-[#8b949e]">
                Rendering engine ready
              </span>
            </div>

            {/* Actual Iframe Rendering */}
            <div className="flex-1 bg-[#0d1117] min-h-[350px] relative">
              <iframe
                ref={iframeRef}
                title="Sandbox Preview Frame"
                sandbox="allow-scripts"
                className="w-full h-full min-h-[400px] border-none bg-[#0d1117]"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
