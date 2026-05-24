import React from 'react';
import { DocumentData } from '../types';
import { 
  Building2, Users, Target, Cpu, Mail, 
  Map, ShieldCheck, MessageSquare, Handshake,
  CheckCircle2, Server, Cloud, Lock, Headphones,
  Network, Briefcase, Database, Bot, LifeBuoy,
  ShoppingCart, Phone
} from 'lucide-react';

interface ContentProps {
  data: DocumentData;
}

const IconMap: Record<string, React.ElementType> = {
  Briefcase, Server, Cloud, Lock, Headphones,
  Network, Cpu, Target, Database, Bot, LifeBuoy,
  ShoppingCart, Users, Phone
};

export function DocumentContent({ data }: ContentProps) {
  return (
    <main className="flex-1 min-w-0 py-10 px-4 sm:px-8 lg:px-12 max-w-5xl mx-auto space-y-24">
      {/* Header */}
      <header className="space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-mono font-medium border border-indigo-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span>CONFIGURATION LOADED</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-zinc-50 tracking-tight leading-tight">
          {data.companyName} <br />
          <span className="text-zinc-500">{data.title}</span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
          Comprehensive AI assistant configuration artifact establishing core operational parameters, standard roles, and long-term business alignment.
        </p>
      </header>

      {/* Profile */}
      <section id="profile" className="scroll-mt-24 space-y-6">
        <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
          <Building2 className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-semibold tracking-tight">Company Profile</h2>
        </div>
        <div className="p-6 sm:p-8 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl">
          <p className="text-zinc-300 leading-relaxed text-lg">
            {data.companyProfile}
          </p>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="scroll-mt-24 space-y-6">
        <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
          <Users className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-semibold tracking-tight">14 Expert Roles</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.roles.map((role) => {
            const Icon = IconMap[role.iconName] || Users;
            return (
              <div key={role.id} className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/30 hover:bg-zinc-800/50 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-zinc-100 font-medium mb-1">{role.title}</h3>
                <p className="text-sm text-zinc-500">{role.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Objectives */}
      <section id="objectives" className="scroll-mt-24 space-y-6">
        <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
          <Target className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-semibold tracking-tight">Primary Objectives</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.objectives.map((obj) => (
            <div key={obj.id} className="flex items-start space-x-3 p-4 rounded-xl bg-zinc-900/20 border border-zinc-800/50">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
              <p className="text-zinc-300 text-sm leading-relaxed">{obj.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech-stack" className="scroll-mt-24 space-y-6">
        <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
          <Cpu className="w-6 h-6 text-indigo-400" />
          <h2 className="text-2xl font-semibold tracking-tight">Technology Stack</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.techStack.map((stack, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-wider">{stack.category}</h3>
              <div className="flex flex-wrap gap-2">
                {stack.technologies.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-sm text-zinc-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Email Standards & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
        <section id="email" className="scroll-mt-24 space-y-6">
          <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
            <Mail className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-semibold tracking-tight">Email Standards</h2>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-mono text-zinc-500 mb-2">TONE</p>
              <p className="text-zinc-300">{data.emailStandards.tone}</p>
            </div>
            <div>
              <p className="text-sm font-mono text-zinc-500 mb-2">STRUCTURE</p>
              <ul className="space-y-2">
                {data.emailStandards.structure.map((item, i) => (
                  <li key={i} className="flex items-center space-x-2 text-zinc-300 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
              <p className="text-sm font-mono text-indigo-400 mb-1">SLA COMMITMENT</p>
              <p className="text-sm text-zinc-400">{data.emailStandards.slas}</p>
            </div>
          </div>
        </section>

        <section id="vision" className="scroll-mt-24 space-y-6">
          <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
            <Map className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-semibold tracking-tight">Long-Term Vision</h2>
          </div>
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/20 h-full flex items-center">
            <p className="text-zinc-200 text-lg leading-relaxed italic">
              "{data.longTermVision}"
            </p>
          </div>
        </section>
      </div>

      {/* Principles & Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8">
        <section id="principles" className="scroll-mt-24 space-y-6">
          <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-semibold tracking-tight">Operational Principles</h2>
          </div>
          <div className="space-y-4">
            {data.operationalPrinciples.map((principle, i) => (
              <div key={i} className="space-y-1 border-l-2 border-zinc-800 pl-4 py-1">
                <h3 className="text-zinc-200 font-medium">{principle.title}</h3>
                <p className="text-zinc-500 text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="interaction" className="scroll-mt-24 space-y-6">
          <div className="flex items-center space-x-3 text-zinc-100 border-b border-zinc-800 pb-4">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-semibold tracking-tight">Interaction Guidelines</h2>
          </div>
          <div className="space-y-4">
            {data.interactionGuidelines.map((guide, i) => (
              <div key={i} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/50">
                <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-zinc-800 text-zinc-300 mb-2">
                  {guide.type}
                </span>
                <p className="text-zinc-400 text-sm">{guide.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Commitment */}
      <section id="commitment" className="scroll-mt-24 pb-20">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-900 border border-zinc-800 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-50"></div>
          <Handshake className="w-12 h-12 text-indigo-400 mx-auto mb-6 relative z-10" />
          <h2 className="text-2xl font-bold text-zinc-100 mb-4 relative z-10">Professional Commitment</h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed relative z-10">
            {data.professionalCommitment}
          </p>
        </div>
      </section>
    </main>
  );
}
