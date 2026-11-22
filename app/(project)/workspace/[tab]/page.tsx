'use client'

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import CountUp from 'react-countup';
import { useGradient } from '@/app/context/GradientContext';
import {
    Layers,
    Sliders,
    Terminal,
    User,
    ChevronRight,
    Sparkles,
    Cpu,
    Github,
    Linkedin,
    ExternalLink,
    ShoppingBag,
    BookOpen,
    Palette,
    CheckCircle2,
    ArrowUpRight,
    Activity,
    Database,
    Server,
    Code2,
    Laptop,
    Globe,
    Compass
} from 'lucide-react';
import { TbBrandReact, TbBrandNextjs, TbBrandTypescript, TbBrandTailwind } from "react-icons/tb";
import UiLibrarySandbox from '@/app/components/portfolio/UiLibrarySandbox';
import ToolsDirectory from '@/app/components/portfolio/ToolsDirectory';
import EducationalCodeBlocks from '@/app/components/portfolio/EducationalCodeBlocks';
import Products from '@/app/(project)/products/page';
import { getPublicPortfolioData } from '@/app/(admin)/admin/dataActions';
import { skills as staticSkills, projectsCards as staticProjects } from '@/app/data/staticData';

type WorkspaceTab = 'portfolio' | 'ui-sandbox' | 'tools' | 'code-blocks' | 'products';

const tabToSlug: Record<WorkspaceTab, string> = {
    portfolio: 'portfoliohub',
    'ui-sandbox': 'ui-sandbox',
    tools: 'utilitieshub',
    'code-blocks': 'codeacademy',
    products: 'products'
};

const slugToTab: Record<string, WorkspaceTab> = {
    portfoliohub: 'portfolio',
    'ui-sandbox': 'ui-sandbox',
    utilitieshub: 'tools',
    codeacademy: 'code-blocks',
    products: 'products'
};

export default function WorkspacePage() {
    const params = useParams();
    const router = useRouter();
    const tabSlug = params?.tab as string;
    const context = useGradient();
    const gradientStyle = context ? context.gradientStyle : { backgroundImage: 'linear-gradient(to right, #10b981, #14b8a6)' };

    const activeTab = (tabSlug && slugToTab[tabSlug]) || 'portfolio';

    // If tab slug is unrecognized, redirect to default portfoliohub
    useEffect(() => {
        if (tabSlug && !slugToTab[tabSlug]) {
            router.replace('/workspace/portfoliohub');
        }
    }, [tabSlug, router]);

    const [portfolioStats, setPortfolioStats] = useState({
        projectsCount: staticProjects.length,
        skillsCount: staticSkills.length,
        certificationsCount: 4,
        experienceYears: 3
    });

    useEffect(() => {
        async function fetchStats() {
            try {
                const liveData = await getPublicPortfolioData();
                setPortfolioStats({
                    projectsCount: liveData.projectsCards?.length || staticProjects.length,
                    skillsCount: liveData.skills?.length || staticSkills.length,
                    certificationsCount: liveData.certificates?.length || 4,
                    experienceYears: 3
                });
            } catch (e) {
                console.error("Failed to load portfolio stats in workspace", e);
            }
        }
        fetchStats();
    }, []);

    const sidebarItems: { id: WorkspaceTab; label: string; badge: string; icon: React.ReactNode; description: string }[] = [
        {
            id: 'portfolio',
            label: 'Portfolio Hub',
            badge: 'OVERVIEW',
            icon: <Compass className="w-4 h-4" />,
            description: 'Ecosystem overview & live metrics'
        },
        {
            id: 'ui-sandbox',
            label: 'UI Sandbox',
            badge: '33 WIDGETS',
            icon: <Layers className="w-4 h-4" />,
            description: 'Custom React interactive component suite'
        },
        {
            id: 'tools',
            label: 'Utilities Hub',
            badge: '10+ APPS',
            icon: <Sliders className="w-4 h-4" />,
            description: 'Interactive client calculators & tools'
        },
        {
            id: 'code-blocks',
            label: 'Code Academy',
            badge: 'PLAYGROUND',
            icon: <Terminal className="w-4 h-4" />,
            description: 'Sorting visualizers & React hook labs'
        },
        {
            id: 'products',
            label: 'Products Showcase',
            badge: 'STORE',
            icon: <ShoppingBag className="w-4 h-4" />,
            description: 'Modern e-commerce UI & responsive store'
        },
    ];

    const currentModule = sidebarItems.find(item => item.id === activeTab) || sidebarItems[0];

    return (
        <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased relative overflow-hidden flex flex-col selection:bg-emerald-500/30 selection:text-emerald-200">
            {/* Ambient Background Grid Texture */}
            <div className="fixed inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            {/* Ambient Glow Orbs */}
            <div className="fixed -top-40 -left-40 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="fixed top-1/2 -right-40 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="fixed -bottom-40 left-1/3 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Top Workspace Sticky Navigation Bar */}
            <header className="sticky top-0 z-40 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 lg:px-8 py-3.5 transition-all">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    {/* Left: Branding & Beacon */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/workspace/portfoliohub"
                            className="flex items-center gap-2.5 group"
                        >
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow">
                                <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center text-emerald-400 font-mono font-bold text-xs">
                                    RM
                                </div>
                            </div>
                            <div className="hidden sm:block">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                                        Rahul Maurya
                                    </span>
                                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                        WORKSPACE
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 font-mono">
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                                    </span>
                                    <span>SYSTEM_ONLINE • v2.4</span>
                                </div>
                            </div>
                        </Link>

                        {/* Breadcrumb separator */}
                        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-zinc-600 pl-3 border-l border-white/10">
                            <span>/</span>
                            <span className="text-zinc-300 font-medium">{currentModule.label}</span>
                        </div>
                    </div>

                    {/* Right: Quick Links & Actions */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Switch to Tailwind Portfolio */}
                        <Link
                            href="/portfolio-tw"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold transition-all hover:scale-[1.02] shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="hidden xs:inline">Tailwind Portfolio</span>
                            <span className="xs:hidden">Portfolio</span>
                        </Link>

                        {/* Main Site Link */}
                        <Link
                            href="/"
                            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-white/10 text-xs font-mono transition-colors"
                        >
                            <span>Main Site</span>
                            <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                        </Link>

                        {/* Social Links */}
                        <div className="flex items-center gap-1.5 pl-2 border-l border-white/10">
                            <a
                                href="https://github.com/mrahulrahi/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/10 transition-colors"
                                title="GitHub Profile"
                            >
                                <Github className="w-3.5 h-3.5" />
                            </a>
                            <a
                                href="https://linkedin.com/in/mrahulrahi/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-white/10 transition-colors"
                                title="LinkedIn Profile"
                            >
                                <Linkedin className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Dashboard Container */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-1 flex flex-col lg:flex-row gap-6 lg:gap-8 relative z-10">

                {/* Left Side: Modern IDE Navigation Sidebar */}
                <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-4 sm:gap-6">
                    {/* Developer Terminal Card */}
                    <div className="bg-zinc-900/60 border border-white/10 p-5 rounded-2xl sm:rounded-3xl backdrop-blur-xl relative overflow-hidden group shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent pointer-events-none" />

                        {/* macOS Window Indicator Dots */}
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                            </div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                                DEV_SESSION
                            </span>
                        </div>

                        {/* Dev Identity */}
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-500 to-cyan-400 p-0.5 shadow-md">
                                    <div className="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center font-bold text-sm text-emerald-400 font-mono">
                                        RM
                                    </div>
                                </div>
                                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-zinc-900 rounded-full" />
                            </div>
                            <div className="truncate flex-1">
                                <div className="flex items-center gap-1.5">
                                    <h2 className="text-sm font-bold text-white tracking-tight truncate">Rahul Maurya</h2>
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                </div>
                                <p className="text-[11px] text-zinc-400 font-mono truncate">Full-Stack Engineer</p>
                            </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                            <span className="flex items-center gap-1 text-emerald-400">
                                <Cpu className="w-3 h-3" />
                                Next.js 16 + React 19
                            </span>
                            <span className="text-zinc-500">Tailwind v4</span>
                        </div>
                    </div>

                    {/* Navigation Items (Responsive: Horizontal scroll on mobile, vertical stack on lg) */}
                    <nav className="bg-zinc-900/60 border border-white/10 rounded-2xl sm:rounded-3xl p-2 sm:p-2.5 backdrop-blur-xl flex flex-row lg:flex-col overflow-x-auto gap-2 lg:gap-1.5 shadow-xl scrollbar-none">
                        {sidebarItems.map(item => {
                            const isActive = activeTab === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        router.push('/workspace/' + tabToSlug[item.id]);
                                    }}
                                    className={`shrink-0 lg:w-full text-left p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border transition-all duration-200 flex items-center gap-3 group cursor-pointer ${
                                        isActive
                                            ? 'bg-gradient-to-r from-emerald-500/15 to-teal-500/10 border-emerald-500/30 text-white shadow-[0_0_20px_-3px_rgba(16,185,129,0.2)]'
                                            : 'bg-zinc-900/30 border-transparent hover:bg-zinc-800/50 hover:border-white/10 text-zinc-400 hover:text-zinc-100'
                                    }`}
                                >
                                    <div
                                        className={`p-2 rounded-xl transition-all duration-200 shrink-0 ${
                                            isActive
                                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                                                : 'bg-zinc-950/70 border border-white/5 text-zinc-500 group-hover:text-zinc-300 group-hover:border-white/10'
                                        }`}
                                    >
                                        {item.icon}
                                    </div>
                                    <div className="truncate flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-1">
                                            <h3 className="text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap lg:whitespace-normal">
                                                {item.label}
                                            </h3>
                                            <span
                                                className={`hidden lg:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                                    isActive
                                                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                                        : 'bg-zinc-800/80 text-zinc-500'
                                                }`}
                                            >
                                                {item.badge}
                                            </span>
                                        </div>
                                        <p className="hidden lg:block text-[11px] text-zinc-500 truncate mt-0.5">
                                            {item.description}
                                        </p>
                                    </div>
                                    <ChevronRight
                                        className={`hidden lg:block w-4 h-4 transition-transform shrink-0 ${
                                            isActive
                                                ? 'translate-x-0.5 text-emerald-400'
                                                : 'text-zinc-700 group-hover:text-zinc-400'
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </nav>

                    {/* Secondary Navigation Links */}
                    <div className="hidden lg:flex flex-col gap-2 bg-zinc-900/40 border border-white/5 rounded-2xl p-3 backdrop-blur-md">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 px-2 pb-1">
                            Additional Portals
                        </span>
                        <Link
                            href="/blog"
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors group"
                        >
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                                <span>Technical Articles</span>
                            </div>
                            <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:text-zinc-400" />
                        </Link>
                        <Link
                            href="/style-guide"
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-white hover:bg-zinc-800/50 transition-colors group"
                        >
                            <div className="flex items-center gap-2">
                                <Palette className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                                <span>Design Style Guide</span>
                            </div>
                            <ArrowUpRight className="w-3 h-3 text-zinc-600 group-hover:text-zinc-400" />
                        </Link>
                        <Link
                            href="/portfolio-tw"
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 border border-emerald-500/20 transition-all group mt-1"
                        >
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="font-semibold">Switch to Tailwind Portfolio</span>
                            </div>
                            <ArrowUpRight className="w-3 h-3 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </Link>
                    </div>
                </aside>

                {/* Right Side: Tab Viewport Shell */}
                <main className="flex-1 bg-zinc-900/40 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 min-h-[500px] backdrop-blur-xl flex flex-col justify-between overflow-hidden relative shadow-2xl">
                    {/* Viewport Top Window Controls & Status Bar */}
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 text-xs font-mono text-zinc-400">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 mr-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                            </div>
                            <span className="text-zinc-500">MODULE //</span>
                            <span className="text-white font-semibold uppercase">{currentModule.label}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                LIVE INSTANCE
                            </span>
                        </div>
                    </div>

                    <div className="relative z-10 w-full flex-1">
                        {/* PORTFOLIO OVERVIEW TAB */}
                        {activeTab === 'portfolio' && (
                            <div className="space-y-8 w-full animate-fadeIn">
                                {/* Profile Banner Card */}
                                <div className="bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-zinc-950/90 border border-white/10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
                                    <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                                    <div className="space-y-3.5 relative z-10">
                                        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono">
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span>Full-Stack Web Developer & Creative Engineer</span>
                                        </div>

                                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-100 to-emerald-400 bg-clip-text text-transparent">
                                            Rahul Maurya
                                        </h1>

                                        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
                                            Architecting resilient full-stack applications, interactive component sandboxes, and modern performance-driven digital platforms with Next.js, React 19, and Tailwind CSS.
                                        </p>

                                        {/* Quick Links */}
                                        <div className="flex flex-wrap items-center gap-2.5 pt-2">
                                            <Link
                                                href="/portfolio-tw"
                                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-semibold text-xs transition-all shadow-lg shadow-emerald-500/25"
                                            >
                                                <Sparkles className="w-3.5 h-3.5" />
                                                <span>View Tailwind Portfolio</span>
                                            </Link>
                                            <a
                                                href="https://github.com/mrahulrahi/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-zinc-950 border border-white/10 hover:border-white/20 rounded-xl text-zinc-400 hover:text-white transition-colors"
                                                title="GitHub"
                                            >
                                                <Github className="w-4 h-4" />
                                            </a>
                                            <a
                                                href="https://linkedin.com/in/mrahulrahi/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 bg-zinc-950 border border-white/10 hover:border-white/20 rounded-xl text-zinc-400 hover:text-white transition-colors"
                                                title="LinkedIn"
                                            >
                                                <Linkedin className="w-4 h-4" />
                                            </a>
                                            <Link
                                                href="/"
                                                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 pl-2 font-mono transition-colors"
                                            >
                                                <span>Launch Main Site</span>
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Embedded Quick-Stats Grid with CountUp */}
                                    <div className="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0 relative z-10">
                                        <div className="bg-zinc-950/80 p-4 rounded-2xl border border-white/10 text-center min-w-32 hover:border-emerald-500/30 transition-colors shadow-inner">
                                            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                                                <CountUp end={portfolioStats.projectsCount} duration={2} enableScrollSpy />+
                                            </div>
                                            <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1 tracking-wider">
                                                Projects
                                            </div>
                                        </div>

                                        <div className="bg-zinc-950/80 p-4 rounded-2xl border border-white/10 text-center min-w-32 hover:border-emerald-500/30 transition-colors shadow-inner">
                                            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                                                <CountUp end={portfolioStats.skillsCount} duration={2} enableScrollSpy />
                                            </div>
                                            <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1 tracking-wider">
                                                Tech Skills
                                            </div>
                                        </div>

                                        <div className="bg-zinc-950/80 p-4 rounded-2xl border border-white/10 text-center min-w-32 hover:border-emerald-500/30 transition-colors shadow-inner">
                                            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                                                <CountUp end={portfolioStats.certificationsCount} duration={2} enableScrollSpy />
                                            </div>
                                            <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1 tracking-wider">
                                                Certificates
                                            </div>
                                        </div>

                                        <div className="bg-zinc-950/80 p-4 rounded-2xl border border-white/10 text-center min-w-32 hover:border-emerald-500/30 transition-colors shadow-inner">
                                            <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                                                <CountUp end={portfolioStats.experienceYears} duration={2} enableScrollSpy />+ Yrs
                                            </div>
                                            <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1 tracking-wider">
                                                Experience
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Core Skills Quick-Grid */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                                        <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                                            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                                            <span>Core Technology Matrix</span>
                                        </h2>
                                        <span className="text-[10px] font-mono text-zinc-500">PRODUCTION STACK</span>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-[#61DAFB] border border-white/5 group-hover:scale-110 transition-transform">
                                                <TbBrandReact className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">React.js</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">Frontend</span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-white border border-white/5 group-hover:scale-110 transition-transform">
                                                <TbBrandNextjs className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">Next.js 16</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">App Router</span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-[#3178C6] border border-white/5 group-hover:scale-110 transition-transform">
                                                <TbBrandTypescript className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">TypeScript</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">Type Safety</span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-[#38BDF8] border border-white/5 group-hover:scale-110 transition-transform">
                                                <TbBrandTailwind className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">Tailwind v4</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">Styling</span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-emerald-400 border border-white/5 group-hover:scale-110 transition-transform">
                                                <Server className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">Node.js</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">Server Runtime</span>
                                            </div>
                                        </div>

                                        <div className="p-3.5 bg-zinc-900/50 border border-white/10 rounded-2xl flex items-center gap-3 hover:border-emerald-500/30 hover:bg-zinc-800/40 transition-all group">
                                            <div className="p-2 bg-zinc-950 rounded-xl text-cyan-400 border border-white/5 group-hover:scale-110 transition-transform">
                                                <Database className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <span className="text-xs font-semibold text-white block">PostgreSQL</span>
                                                <span className="text-[10px] text-zinc-500 font-mono">Database</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Navigation Modules */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                                        <h2 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                                            <Layers className="w-3.5 h-3.5 text-emerald-400" />
                                            <span>Explore Hub Modules</span>
                                        </h2>
                                        <span className="text-[10px] font-mono text-zinc-500">INTERACTIVE SUITE</span>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {/* UI Sandbox Card */}
                                        <button
                                            onClick={() => router.push('/workspace/ui-sandbox')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                                                    <Layers className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    33 Widgets
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                                                <span>Launch UI Sandbox</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                Interact with our 33 visual React widgets, custom dialogs, and modular interface elements with instant code copy.
                                            </p>
                                        </button>

                                        {/* Utilities Hub Card */}
                                        <button
                                            onClick={() => router.push('/workspace/utilitieshub')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 group-hover:scale-110 transition-transform">
                                                    <Sliders className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    10+ Utilities
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors flex items-center gap-1.5">
                                                <span>Launch Utilities Hub</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-teal-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                Explore real-world client-side tools, financial estimators, salary calculators, and daily utility applications.
                                            </p>
                                        </button>

                                        {/* Code Academy Card */}
                                        <button
                                            onClick={() => router.push('/workspace/codeacademy')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                                                    <Terminal className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    Visualizers
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                                                <span>Launch Code Academy</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                Examine interactive algorithm sorting visualizers, React hook laboratories, and interactive code playgrounds.
                                            </p>
                                        </button>

                                        {/* Products Showcase */}
                                        <button
                                            onClick={() => router.push('/workspace/products')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                                                    <ShoppingBag className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    E-Commerce
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                                                <span>Products Showcase</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                Modern responsive full-stack store interfaces, product grids, modal filters, and cart interaction states.
                                            </p>
                                        </button>

                                        {/* Technical Blog */}
                                        <button
                                            onClick={() => router.push('/blog')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 group-hover:scale-110 transition-transform">
                                                    <BookOpen className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    Articles
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors flex items-center gap-1.5">
                                                <span>Technical Blog</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-teal-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                Browse developer articles, architecture tutorials, modern web development insights, and technical writeups.
                                            </p>
                                        </button>

                                        {/* Design Style Guide */}
                                        <button
                                            onClick={() => router.push('/style-guide')}
                                            className="bg-zinc-900/50 border border-white/10 hover:border-emerald-500/40 p-5 rounded-2xl text-left transition-all hover:-translate-y-1 cursor-pointer group relative overflow-hidden backdrop-blur-xl shadow-lg hover:shadow-emerald-500/10"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors pointer-events-none" />
                                            <div className="flex items-center justify-between mb-3">
                                                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                                                    <Palette className="w-5 h-5" />
                                                </div>
                                                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-white/5">
                                                    Tokens
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                                                <span>Design Style Guide</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                                            </h3>
                                            <p className="text-xs text-zinc-400 leading-relaxed mt-1.5">
                                                View our design system, custom Tailwind tokens, typography scales, glassmorphism specs, and UI atoms.
                                            </p>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* UI SANDBOX VIEWPORT */}
                        {activeTab === 'ui-sandbox' && (
                            <div className="w-full">
                                <UiLibrarySandbox isEmbedded={true} />
                            </div>
                        )}

                        {/* TOOLS VIEWPORT */}
                        {activeTab === 'tools' && (
                            <div className="w-full">
                                <ToolsDirectory isEmbedded={true} />
                            </div>
                        )}

                        {/* CODE BLOCKS VIEWPORT */}
                        {activeTab === 'code-blocks' && (
                            <div className="w-full">
                                <EducationalCodeBlocks />
                            </div>
                        )}

                        {/* PRODUCTS PAGE */}
                        {activeTab === 'products' && (
                            <div className="w-full">
                                <Products />
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
