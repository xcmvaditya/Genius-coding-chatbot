import { useState, useRef, useEffect } from "react";
import { ChatMessage, QuickPrompt } from "../types";
import MarkdownView from "./MarkdownView";
import { Send, Sparkles, RefreshCw, AlertCircle, Trash2, HelpCircle } from "lucide-react";

interface AIChatProps {
  onCodeReceived?: (code: string) => void;
  isServerHealthy?: boolean | null;
  hasApiKey?: boolean | null;
}

export default function AIChat({ onCodeReceived, isServerHealthy, hasApiKey }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forceDemoMode, setForceDemoMode] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with descriptive user-friendly welcome message
  useEffect(() => {
    setMessages([
      {
        id: "system-init-1",
        role: "assistant",
        content: `🇮🇳 **Welcome to India's Elite Developer AI Workbench!** 

Main **Genius AI v4** hoon - India ka sabse premium and fastest coding assistant. Chaliye pehle samajhte hain ki niche aur right side mein kya-kya hai!

### 🗺️ Workspace Map (Niche aur Side ke saare tools):
1. 💬 **Genius AI Chat (Left Panel):** Yahan aap chat karke code generate kar sakte hain. Jab bhi HTML/Tailwind code banega, wo automatically right side ke live Sandbox mein load ho jayega!
2. ⚡ **Interactive Sandbox (Right Top):** Yeh ek live editor aur preview frame hai jahan aap apna Tailwind/HTML, CSS aur JS live dekh aur edit kar sakte hain.
3. 🔍 **RegExp Sandbox (Bottom Left Tab):** Kisi bhi regular expression pattern ko text ke upar test karne aur live highlights dekhne ke liye perfect sandbox.
4. 📦 **JSON Formatter (Bottom Right Tab):** Raw JSON input ko clean, formatting ke sath pretty-print aur minify karne ke liye validator dashboard.

---

### 🚀 Direct Mode active hai! (Yar direct banao na)
Agar aap bina kisi API setting ya Setup ke **instant premium components** test karna chahte hain, toh chat header mein **Direct Demo Mode** select karein! Aap niche diye gaye Kisi bhi suggested button par click karke instant live layouts dekh sakte hain!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Set default forceDemoMode to true if backend tells us hasApiKey is false
  useEffect(() => {
    if (hasApiKey === false) {
      setForceDemoMode(true);
    } else if (hasApiKey === true) {
      setForceDemoMode(false);
    }
  }, [hasApiKey]);

  // Auto scroll chat to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const quickPrompts: QuickPrompt[] = [
    {
      label: "🇮🇳 Indic AI Hero Page",
      prompt: "Make India's Best AI model celebratory layout with saffron and green accents and live metrics.",
      iconName: "Sparkles"
    },
    {
      label: "⚡ Interactive Bento Grid",
      prompt: "Generate a beautiful dark glassmorphic bento box dashboard grid.",
      iconName: "LayoutGrid"
    },
    {
      label: "💳 SaaS Price Plans",
      prompt: "Generate a premium SaaS multi-tier pricing card panel with custom buttons.",
      iconName: "CreditCard"
    },
    {
      label: "📝 Interactive Sprints Todo",
      prompt: "Create an interactive progress-tracked todo list sprint panel.",
      iconName: "List"
    }
  ];

  // Smart client-side responder to provide premium layouts instantly without API keys
  const getMockAIResponse = (userInput: string): string => {
    const query = userInput.toLowerCase();
    
    if (query.includes("india") || query.includes("bharat") || query.includes("best") || query.includes("model") || query.includes("celebrat")) {
      return `Aapke liye pesh hai **India ka sabse best AI celebratory layout**! Maine isko high-end premium accents aur subtle national color hints (saffron, white, green) ke sath design kiya hai. Isme modern stats aur fully interactive micro-cards hain.

\`\`\`html
<div class="min-h-full bg-[#0d1117] text-white flex flex-col items-center justify-center p-8 font-sans">
  <div class="max-w-md w-full bg-gradient-to-b from-[#161b22] to-[#0d1117] border-2 border-[#58a6ff]/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
    <!-- Top saffron, white, green color ribbons -->
    <div class="absolute top-0 left-0 right-0 h-1 grid grid-cols-3">
      <div class="h-full bg-[#FF9933]"></div>
      <div class="h-full bg-white"></div>
      <div class="h-full bg-[#128807]"></div>
    </div>
    
    <div class="text-center mt-2">
      <span class="text-[9px] font-mono text-[#ff7b72] bg-[#ff7b72]/10 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">INDIA'S BEST AI WORKSPACE</span>
      <h3 class="text-lg font-extrabold text-white mt-3">Indic AI Workspace Edition</h3>
      <p class="text-[#8b949e] text-xs mt-1.5 leading-relaxed">Crafting high-fidelity components, regular expressions matches, and JSON data pipelines at sub-millisecond local response speeds.</p>
    </div>

    <div class="grid grid-cols-3 gap-2 my-6 text-center">
      <div class="bg-[#161b22] border border-[#30363d] p-2.5 rounded-lg">
        <span class="block text-[8px] font-mono text-[#8b949e]">LATENCY</span>
        <span class="block text-xs font-bold text-[#38bdf8] mt-1">~0.4ms</span>
      </div>
      <div class="bg-[#161b22] border border-[#30363d] p-2.5 rounded-lg">
        <span class="block text-[8px] font-mono text-[#8b949e]">MODEL</span>
        <span class="block text-xs font-bold text-white mt-1">Genius v4</span>
      </div>
      <div class="bg-[#161b22] border border-[#30363d] p-2.5 rounded-lg flex flex-col justify-center items-center">
        <span class="block text-[8px] font-mono text-[#8b949e]">LOCATION</span>
        <span class="flex items-center gap-1 text-[11px] font-bold text-[#238636] mt-1">🇮🇳 Bharat</span>
      </div>
    </div>

    <div class="bg-[#21262d] border border-[#30363d] rounded-lg p-3 text-2xs text-[#c9d1d9] font-mono flex items-center justify-between">
      <span>Status: Operating at Premium Level</span>
      <span class="flex h-2 w-2 relative">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#238636] opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2 w-2 bg-[#238636]"></span>
      </span>
    </div>
  </div>
</div>
\`\`\`

Maine iska dynamic code right side ke Sandbox mein inject kar diya hai! Preview tab par click karke iska clean rendering enjoy karein!`;
    }

    if (query.includes("bento") || query.includes("grid") || query.includes("layout") || query.includes("dashboard")) {
      return `Arrey wah! Pesh hai ek **highly premium dark bento box grid layout** jisko maine sleek spacing, glowing ambient lights, aur fully modern typography ke sath craft kiya hai.

\`\`\`html
<div class="min-h-full bg-neutral-950 text-white p-6 font-sans flex items-center justify-center">
  <div class="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-4">
    <!-- Large Card -->
    <div class="md:col-span-2 bg-[#161b22] border border-[#30363d] p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between h-56 group hover:border-[#38bdf8]/50 transition-all duration-300">
      <div class="absolute -right-10 -top-10 w-44 h-44 bg-[#38bdf8]/10 rounded-full blur-3xl group-hover:bg-[#38bdf8]/15 transition-all duration-500"></div>
      <div>
        <span class="text-[9px] font-mono text-[#38bdf8] bg-[#38bdf8]/10 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">AI Inference Engine</span>
        <h3 class="text-base font-bold text-white mt-2.5">Indic Language Tokenization v4</h3>
        <p class="text-[#8b949e] text-xs mt-1.5 max-w-md">Our high-density context analyzer tokenizes mixed Hindi-English (Hinglish) syntax blocks 3.4x faster than standard setups.</p>
      </div>
      <div class="flex items-center justify-between text-[11px] font-mono text-[#58a6ff]">
        <span class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-[#238636] animate-ping"></span> Live Endpoint Ready
        </span>
        <span class="font-bold cursor-pointer hover:underline">View Docs →</span>
      </div>
    </div>

    <!-- Stat Small Card -->
    <div class="bg-[#161b22] border border-[#30363d] p-6 rounded-2xl flex flex-col justify-between h-56 hover:border-[#38bdf8]/50 transition-all duration-300">
      <div>
        <span class="text-[9px] font-mono text-[#ff7b72] bg-[#ff7b72]/10 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">THROUGHPUT</span>
        <h4 class="text-3xl font-black text-white mt-4">99.98%</h4>
        <p class="text-[#8b949e] text-xs mt-1.5">Guaranteed uptime with instant edge routing nodes.</p>
      </div>
      <div class="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
        <div class="w-[99.98%] h-full bg-[#238636]"></div>
      </div>
    </div>

    <!-- Secondary Small Card -->
    <div class="bg-[#161b22] border border-[#30363d] p-5 rounded-2xl flex flex-col justify-between hover:border-[#38bdf8]/50 transition-all duration-300">
      <div>
        <div class="w-8 h-8 bg-[#21262d] border border-[#30363d] rounded-lg flex items-center justify-center mb-3">
          <span class="text-sm">🛡️</span>
        </div>
        <h4 class="text-xs font-bold text-white">Encrypted Handshake</h4>
        <p class="text-[#8b949e] text-[11px] mt-1 leading-relaxed">Direct TLS 1.3 tunnels protecting private user chats securely.</p>
      </div>
    </div>

    <!-- Medium Card 2 -->
    <div class="md:col-span-2 bg-[#161b22] border border-[#30363d] p-5 rounded-2xl flex items-center justify-between hover:border-[#38bdf8]/50 transition-all duration-300">
      <div class="max-w-md">
        <span class="text-[9px] font-mono text-[#d2a8ff] bg-[#d2a8ff]/10 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">Workspace Tech</span>
        <h4 class="text-sm font-bold text-white mt-2">Active Multi-Tool Configuration</h4>
        <p class="text-[#8b949e] text-xs mt-1 leading-relaxed">Toggle between JSON validation grids, active regex analyzers, and the standard sandbox environment seamlessly.</p>
      </div>
      <div class="w-12 h-12 bg-gradient-to-br from-[#1f6feb] to-[#38bdf8] rounded-xl flex items-center justify-center shadow-lg shadow-[#1f6feb]/20 shrink-0">
        <span class="text-md">⚡</span>
      </div>
    </div>
  </div>
</div>
\`\`\`

Maine is design ko Sandbox mein push kiya hai! Is bento layout ko check karne ke liye live screen check karein!`;
    }

    if (query.includes("pricing") || query.includes("plan") || query.includes("price") || query.includes("pay")) {
      return `SaaS applications ke liye pesh hai ek **gorgeous pricing grid component**! Isme elegant shadows, checkmark features list, popular badges aur highly styled interactive CTA buttons hain.

\`\`\`html
<div class="min-h-full bg-neutral-950 text-white p-8 font-sans flex flex-col items-center justify-center">
  <div class="text-center mb-8">
    <span class="text-[10px] font-mono text-[#38bdf8] bg-[#38bdf8]/10 px-3 py-1 rounded-md font-bold uppercase tracking-widest">TRANSPARENT TIERING</span>
    <h3 class="text-xl font-bold text-white mt-3">Simple Developer Pricing</h3>
    <p class="text-[#8b949e] text-xs mt-1.5">No hidden margins. Pick the tier that matches your project requirements.</p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">
    <!-- Hobby Card -->
    <div class="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 flex flex-col justify-between relative">
      <div>
        <div class="text-[10px] font-mono text-[#8b949e] font-bold tracking-wider">SANDBOX FREE</div>
        <div class="text-2xl font-black text-white mt-1.5">$0 <span class="text-xs text-[#8b949e] font-normal">/ month</span></div>
        <p class="text-[#8b949e] text-xs mt-2.5">Perfect for prototyping custom designs, regular expression checks, and basic JSON pretty-printing.</p>
        
        <div class="h-px bg-[#30363d]/50 my-5"></div>
        
        <ul class="space-y-2.5 text-xs text-[#c9d1d9]">
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">Full offline mock editor access</span></li>
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">Regular Expression highlighted matcher</span></li>
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">JSON formatter & validator tool</span></li>
        </ul>
      </div>
      <button class="w-full bg-[#21262d] hover:bg-[#30363d] text-white font-semibold text-xs py-2 px-4 rounded-lg mt-6 border border-[#30363d] transition duration-200 cursor-pointer">
        Use Free Offline
      </button>
    </div>

    <!-- Pro Card -->
    <div class="bg-[#161b22] border-2 border-[#38bdf8] rounded-2xl p-6 flex flex-col justify-between relative shadow-2xl shadow-[#38bdf8]/10">
      <div class="absolute -top-3 right-4 bg-[#38bdf8] text-[#0d1117] text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
        Most Popular
      </div>
      <div>
        <div class="text-[10px] font-mono text-[#38bdf8] font-bold tracking-wider">GENIUS LIVE API</div>
        <div class="text-2xl font-black text-white mt-1.5">$19 <span class="text-xs text-[#8b949e] font-normal">/ month</span></div>
        <p class="text-[#8b949e] text-xs mt-2.5">Connect your standard GEMINI_API_KEY secure secret to generate live custom layouts via conversational chat.</p>
        
        <div class="h-px bg-[#30363d]/50 my-5"></div>
        
        <ul class="space-y-2.5 text-xs text-[#c9d1d9]">
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-white font-semibold">Live Gemini 1.5 & 3.5 responses</span></li>
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">Automatic Sandbox CSS/HTML injects</span></li>
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">Comprehensive system context recall</span></li>
          <li class="flex items-center gap-2 text-[#238636]">✓ <span class="text-[#8b949e]">Priority rendering servers</span></li>
        </ul>
      </div>
      <button class="w-full bg-gradient-to-r from-[#58a6ff] to-[#38bdf8] text-[#0d1117] font-bold text-xs py-2 px-4 rounded-lg mt-6 shadow-md transition duration-200 cursor-pointer hover:opacity-90">
        Activate Live Key
      </button>
    </div>
  </div>
</div>
\`\`\`

Maine is standard response code ko live editor mein inject kar diya hai, please sandbox side check karein!`;
    }

    if (query.includes("todo") || query.includes("list") || query.includes("task") || query.includes("sprint")) {
      return `Developer sprints ko coordinate karne ke liye pesh hai ek **extremely beautiful, progress-tracked Todo List UI** card! Isme high-density checklist inputs, status highlights aur dynamic gradients lagaye gaye hain.

\`\`\`html
<div class="min-h-full bg-neutral-950 text-white p-6 font-sans flex items-center justify-center">
  <div class="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-2xl p-5 shadow-2xl relative">
    <div class="flex items-center justify-between border-b border-[#30363d] pb-3 mb-4">
      <div class="flex items-center gap-2">
        <span class="text-md">📝</span>
        <h3 class="text-sm font-bold text-white">Daily Dev Sprints</h3>
      </div>
      <span class="text-[10px] font-mono bg-[#38bdf8]/10 text-[#38bdf8] px-2 py-0.5 rounded-full font-bold">3 of 5 done</span>
    </div>

    <!-- Progress bar -->
    <div class="h-1.5 bg-[#21262d] rounded-full overflow-hidden mb-5">
      <div class="w-[60%] h-full bg-gradient-to-r from-[#58a6ff] to-[#38bdf8]"></div>
    </div>

    <!-- Todo list items -->
    <div class="space-y-2.5">
      <div class="flex items-center justify-between bg-[#0d1117] p-2.5 rounded-lg border border-[#30363d] opacity-60">
        <div class="flex items-center gap-2.5">
          <span class="text-xs text-[#238636]">✓</span>
          <span class="text-xs line-through text-[#8b949e]">Configure GEMINI_API_KEY secure secret</span>
        </div>
        <span class="text-[9px] font-mono text-[#484f58]">High</span>
      </div>

      <div class="flex items-center justify-between bg-[#0d1117] p-2.5 rounded-lg border border-[#30363d] opacity-60">
        <div class="flex items-center gap-2.5">
          <span class="text-xs text-[#238636]">✓</span>
          <span class="text-xs line-through text-[#8b949e]">Initialize custom Express proxy server</span>
        </div>
        <span class="text-[9px] font-mono text-[#484f58]">High</span>
      </div>

      <div class="flex items-center justify-between bg-[#0d1117] p-2.5 rounded-lg border border-[#30363d] opacity-60">
        <div class="flex items-center gap-2.5">
          <span class="text-xs text-[#238636]">✓</span>
          <span class="text-xs line-through text-[#8b949e]">Format static workspace layouts to v4</span>
        </div>
        <span class="text-[9px] font-mono text-[#484f58]">Med</span>
      </div>

      <div class="flex items-center justify-between bg-[#0d1117] p-2.5 rounded-lg border-l-2 border-l-[#38bdf8] border-[#30363d]">
        <div class="flex items-center gap-2.5">
          <input type="checkbox" checked class="w-3.5 h-3.5 rounded border-[#30363d] bg-[#0d1117] text-[#38bdf8]" />
          <span class="text-xs text-white">Deliver direct offline fallback response</span>
        </div>
        <span class="text-[9px] font-mono text-[#38bdf8] bg-[#38bdf8]/10 px-1 rounded">Active</span>
      </div>

      <div class="flex items-center justify-between bg-[#0d1117] p-2.5 rounded-lg border-l-2 border-l-[#d2a8ff] border-[#30363d]">
        <div class="flex items-center gap-2.5">
          <input type="checkbox" class="w-3.5 h-3.5 rounded border-[#30363d] bg-[#0d1117] text-[#38bdf8]" />
          <span class="text-xs text-white">Present India's Best AI showcase to user</span>
        </div>
        <span class="text-[9px] font-mono text-[#d2a8ff] bg-[#d2a8ff]/10 px-1 rounded">Active</span>
      </div>
    </div>

    <!-- Quick add control -->
    <div class="mt-4 pt-4 border-t border-[#30363d]/50 flex gap-2">
      <input type="text" placeholder="Add new sprint task..." class="flex-1 bg-[#0d1117] border border-[#30363d] rounded-lg px-2.5 py-1.5 text-xs text-[#c9d1d9] focus:outline-none focus:border-[#38bdf8]" />
      <button class="bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-white px-2.5 rounded-lg text-xs font-bold transition cursor-pointer">+</button>
    </div>
  </div>
</div>
\`\`\`

Todo task UI is ready in your Sandbox! Preview panel check karke live changes dekhein!`;
    }

    if (query.includes("button") || query.includes("btn") || query.includes("click")) {
      return `Pesh hai ek **gorgeous custom micro-interactions button group** layout! Isme real pulse ring animations, gradient flow patterns aur state highlights setup hain.

\`\`\`html
<div class="min-h-full bg-neutral-950 text-white flex flex-col items-center justify-center p-8 font-sans">
  <div class="max-w-md w-full bg-[#161b22] border border-[#30363d] rounded-2xl p-6 shadow-2xl text-center">
    <span class="text-[10px] font-mono text-[#38bdf8] font-bold bg-[#38bdf8]/10 px-2.5 py-1 rounded-md">PREMIUM MICRO-INTERACTIONS</span>
    <h3 class="text-md font-bold text-white mt-3">Interactive Button Collection</h3>
    <p class="text-[#8b949e] text-xs mt-1.5 mb-6">Experience fluid state transitions, custom glowing effects, and elegant typography alignments.</p>
    
    <div class="flex flex-col gap-4">
      <button class="w-full bg-gradient-to-r from-[#58a6ff] to-[#38bdf8] hover:from-[#38bdf8] hover:to-[#58a6ff] text-[#0d1117] font-bold text-xs py-3 px-4 rounded-lg shadow-lg hover:shadow-[#38bdf8]/20 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer">
        <span>Get Started Instantly</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      </button>
      
      <button class="w-full bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] hover:text-white font-semibold text-xs py-3 px-4 rounded-lg border border-[#30363d] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group">
        <span class="absolute right-0 top-0 w-8 h-8 bg-white/5 rounded-full blur-md transform translate-x-2 -translate-y-2 group-hover:scale-150 transition-all duration-500"></span>
        <span>Secondary Action</span>
      </button>
    </div>
  </div>
</div>
\`\`\`

Maine iska component code Sandbox right top frame mein inject kar diya hai, please inspect and edit it freely!`;
    }

    // Default fallback container
    return `Maine aapki coding request ko receive kiya hai: "*${userInput}*". 

Mujhe bahut khushi hai ki aap **India's Best AI Model** platform par design kar rahe hain! Main offline sandbox mode ke zariye is interface ko direct handle kar raha hoon. 

Aapki is request ke adhaar par maine niche diya gaya **Interactive UI Control Panel Dashboard** build kiya hai jo aapke intent ko suit karta hai:

\`\`\`html
<div class="min-h-full bg-[#0d1117] text-white flex flex-col items-center justify-center p-8 font-sans">
  <div class="max-w-md w-full bg-[#161b22] border border-[#30363d] rounded-xl p-5 shadow-xl">
    <div class="flex items-center gap-2.5 border-b border-[#30363d] pb-3 mb-4">
      <div class="w-7 h-7 bg-[#38bdf8]/15 text-[#38bdf8] rounded-lg flex items-center justify-center font-bold">🛠️</div>
      <div>
        <h3 class="text-xs font-bold text-white">Genius Custom Controller</h3>
        <p class="text-[9px] text-[#8b949e]">Offline Smart Fallback Template Container</p>
      </div>
    </div>

    <p class="text-[#c9d1d9] text-xs leading-relaxed mb-4">
      You typed: <strong class="text-[#58a6ff]">"${userInput}"</strong>. This dashboard demonstrates high-fidelity visual consistency.
    </p>

    <div class="space-y-3">
      <div class="bg-[#0d1117] p-2.5 rounded-md border border-[#30363d] flex items-center justify-between">
        <span class="text-[11px] text-[#8b949e] font-mono">DEMO MODE STATUS</span>
        <span class="text-[10px] text-[#238636] font-bold bg-[#238636]/10 px-2 py-0.5 rounded-md uppercase">ACTIVE OK</span>
      </div>
      <div class="bg-[#0d1117] p-2.5 rounded-md border border-[#30363d] flex items-center justify-between">
        <span class="text-[11px] text-[#8b949e] font-mono">INTENT DETECTED</span>
        <span class="text-[10px] text-[#38bdf8] font-bold bg-[#38bdf8]/10 px-2 py-0.5 rounded-md uppercase">CUSTOM INTERFACE</span>
      </div>
    </div>

    <button class="w-full bg-[#38bdf8] hover:bg-[#0ea5e9] text-[#0d1117] font-bold text-xs py-2 px-4 rounded-lg mt-5 transition duration-200 cursor-pointer">
      Confirm Core Actions
    </button>
  </div>
</div>
\`\`\`

Maine iska layout Sandbox panel mein feed kar diya hai! Upar interactive buttons ko use karke dusre layouts bhi explore kar sakte hain!`;
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    const isOffline = forceDemoMode || !hasApiKey;

    if (isOffline) {
      // Simulate real-time model thinking delay for premium look and feel
      setTimeout(() => {
        const replyText = getMockAIResponse(textToSend);
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, assistantMsg]);

        const codeBlockMatch = replyText.match(/```(?:html)?\n([\s\S]*?)```/);
        if (codeBlockMatch && codeBlockMatch[1] && onCodeReceived) {
          onCodeReceived(codeBlockMatch[1]);
        }
        setIsLoading(false);
      }, 1000);

      return;
    }

    try {
      // Build standard history context for full conversational awareness
      const chatHistory = [...messages, userMsg].map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: chatHistory
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to reach Genius AI model server.");
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);

      // Detect if there's any HTML code generated to automatically suggest loading into Sandbox
      const codeBlockMatch = data.content.match(/```(?:html)?\n([\s\S]*?)```/);
      if (codeBlockMatch && codeBlockMatch[1] && onCodeReceived) {
        // Offer standard auto-loading
        onCodeReceived(codeBlockMatch[1]);
      }

    } catch (err: any) {
      console.error("Chat error:", err);
      if (err.message === "Failed to fetch" || !hasApiKey) {
        setErrorMsg(
          "No response received from the server. This usually means the GEMINI_API_KEY is missing or invalid in your secrets.\n\n" +
          "👉 **How to configure your API Key / API Key kaise set karein:**\n" +
          "1. Click the **Settings** gear icon in the top right menu of AI Studio.\n" +
          "2. Click on **Secrets**.\n" +
          "3. Create a secret named **GEMINI_API_KEY** and paste your Gemini API key from Google AI Studio as the value.\n" +
          "4. Click **Save Secrets** and refresh the page.\n\n" +
          "Hindi instructions:\n" +
          "1. AI Studio ke top right side mein **Settings** (gear icon) par click karein.\n" +
          "2. **Secrets** option par click karein.\n" +
          "3. Ek naya secret add karein jiska Name `GEMINI_API_KEY` ho, aur Value mein apni Gemini API Key paste karein.\n" +
          "4. **Save** par click karke is page ko ek baar reload/refresh karein."
        );
      } else {
        setErrorMsg(err.message || "An error occurred while communicating with Genius AI.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "system-init-reset",
        role: "assistant",
        content: "Chat history cleared. How can I assist you with code generation or optimization now?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorMsg(null);
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1117] border border-[#30363d] rounded-lg overflow-hidden shadow-xl" id="ai-chat">
      {/* Chat header */}
      <div className="flex items-center justify-between bg-[#161b22] border-b border-[#30363d] px-4 py-2.5 select-none shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#38bdf8] flex items-center justify-center shadow-sm">
            <span className="text-[10px] text-[#0d1117] font-black italic">G</span>
          </div>
          <div>
            <div className="font-bold text-xs text-white">Genius AI Chat</div>
            <div className="text-[9px] font-mono text-[#8b949e] flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${forceDemoMode ? "bg-[#d2a8ff]" : "bg-[#238636]"} inline-block`} />
              {forceDemoMode ? "Direct Mock Engine" : "Live API Connect"}
            </div>
          </div>
        </div>

        {/* Mode Selector Toggle Pill */}
        <div className="flex items-center gap-2">
          <div className="bg-[#0d1117] border border-[#30363d] p-0.5 rounded flex text-[10px] font-mono">
            <button
              onClick={() => setForceDemoMode(true)}
              className={`px-2 py-0.5 rounded text-[9px] transition cursor-pointer font-bold ${forceDemoMode ? "bg-[#d2a8ff] text-[#0d1117]" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
              title="Activate Mock responses locally without API Key"
            >
              Direct Demo
            </button>
            <button
              onClick={() => {
                if (!hasApiKey) {
                  setErrorMsg("No API Key configured yet. You can still use 'Direct Demo' perfectly!");
                }
                setForceDemoMode(false);
              }}
              className={`px-2 py-0.5 rounded text-[9px] transition cursor-pointer font-bold ${!forceDemoMode ? "bg-[#238636] text-white" : "text-[#8b949e] hover:text-[#c9d1d9]"}`}
              title="Use Live Gemini API via back-end key"
            >
              Live API
            </button>
          </div>

          <button
            onClick={handleClearChat}
            className="text-[#8b949e] hover:text-[#ff7b72] p-1.5 rounded hover:bg-[#21262d] transition duration-200 cursor-pointer"
            title="Clear Chat History"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Chat messages viewport */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[460px] scrollbar-thin bg-[#0d1117]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 max-w-[95%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            {/* Avatar */}
            <div className={`w-6 h-6 rounded flex items-center justify-center text-[10px] select-none border shrink-0 font-bold ${
              msg.role === "user"
                ? "bg-[#21262d] border-[#30363d] text-[#c9d1d9]"
                : "bg-[#161b22] border-[#30363d] text-[#38bdf8]"
            }`}>
              {msg.role === "user" ? "U" : "AI"}
            </div>

            {/* Bubble */}
            <div className="flex flex-col gap-1 max-w-[calc(100%-2rem)]">
              <div className={`rounded-lg p-3 text-xs border relative leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#21262d] border-[#30363d] text-[#c9d1d9]"
                  : "bg-[#161b22] border-[#30363d] text-[#c9d1d9]"
              }`}>
                {msg.role === "assistant" && (
                  <div className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 bg-[#38bdf8] rounded-full flex items-center justify-center shadow-md border border-[#0d1117]">
                    <span className="text-[7px] text-[#0d1117] font-bold">★</span>
                  </div>
                )}
                <MarkdownView content={msg.content} onSendToSandbox={onCodeReceived} />
              </div>
              <span className={`text-[9px] font-mono text-[#484f58] self-end ${msg.role === "user" ? "mr-1" : "ml-1 self-start"}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2.5 max-w-[90%] mr-auto">
            <div className="w-6 h-6 rounded bg-[#161b22] border border-[#30363d] text-[#38bdf8] flex items-center justify-center text-[10px] font-bold select-none">
              AI
            </div>
            <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-2 flex items-center gap-2">
              <span className="text-2xs text-[#8b949e] font-mono">Thinking</span>
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce delay-100" />
                <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce delay-200" />
                <span className="w-1.5 h-1.5 bg-[#38bdf8] rounded-full animate-bounce delay-300" />
              </span>
            </div>
          </div>
        )}

        {errorMsg && (() => {
          const isHighDemandError = errorMsg.includes("503") || 
            errorMsg.toLowerCase().includes("demand") || 
            errorMsg.includes("UNAVAILABLE") || 
            errorMsg.toLowerCase().includes("limit") ||
            errorMsg.toLowerCase().includes("resource");
          
          return (
            <div className="bg-rose-950/10 border border-rose-900/40 p-4 rounded-xl flex flex-col gap-3 font-sans my-2 animate-fade-in shadow-lg">
              <div className="flex items-start gap-2.5 text-xs text-rose-300">
                <AlertCircle size={16} className="text-rose-400 shrink-0 mt-0.5 animate-pulse" />
                <div className="flex-1">
                  <span className="font-extrabold text-white block mb-1 text-xs tracking-wide">
                    {isHighDemandError ? "⚠️ Gemini Server Busy (503 Alert)" : "⚠️ System Alert"}
                  </span>
                  <div className="leading-relaxed text-[11px] text-[#8b949e]">
                    {isHighDemandError ? (
                      <div className="space-y-1.5">
                        <p>Google's Gemini API is currently experiencing a temporary high demand spike.</p>
                        <p className="text-amber-400 font-medium">
                          🇮🇳 **Premium Fast Fix:** Aap upper **"Direct Demo"** mode select karke instant components load kar sakte hain bina kisi server limit ke!
                        </p>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{errorMsg}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-1">
                {isHighDemandError && (
                  <button
                    onClick={() => {
                      setForceDemoMode(true);
                      setErrorMsg(null);
                    }}
                    className="text-[10px] font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-3 py-1.5 rounded-lg transition shadow-md cursor-pointer flex items-center gap-1 hover:scale-[1.02] active:scale-95"
                  >
                    🚀 Activate Direct Demo
                  </button>
                )}
                <button
                  onClick={() => {
                    setErrorMsg(null);
                    const lastUserMessage = [...messages].reverse().find(m => m.role === "user");
                    if (lastUserMessage) {
                      handleSend(lastUserMessage.content);
                    }
                  }}
                  className="text-[10px] font-bold bg-[#21262d] text-[#c9d1d9] hover:bg-[#30363d] border border-[#30363d] px-3 py-1.5 rounded-lg transition cursor-pointer hover:text-white"
                >
                  🔄 Retry Request
                </button>
                <button
                  onClick={() => setErrorMsg(null)}
                  className="text-[10px] font-semibold text-[#8b949e] hover:text-[#c9d1d9] px-2 py-1.5 rounded-lg transition cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          );
        })()}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Panel */}
      <div className="px-4 py-2.5 border-t border-[#30363d] bg-[#161b22]">
        <div className="flex items-center gap-1 text-[10px] font-bold text-[#8b949e] uppercase tracking-wider mb-2">
          <Sparkles size={10} className="text-[#38bdf8]" />
          <span>SUGGESTED ACTIONS</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp.prompt)}
              disabled={isLoading}
              className="text-[10px] font-medium bg-[#21262d] hover:bg-[#161b22] hover:text-[#38bdf8] text-[#8b949e] border border-[#30363d] px-2.5 py-1 rounded-md transition duration-200 disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input controls */}
      <div className="p-4 border-t border-[#30363d] bg-[#0d1117]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="relative"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend(input);
              }
            }}
            placeholder={forceDemoMode ? "Ask for any layout to build in Direct Demo Mode..." : "Ask Live Gemini AI to code..."}
            className="w-full bg-[#161b22] border border-[#30363d] rounded-md p-2.5 pr-12 text-xs text-[#c9d1d9] placeholder-[#484f58] focus:outline-none focus:border-[#38bdf8] resize-none focus:ring-0"
            rows={2}
          />
          <div className="absolute right-2.5 bottom-3.5 flex space-x-2">
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-7 h-7 rounded bg-[#38bdf8] hover:bg-[#0ea5e9] disabled:opacity-30 text-[#0d1117] flex items-center justify-center transition duration-200 cursor-pointer shadow-md"
            >
              <Send size={11} />
            </button>
          </div>
        </form>

        <div className="mt-2.5 flex justify-between items-center text-[10px] text-[#484f58] font-mono select-none">
          <span className="flex items-center gap-1 text-[#8b949e]">
            <HelpCircle size={10} />
            Supports HTML, Tailwind CSS & JS sandbox injection
          </span>
          <span className="flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#238636] mr-1 inline-block animate-pulse" />
            Genius v4 Active
          </span>
        </div>
      </div>
    </div>
  );
}
