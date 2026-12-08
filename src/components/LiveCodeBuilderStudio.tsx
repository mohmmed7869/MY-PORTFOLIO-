import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Eye,
  LayoutPanelLeft,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  Terminal,
} from 'lucide-react';
import { Language } from '../types/portfolio';

interface LiveCodeBuilderStudioProps {
  lang: Language;
}

interface GeneratedApp {
  title: string;
  summary: string;
  code: string;
}

type ViewMode = 'split' | 'preview' | 'code';

function buildStarterApp(lang: Language): GeneratedApp {
  const isAr = lang === 'ar';
  const title = isAr ? 'لعبة X-O الذكية' : 'Smart Tic-Tac-Toe AI';
  const summary = isAr
    ? 'تحدّى الذكاء الاصطناعي على لوحة تفاعلية مع احتساب النتائج الفورية.'
    : 'Challenge an interactive AI opponent with instant win detection and score tracking.';

  const code = `<!DOCTYPE html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    min-height: 100vh;
    background: #06070A;
    color: #F4F4F5;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 18px;
    overflow-x: hidden;
  }
  .panel {
    width: 100%;
    max-width: 340px;
    background: #0D0F14;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 16px;
    padding: 18px;
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    font-size: 13px;
    color: #A1A1AA;
  }
  .score { color: #F59E0B; font-weight: 700; font-family: monospace; }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-bottom: 14px;
  }
  .cell {
    aspect-ratio: 1;
    background: #141821;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    color: #F4F4F5;
    font-size: 28px;
    font-weight: 800;
    cursor: pointer;
    transition: border-color .15s, transform .12s;
  }
  .cell:hover:not(:disabled) { border-color: #F59E0B; transform: translateY(-1px); }
  .cell.x { color: #F59E0B; }
  .cell.o { color: #38BDF8; }
  .cell.win { background: rgba(34, 197, 94, 0.16); border-color: #22C55E; }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .status { font-size: 13px; font-weight: 600; color: #E4E4E7; }
  .btn {
    padding: 8px 14px;
    border-radius: 8px;
    border: none;
    background: #F59E0B;
    color: #06070A;
    font-weight: 700;
    font-size: 12px;
    cursor: pointer;
  }
</style>
</head>
<body>
  <div class="panel">
    <div class="top">
      <span>${isAr ? 'أنت (X) ضد AI (O)' : 'You (X) vs AI (O)'}</span>
      <span class="score" id="score">0 - 0</span>
    </div>
    <div class="grid" id="board"></div>
    <div class="footer">
      <span class="status" id="status">${isAr ? 'دورك الآن' : 'Your Turn'}</span>
      <button class="btn" id="reset">${isAr ? 'جولة جديدة' : 'Reset'}</button>
    </div>
  </div>
<script>
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let cells = Array(9).fill('');
  let over = false;
  let scoreX = 0, scoreO = 0;
  const boardEl = document.getElementById('board');
  const statusEl = document.getElementById('status');
  const scoreEl = document.getElementById('score');

  function checkWinner(b) {
    for (const line of wins) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return { player: b[a], line };
    }
    return b.every(Boolean) ? { player: 'draw', line: [] } : null;
  }

  function render(winLine = []) {
    boardEl.innerHTML = '';
    cells.forEach((val, idx) => {
      const btn = document.createElement('button');
      btn.className = 'cell ' + (val ? val.toLowerCase() : '') + (winLine.includes(idx) ? ' win' : '');
      btn.textContent = val;
      btn.disabled = Boolean(val) || over;
      btn.onclick = () => playMove(idx);
      boardEl.appendChild(btn);
    });
    scoreEl.textContent = scoreX + ' - ' + scoreO;
  }

  function playMove(idx) {
    if (cells[idx] || over) return;
    cells[idx] = 'X';
    const res = checkWinner(cells);
    if (res) return finish(res);
    statusEl.textContent = '${isAr ? 'تفكير AI...' : 'AI thinking...'}';
    over = true;
    render();
    setTimeout(() => {
      const empty = cells.map((v, i) => v ? -1 : i).filter(i => i >= 0);
      if (!empty.length) return;
      const move = empty.includes(4) ? 4 : empty[Math.floor(Math.random() * empty.length)];
      cells[move] = 'O';
      over = false;
      const res2 = checkWinner(cells);
      if (res2) return finish(res2);
      statusEl.textContent = '${isAr ? 'دورك الآن' : 'Your Turn'}';
      render();
    }, 260);
  }

  function finish(res) {
    over = true;
    if (res.player === 'X') { scoreX++; statusEl.textContent = '${isAr ? 'فزت!' : 'You Win!'}'; }
    else if (res.player === 'O') { scoreO++; statusEl.textContent = '${isAr ? 'فاز AI!' : 'AI Wins!'}'; }
    else { statusEl.textContent = '${isAr ? 'تعادل!' : 'Draw!'}'; }
    render(res.line);
  }

  document.getElementById('reset').onclick = () => {
    cells = Array(9).fill('');
    over = false;
    statusEl.textContent = '${isAr ? 'دورك الآن' : 'Your Turn'}';
    render();
  };
  render();
</script>
</body>
</html>`;

  return { title, summary, code };
}

export const LiveCodeBuilderStudio: React.FC<LiveCodeBuilderStudioProps> = ({
  lang,
}) => {
  const starter = useMemo(() => buildStarterApp(lang), [lang]);

  const [promptInput, setPromptInput] = useState('');
  const [currentApp, setCurrentApp] = useState<GeneratedApp>(starter);
  const [typedLength, setTypedLength] = useState<number>(starter.code.length);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );
  const [reloadNonce, setReloadNonce] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const codeScrollRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Sync starter only when user hasn't generated a custom project yet
  const [hasCustomProject, setHasCustomProject] = useState(false);
  useEffect(() => {
    if (!hasCustomProject) {
      setCurrentApp(starter);
      setTypedLength(starter.code.length);
    }
  }, [starter, hasCustomProject]);

  // Smooth typewriter stream effect when a new project arrives
  useEffect(() => {
    if (typedLength >= currentApp.code.length) return;
    const step = Math.max(18, Math.ceil(currentApp.code.length / 75));
    const timer = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(currentApp.code.length, prev + step));
      if (codeScrollRef.current) {
        codeScrollRef.current.scrollTop = codeScrollRef.current.scrollHeight;
      }
    }, 16);
    return () => window.clearTimeout(timer);
  }, [typedLength, currentApp.code]);

  const presets =
    lang === 'ar'
      ? [
          'لعبة الثعبان الكلاسيكية',
          'آلة حاسبة علمية أنيقة',
          'مؤقت تركيز بومودورو مع منبه',
          'لعبة اختبار الذاكرة بالألوان',
        ]
      : [
          'Classic Snake Game',
          'Sleek Scientific Calculator',
          'Pomodoro Focus Timer',
          'Color Memory Match Game',
        ];

  const copy =
    lang === 'ar'
      ? {
          placeholder:
            'اكتب أي لعبة أو مشروع تريده (مثلاً: لعبة ثعبان، متجر، حاسبة، منبه)...',
          buildBtn: 'ابنِ المشروع',
          buildingBtn: 'جاري البرمجة...',
          previewTab: 'المعاينة',
          codeTab: 'الكود',
          splitTab: 'الكود + العرض',
          copyCode: 'نسخ الكود',
          copiedCode: 'تم النسخ',
          reload: 'إعادة تشغيل',
          fullscreen: 'تكبير العرض',
          exitFullscreen: 'تصغير',
          skipTyping: 'إظهار الكود كاملاً',
          liveOutput: 'العرض الحي التفاعلي',
          sourceCode: 'الكود البرمجي (HTML/CSS/JS)',
        }
      : {
          placeholder:
            'Describe any app or game you want (e.g. Snake game, calculator, timer, todo)...',
          buildBtn: 'Build App',
          buildingBtn: 'Writing Code...',
          previewTab: 'Preview',
          codeTab: 'Code',
          splitTab: 'Split View',
          copyCode: 'Copy Code',
          copiedCode: 'Copied',
          reload: 'Restart',
          fullscreen: 'Fullscreen',
          exitFullscreen: 'Exit',
          skipTyping: 'Show Full Code',
          liveOutput: 'Live Interactive Preview',
          sourceCode: 'Source Code (HTML/CSS/JS)',
        };

  const handleGenerate = async (overridePrompt?: string) => {
    const query = (overridePrompt ?? promptInput).trim();
    if (!query || isGenerating) return;
    if (overridePrompt) setPromptInput(overridePrompt);

    setErrorMessage(null);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query, lang }),
      });

      const data = (await res.json()) as {
        title?: string;
        summary?: string;
        code?: string;
        error?: string;
      };

      if (!res.ok || !data.code) {
        setErrorMessage(
          data.error ||
            (lang === 'ar'
              ? 'تعذّر بناء المشروع حالياً، حاول مرة أخرى.'
              : 'Could not generate project right now. Please try again.')
        );
        return;
      }

      setHasCustomProject(true);
      setCurrentApp({
        title: data.title || query,
        summary: data.summary || '',
        code: data.code,
      });
      setTypedLength(0);
      setReloadNonce((n) => n + 1);
    } catch {
      setErrorMessage(
        lang === 'ar'
          ? 'تعذّر الاتصال بخادم التوليد البرمجي.'
          : 'Network error connecting to the code builder server.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentApp.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const effectiveMode: ViewMode =
    !isDesktop && viewMode === 'split' ? 'preview' : viewMode;
  const visibleCode = currentApp.code.slice(0, typedLength);
  const isTyping = typedLength < currentApp.code.length;

  return (
    <div
      id="code-studio"
      className="rounded-2xl border border-white/[0.12] bg-[#0D0F14] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden"
    >
      {/* Unified Studio Header & Prompt Composer */}
      <div className="p-4 sm:p-5 lg:p-6 bg-[#0A0C10] border-b border-white/[0.08] space-y-4">
        {/* Top Row: Active Project Metadata + Unified Mode & Utility Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2 text-xs sm:text-sm">
            <span className="font-display font-bold text-[#F4F4F5] truncate">
              {currentApp.title}
            </span>
            <span className="text-[#71717A]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A1A1AA] truncate">{copy.liveOutput}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
            {/* Mode Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#12151E] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  effectiveMode === 'split'
                    ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <LayoutPanelLeft className="w-3.5 h-3.5" />
                <span>{copy.splitTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  effectiveMode === 'preview'
                    ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{copy.previewTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('code')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  effectiveMode === 'code'
                    ? 'bg-[#F59E0B] text-[#06070A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{copy.codeTab}</span>
              </button>
            </div>

            {/* Utility Action Buttons */}
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleCopyCode()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#12151E] border border-white/[0.08] text-xs font-medium text-[#E4E4E7] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                    <span>{copy.copiedCode}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copy.copyCode}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                title={copy.reload}
                aria-label={copy.reload}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl bg-[#12151E] border border-white/[0.08] text-[#D4D4D8] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                title={copy.fullscreen}
                aria-label={copy.fullscreen}
                className="w-9 h-9 inline-flex items-center justify-center rounded-xl bg-[#12151E] border border-white/[0.08] text-[#D4D4D8] hover:border-[#F59E0B] hover:text-[#F59E0B] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Docked Prompt Bar: Single cohesive container holding input + primary CTA */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleGenerate();
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-xl bg-[#06070A] border border-white/[0.14] focus-within:border-[#F59E0B] transition-colors"
        >
          <div className="flex-1 flex items-center min-w-0">
            <Terminal
              className="w-4 h-4 text-[#F59E0B] ms-3 shrink-0"
              aria-hidden="true"
            />
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder={copy.placeholder}
              disabled={isGenerating}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={isGenerating || !promptInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] disabled:bg-[#F59E0B]/40 text-[#06070A] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{copy.buildingBtn}</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>{copy.buildBtn}</span>
              </>
            )}
          </button>
        </form>

        {/* Aligned Quick Ideas Grid directly beneath the Prompt Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={isGenerating}
              onClick={() => void handleGenerate(preset)}
              className="px-3.5 py-2.5 rounded-xl bg-[#0D0F14] border border-white/[0.08] hover:border-[#F59E0B]/60 text-xs font-medium text-[#D4D4D8] hover:text-[#F59E0B] transition-colors truncate text-center cursor-pointer disabled:opacity-50"
            >
              {preset}
            </button>
          ))}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs sm:text-sm text-red-400"
          >
            {errorMessage}
          </div>
        )}
      </div>

      {/* Main Workspace: Balanced Code Pane + Live Interactive Preview */}
      <div
        className={`grid grid-cols-1 ${
          effectiveMode === 'split' ? 'md:grid-cols-12' : ''
        }`}
      >
        {/* Source Code Pane */}
        {effectiveMode !== 'preview' && (
          <div
            className={`${
              effectiveMode === 'split'
                ? 'md:col-span-5 border-b md:border-b-0 md:border-e border-white/[0.08]'
                : 'md:col-span-12'
            } flex flex-col bg-[#07080B] h-[380px] sm:h-[440px] lg:h-[470px]`}
          >
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0A0C10] border-b border-white/[0.06]">
              <span className="text-xs font-mono text-[#A1A1AA] truncate">
                {copy.sourceCode}
              </span>
              {isTyping && (
                <button
                  type="button"
                  onClick={() => setTypedLength(currentApp.code.length)}
                  className="text-[11px] font-medium text-[#F59E0B] hover:underline shrink-0 cursor-pointer"
                >
                  {copy.skipTyping}
                </button>
              )}
            </div>

            <pre
              ref={codeScrollRef}
              dir="ltr"
              className="flex-1 overflow-auto p-4 text-xs leading-relaxed font-mono text-[#D4D4D8] whitespace-pre-wrap break-words"
            >
              <code>{visibleCode}</code>
              {isTyping && (
                <span className="inline-block w-2 h-4 bg-[#F59E0B] align-middle ms-0.5" />
              )}
            </pre>
          </div>
        )}

        {/* Live Interactive Preview Pane */}
        {effectiveMode !== 'code' && (
          <div
            className={`${
              effectiveMode === 'split' ? 'md:col-span-7' : 'md:col-span-12'
            } relative bg-[#06070A] h-[380px] sm:h-[440px] lg:h-[470px]`}
          >
            {isGenerating && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#06070A]/90 p-6 text-center">
                <Loader2 className="w-7 h-7 text-[#F59E0B] animate-spin" />
                <p className="text-sm font-medium text-[#E4E4E7]">
                  {copy.buildingBtn}
                </p>
              </div>
            )}

            <iframe
              key={`${currentApp.title}-${reloadNonce}`}
              title={currentApp.title}
              sandbox="allow-scripts"
              srcDoc={currentApp.code}
              className="w-full h-full border-0 bg-[#06070A]"
            />
          </div>
        )}
      </div>

      {/* Fullscreen Preview Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentApp.title}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs p-3 sm:p-6 flex flex-col"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-t-2xl bg-[#0D0F14] border border-white/[0.12]">
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-bold text-[#F4F4F5] truncate">
                {currentApp.title}
              </p>
              {currentApp.summary && (
                <p className="text-xs text-[#A1A1AA] truncate">
                  {currentApp.summary}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161922] border border-white/[0.12] text-xs text-[#F4F4F5] hover:border-[#F59E0B] cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{copy.reload}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#06070A] font-semibold text-xs cursor-pointer whitespace-nowrap"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>{copy.exitFullscreen}</span>
              </button>
            </div>
          </div>
          <div className="flex-1 rounded-b-2xl overflow-hidden border-x border-b border-white/[0.12] bg-[#06070A]">
            <iframe
              key={`fs-${currentApp.title}-${reloadNonce}`}
              title={`${currentApp.title} Fullscreen`}
              sandbox="allow-scripts"
              srcDoc={currentApp.code}
              className="w-full h-full border-0 bg-[#06070A]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
