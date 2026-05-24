import React from 'react';
import { 
  FileText, ShieldAlert, Cpu, Network, CheckCircle, 
  Users, Mail, Target, Zap, Handshake 
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
}

const sections = [
  { id: 'profile', label: 'Company Profile', icon: <FileText className="w-4 h-4" /> },
  { id: 'roles', label: '14 Expert Roles', icon: <Users className="w-4 h-4" /> },
  { id: 'objectives', label: 'Primary Objectives', icon: <Target className="w-4 h-4" /> },
  { id: 'tech-stack', label: 'Technology Stack', icon: <Cpu className="w-4 h-4" /> },
  { id: 'email', label: 'Email Standards', icon: <Mail className="w-4 h-4" /> },
  { id: 'vision', label: 'Long-Term Vision', icon: <Zap className="w-4 h-4" /> },
  { id: 'principles', label: 'Operational Principles', icon: <ShieldAlert className="w-4 h-4" /> },
  { id: 'interaction', label: 'Interaction Guidelines', icon: <Network className="w-4 h-4" /> },
  { id: 'commitment', label: 'Professional Commitment', icon: <Handshake className="w-4 h-4" /> },
];

export function Sidebar({ activeSection }: SidebarProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="w-64 shrink-0 hidden md:block border-r border-zinc-800/50 bg-[#09090b]/95 backdrop-blur supports-[backdrop-filter]:bg-[#09090b]/80 h-screen sticky top-0 py-8 px-4 flex flex-col">
      <div className="mb-8 px-2 flex items-center space-x-3">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-zinc-100 font-bold tracking-tight text-sm uppercase">Alex & Son</h2>
          <p className="text-zinc-500 text-xs font-mono">System Prompt V2.0</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-1 pr-2">
        {sections.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400 font-medium' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
              }`}
            >
              <span className={isActive ? 'text-indigo-400' : 'text-zinc-500'}>
                {sec.icon}
              </span>
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      <div className="pt-4 mt-4 border-t border-zinc-800/50 px-2">
        <div className="flex items-center space-x-2 text-xs text-zinc-500 font-mono">
          <div className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse"></div>
          <span>System Active</span>
        </div>
      </div>
    </nav>
  );
}
