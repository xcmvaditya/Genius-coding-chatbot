import { useState, useEffect } from "react";
import AIChat from "./AIChat";
import CodeSandbox from "./CodeSandbox";
import RegExpPlayground from "./RegExpPlayground";
import JSONTool from "./JSONTool";
import { Sparkles, Code, Play, CheckCircle2, Terminal, Hammer, RefreshCw } from "lucide-react";

export default function AIWorkspace() {
  const [activeTool, setActiveTool] = useState<"sandbox" | "regex" | "json">("sandbox");
  const [sandboxHtml, setSandboxHtml] = useState<string | undefined>(undefined);
  const [sysTime, setSysTime] = useState("");
  const [isServerHealthy, setIsServerHealthy] = useState<boolean | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  // Update clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setSysTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Ping API health on mount
  useEffect(() => {
    fetch("/api/health")
      .then(res => res.json())
      .then(data => {
        setIsServerHealthy(data.status === "healthy");
        setHasApiKey(data.hasApiKey);
      })
      .catch(() => {
        setIsServerHealthy(false);
        setHasApiKey(false);
      });
  }, []);

  // Handler for receiving code snippets from chat
  const handleCodeReceived = (htmlCode: string) => {
    setSandboxHtml(htmlCode);
    setActiveTool("sandbox"); // Focus sandbox automatically
  };

  const toolsList = [
    { id: "sandbox" as const, name: "Code Sandbox", desc: "Live HTML / Tailwind", icon: Code },
    { id: "regex" as const, name: "RegExp Tester", desc: "Pattern Highlight Matcher", icon: Terminal },
    { id: "json" as const, name: "JSON Formatter", desc: "Validate & Pretty Print", icon: Hammer },
  ];

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col font-sans selection:bg-[#38bdf8]/30 selection:text-[#38bdf8]" id="ai-workspace">
      {/* Top Navigation / Status Header */}
      <header className="bg-[#161b22] border-b border-[#30363d] h-12 flex items-center justify-between px-4 select-none shrink-0">
        <div className="flex items-center space-x-4">
          {/* Classic macOS / VSCode Mac dots */}
          <div className="flex space-x-2 mr-4">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#8b949e]">
            <span className="font-semibold text-white">Genius AI</span>
            <span>/</span>
            <span>workspace</span>
            <span>/</span>
            <span className="text-[#c9d1d9]">AIWorkspace.tsx</span>
          </div>
        </div>

        {/* Dashboard Status Pill / Clock */}
        <div className="flex items-center space-x-4 text-[11px] font-mono">
          <div className="flex items-center space-x-2 text-[#8b949e]">
            <span>CLOCK:</span>
            <span className="text-white font-semibold">{sysTime || "00:00:00"}</span>
          </div>

          <div className="flex items-center space-x-2 text-[#8b949e]">
            <span>BACKEND:</span>
            {isServerHealthy === null ? (
              <span className="text-yellow-500 flex items-center gap-1">
                <RefreshCw size={10} className="animate-spin" /> Pinging...
              </span>
            ) : isServerHealthy ? (
              <span className="text-[#238636] flex items-center gap-1 font-semibold bg-[#238636]/10 px-1.5 py-0.5 rounded border border-[#238636]/20 text-[10px]">
                ● ACTIVE
              </span>
            ) : (
              <span className="text-rose-400 flex items-center gap-1 font-semibold">
                ⚠ FALLBACK
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Split Layout Workspace */}
      <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 p-4 gap-4 max-w-[1600px] mx-auto w-full overflow-hidden">
        {/* Column Left: AI Companion Chat Panel (5 columns) */}
        <section className="xl:col-span-5 h-full flex flex-col min-h-[500px]">
          <div className="flex-1 flex flex-col h-full">
            <AIChat 
              onCodeReceived={handleCodeReceived} 
              isServerHealthy={isServerHealthy}
              hasApiKey={hasApiKey}
            />
          </div>
        </section>

        {/* Column Right: Active Workspace Tool (7 columns) */}
        <section className="xl:col-span-7 flex flex-col gap-4 h-full min-h-[500px]">
          {/* Tool Tab Toggle Buttons */}
          <div className="grid grid-cols-3 bg-[#161b22] border border-[#30363d] p-1 rounded-lg">
            {toolsList.map((tool) => {
              const IconComp = tool.icon;
              return (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 rounded-md transition duration-200 cursor-pointer ${
                    activeTool === tool.id
                      ? "bg-[#21262d] text-white shadow-md border border-[#30363d]"
                      : "text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#1c2128]/50"
                  }`}
                >
                  <IconComp size={13} className={activeTool === tool.id ? "text-[#58a6ff]" : "text-[#8b949e]"} />
                  <div className="text-center sm:text-left">
                    <div className="text-[11px] font-bold leading-none">{tool.name}</div>
                    <div className="hidden sm:block text-[9px] text-[#8b949e] mt-0.5 leading-none">{tool.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Workspace Element Frame */}
          <div className="flex-1">
            {activeTool === "sandbox" && (
              <CodeSandbox code={sandboxHtml} onCodeChange={setSandboxHtml} />
            )}
            {activeTool === "regex" && <RegExpPlayground />}
            {activeTool === "json" && <JSONTool />}
          </div>
        </section>
      </main>

      {/* Dashboard Classic Blue High-Density Status Footer Bar */}
      <footer className="h-6 bg-[#007acc] text-white flex items-center px-3 justify-between text-[11px] font-mono select-none shrink-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center"><span className="mr-1 text-xs">⚡</span> main branch</div>
          <div className="flex items-center"><span className="mr-1 text-xs">✓</span> 0 Errors</div>
        </div>
        <div className="flex items-center space-x-4">
          <span>UTF-8</span>
          <span>TypeScript React</span>
          <span>Prettier: ✓</span>
        </div>
      </footer>
    </div>
  );
}
