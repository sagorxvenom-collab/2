import { ReactNode, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  projectId?: string;
  projectName?: string;
}

export function Layout({ children, projectId, projectName }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Desktop (auto-expand) */}
      <div className="hidden lg:block">
        <Sidebar 
          projectId={projectId} 
          isMobile={false}
          onClose={() => {}}
        />
      </div>

      {/* Sidebar - Mobile */}
      <div className={`lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-200`}>
        <Sidebar 
          projectId={projectId} 
          isMobile={true}
          onClose={() => setIsMobileMenuOpen(false)}
        />
      </div>

      {/* Main content - Adjusts based on sidebar width */}
      <div className="lg:pl-16 transition-all duration-300">
        <Header 
          projectName={projectName}
          onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

