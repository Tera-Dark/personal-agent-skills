import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  Menu,
  Moon,
  Package,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { AestheticUpgradeView } from './components/AestheticUpgradeView';
import { PromptStudioView } from './components/PromptStudioView';
import { WebLauncherView } from './components/WebLauncherView';
import { TagGateView } from './components/TagGateView';
import { RepoDiagnosticsView } from './components/RepoDiagnosticsView';
import { SegmentedControl, UndoToast, type UndoToastItem } from './components/CupertinoControls';
import {
  BRIEF_PRESETS,
  DEFAULT_REPO,
  FALLBACK_MANIFEST,
  INITIAL_DESIGN_LOCKS,
} from './lib/fallbackManifest';
import { CREATIVE_DOMAINS } from './lib/multiDomainPack';
import type {
  CompileMode,
  CreativeDomain,
  DesignLock,
  RepoManifest,
  TargetModel,
  TaskPackId,
} from './lib/types';

type ActiveTab = 'upgrade' | 'studio' | 'launcher' | 'tag-gate' | 'diagnostics';
type ThemeMode = 'light' | 'dark';

const NAV_ITEMS: Array<{
  id: ActiveTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'upgrade', label: '双仓升级包 · v8.5', icon: Sparkles },
  { id: 'studio', label: '多域提示词专辑', icon: Sliders },
  { id: 'launcher', label: '网页端打包', icon: Package },
  { id: 'tag-gate', label: '标签核验门', icon: ShieldCheck },
  { id: 'diagnostics', label: '仓库诊断与优化', icon: Activity },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('upgrade');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');

  // Live GitHub Repo Manifest
  const [manifest, setManifest] = useState<RepoManifest>(FALLBACK_MANIFEST);
  const [syncingRepo, setSyncingRepo] = useState(false);

  // Forgiveness Toast (Undo > Alert)
  const [toast, setToast] = useState<UndoToastItem | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((next: Omit<UndoToastItem, 'id'>) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = `toast-${Date.now()}`;
    setToast({ id, ...next });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 5200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  // Sync `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Shared Workspace State across Studio / Launcher / Tag Gate
  const [domain, setDomain] = useState<CreativeDomain>('image');
  const [brief, setBrief] = useState(BRIEF_PRESETS[0].brief);
  const [targetModel, setTargetModel] = useState<TargetModel>('nai5');
  const [taskPack, setTaskPack] = useState<TaskPackId>('cinematic-duo');
  const [mode, setMode] = useState<CompileMode>('FULL_CREATIVE');
  const [aestheticModules, setAestheticModules] = useState<string[]>([
    'small-artist-brain',
    'japanese-cinematic-composition',
  ]);
  const [includeFixedNai5Meta, setIncludeFixedNai5Meta] = useState(false);
  const [locks, setLocks] = useState<DesignLock[]>(INITIAL_DESIGN_LOCKS);

  const handleChangeDomain = (nextDomain: CreativeDomain) => {
    setDomain(nextDomain);
    const config = CREATIVE_DOMAINS[nextDomain];
    setTargetModel(config.defaultTarget);
    setTaskPack(config.defaultTaskPack);
    if (config.presets[0]) {
      setBrief(config.presets[0].brief);
    }
  };

  const fetchManifest = async (forceRefresh = false) => {
    setSyncingRepo(true);
    try {
      const url = `/api/repo/manifest?repo=${encodeURIComponent(DEFAULT_REPO)}${
        forceRefresh ? '&refresh=1' : ''
      }`;
      const res = await fetch(url);
      if (res.ok) {
        const data = (await res.json()) as RepoManifest;
        setManifest(data);
        if (forceRefresh) {
          showToast({ message: `已同步最新提交 ${data.shortSha}` });
        }
      }
    } catch {
      // Keep current manifest smoothly
    } finally {
      setSyncingRepo(false);
    }
  };

  useEffect(() => {
    fetchManifest(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleLock = (id: string) => {
    setLocks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item))
    );
  };

  const handleAddLock = (category: DesignLock['category'], label: string) => {
    setLocks((prev) => {
      if (prev.some((item) => item.label.toLowerCase() === label.toLowerCase())) {
        return prev.map((item) =>
          item.label.toLowerCase() === label.toLowerCase() ? { ...item, active: true } : item
        );
      }
      return [
        ...prev,
        {
          id: `lock-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          category,
          label,
          active: true,
        },
      ];
    });
  };

  const handleRemoveLock = (id: string) => {
    const targetIndex = locks.findIndex((item) => item.id === id);
    if (targetIndex === -1) return;
    const removed = locks[targetIndex];
    setLocks((prev) => prev.filter((item) => item.id !== id));
    showToast({
      message: `已移除设计锁「${removed.label}」`,
      undoLabel: '撤销',
      onUndo: () => {
        setLocks((prev) => {
          if (prev.some((item) => item.id === removed.id)) return prev;
          const next = [...prev];
          next.splice(Math.min(targetIndex, next.length), 0, removed);
          return next;
        });
      },
    });
  };

  const handlePinVerifiedTag = (canonicalTag: string) => {
    handleAddLock('tag', canonicalTag);
    showToast({ message: `已锁入规范标签「${canonicalTag}」` });
  };

  const currentTabLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? '双仓升级包 · v8.5';
  const activeLockCount = locks.filter((l) => l.active).length;

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--label-primary)] flex transition-colors duration-200">
      {/* Desktop macOS Utility Split-View Sidebar (Functional Layer: Liquid Glass / Vibrancy) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[252px] lg:shrink-0 apple-liquid-glass-sidebar sticky top-0 h-screen z-30">
        <div className="h-14 px-5 flex items-center">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('upgrade');
            }}
            className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--label-primary)] whitespace-nowrap shrink-0 apple-focus rounded-md"
          >
            SkillForge
          </a>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-0.5" aria-label="主工作台导航">
          <div className="px-2.5 pb-1.5 text-[11px] font-medium text-[var(--label-tertiary)]">
            工作区
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium rounded-[10px] transition-[background-color,color,transform] duration-150 ease-[var(--ease-apple-snappy)] active:scale-[0.985] whitespace-nowrap shrink-0 cursor-pointer apple-focus ${
                  active
                    ? 'bg-[var(--accent-tint)] text-[var(--accent)]'
                    : 'text-[var(--label-secondary)] hover:text-[var(--label-primary)] hover:bg-[var(--separator-hairline)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Appearance & Repo Metadata */}
        <div className="p-4 border-t border-[var(--separator-hairline)] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--label-secondary)]">外观</span>
            <SegmentedControl
              layoutId="theme-mode-switch"
              ariaLabel="切换浅色或深色外观"
              compact
              value={theme}
              onChange={setTheme}
              options={[
                { id: 'light', label: '浅色', icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
                { id: 'dark', label: '深色', icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
              ]}
            />
          </div>

          <div className="text-[11.5px] text-[var(--label-tertiary)] space-y-1 leading-snug">
            <div className="font-medium text-[var(--label-secondary)] truncate">
              {manifest.repo}
            </div>
            <div className="tabular-nums">
              Harness {manifest.version} · {manifest.modules.length} 模块
            </div>
            <div className="tabular-nums">
              提交 {manifest.shortSha} · 设计锁 {activeLockCount} 项
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Navigation (Liquid Glass Sheet) */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-[2px]"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] apple-liquid-glass-sheet h-full flex flex-col border-y-0 border-l-0 rounded-r-[20px]">
            <div className="h-14 px-5 flex items-center justify-between border-b border-[var(--separator-hairline)]">
              <span className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--label-primary)]">
                SkillForge
              </span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="关闭导航菜单"
                className="p-2 text-[var(--label-secondary)] hover:text-[var(--label-primary)] rounded-[8px] apple-focus"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1" aria-label="移动端主导航">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-[10px] transition-colors ${
                      active
                        ? 'bg-[var(--accent-tint)] text-[var(--accent)]'
                        : 'text-[var(--label-secondary)] hover:bg-[var(--separator-hairline)]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[var(--separator-hairline)] flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--label-secondary)]">外观</span>
              <SegmentedControl
                layoutId="mobile-theme-switch"
                ariaLabel="切换移动端浅色或深色外观"
                compact
                value={theme}
                onChange={setTheme}
                options={[
                  { id: 'light', label: '浅色', icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
                  { id: 'dark', label: '深色', icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
                ]}
              />
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Bar (Functional Layer: Liquid Glass, 56px height, <=15% mobile sticky cap) */}
        <header className="h-14 apple-liquid-glass-bar px-4 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="打开导航菜单"
              className="lg:hidden p-2 -ml-2 text-[var(--label-secondary)] hover:text-[var(--label-primary)] rounded-[8px] apple-focus"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 text-[13.5px] min-w-0 truncate">
              <span className="text-[var(--label-tertiary)] hidden sm:inline">
                personal-agent-skills
              </span>
              <span className="text-[var(--label-quaternary)] hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[var(--label-primary)] truncate">
                {currentTabLabel}
              </span>
              <span className="text-[var(--label-quaternary)] hidden md:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-[var(--label-tertiary)] hidden md:inline tabular-nums">
                {manifest.version} ({manifest.shortSha}) ·{' '}
                {manifest.sourceMode === 'live-github' ? 'GitHub 已同步' : '本地快照'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchManifest(true)}
            disabled={syncingRepo}
            className="apple-btn-secondary apple-focus inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${syncingRepo ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{syncingRepo ? '同步中...' : '同步仓库'}</span>
          </button>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-4 py-6 lg:px-10 lg:py-8 max-w-[1320px] w-full mx-auto">
          {activeTab === 'upgrade' && (
            <AestheticUpgradeView manifest={manifest} onShowToast={showToast} />
          )}

          {activeTab === 'studio' && (
            <PromptStudioView
              manifest={manifest}
              domain={domain}
              onChangeDomain={handleChangeDomain}
              brief={brief}
              setBrief={setBrief}
              targetModel={targetModel}
              setTargetModel={setTargetModel}
              taskPack={taskPack}
              setTaskPack={setTaskPack}
              mode={mode}
              setMode={setMode}
              aestheticModules={aestheticModules}
              setAestheticModules={setAestheticModules}
              includeFixedNai5Meta={includeFixedNai5Meta}
              setIncludeFixedNai5Meta={setIncludeFixedNai5Meta}
              locks={locks}
              onToggleLock={handleToggleLock}
              onAddLock={handleAddLock}
              onRemoveLock={handleRemoveLock}
              onJumpToLauncher={() => setActiveTab('launcher')}
            />
          )}

          {activeTab === 'launcher' && (
            <WebLauncherView
              manifest={manifest}
              brief={brief}
              targetModel={targetModel}
              taskPack={taskPack}
              mode={mode}
              aestheticModules={aestheticModules}
              locks={locks}
              includeFixedNai5Meta={includeFixedNai5Meta}
            />
          )}

          {activeTab === 'tag-gate' && (
            <TagGateView manifest={manifest} onPinVerifiedTag={handlePinVerifiedTag} />
          )}

          {activeTab === 'diagnostics' && <RepoDiagnosticsView manifest={manifest} />}
        </main>
      </div>

      {/* Global Forgiveness Undo Toast */}
      <UndoToast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
