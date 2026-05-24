import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DocumentContent } from './components/DocumentContent';
import { documentData } from './data';
import { Menu, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profile', 'roles', 'objectives', 'tech-stack', 'email', 'vision', 'principles', 'interaction', 'commitment'];
      
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if the section is comfortably in the viewport
          return rect.top >= 0 && rect.top <= 300;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#09090b] selection:bg-indigo-500/30">
      <Sidebar activeSection={activeSection} />
      
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 inset-x-0 h-14 bg-[#09090b]/80 backdrop-blur border-b border-zinc-800 z-50 flex items-center justify-between px-4">
        <div className="font-semibold text-zinc-100 tracking-tight">Alex & Son</div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 -mr-2 text-zinc-400 hover:text-zinc-100 focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-[#09090b]/95 backdrop-blur-sm pt-14 overflow-y-auto border-b border-zinc-800">
          <div className="p-4 space-y-2">
            {[
              { id: 'profile', label: 'Company Profile' },
              { id: 'roles', label: 'Expert Roles' },
              { id: 'objectives', label: 'Primary Objectives' },
              { id: 'tech-stack', label: 'Technology Stack' },
              { id: 'email', label: 'Email Standards' },
              { id: 'vision', label: 'Long-Term Vision' },
              { id: 'principles', label: 'Operational Principles' },
              { id: 'interaction', label: 'Interaction Guidelines' },
              { id: 'commitment', label: 'Professional Commitment' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  const element = document.getElementById(item.id);
                  if (element) {
                    // Slight offset for fixed header
                    window.scrollTo({ 
                      top: element.offsetTop - 80,
                      behavior: 'smooth' 
                    });
                  }
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'bg-indigo-500/10 text-indigo-400' 
                    : 'text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 w-full pt-14 md:pt-0">
        <DocumentContent data={documentData} />
      </div>
    </div>
  );
}
