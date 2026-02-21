import React from 'react';
import { LayoutDashboard, BookOpen, Dna, Settings, Bot } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../ui';

const NavItem = ({ icon: Icon, label, to, active }) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
            active
                ? "bg-emerald-500/10 text-emerald-400 font-medium"
                : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
        )}
    >
        <Icon size={20} />
        <span>{label}</span>
    </Link>
);

export const Sidebar = () => {
    const location = useLocation();

    return (
        <div className="w-64 h-screen fixed left-0 top-0 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <Dna className="text-emerald-500" size={24} />
                </div>
                <div>
                    <h1 className="font-bold text-lg tracking-tight text-white">BioLearn AI</h1>
                    <p className="text-xs text-slate-400">Adaptive Learning</p>
                </div>
            </div>

            <nav className="space-y-2 flex-1">
                <NavItem icon={LayoutDashboard} label="Dashboard" to="/" active={location.pathname === '/'} />
                <NavItem icon={BookOpen} label="Modules" to="/modules" active={location.pathname.startsWith('/modules')} />
                <NavItem icon={Bot} label="Socratic Tutor" to="/tutor" />
                <NavItem icon={Settings} label="Settings" to="/settings" />
            </nav>

            <div className="mt-auto p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 mb-2">Student ID: ST-99281</p>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-emerald-500" />
                </div>
                <p className="text-xs text-right mt-1 text-emerald-400">Lvl 4.2</p>
            </div>
        </div>
    );
};
