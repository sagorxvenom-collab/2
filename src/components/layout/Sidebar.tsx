import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState } from 'react';
import { 
  Database, 
  Code2, 
  Shield, 
  Users, 
  Key, 
  FileText, 
  FolderOpen, 
  Settings,
  Table2,
  X,
  Home,
  Layers,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  projectId?: string;
  isMobile?: boolean;
  onClose?: () => void;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

interface NavItem {
  name: string;
  href: string;
  icon: any;
  badge?: string;
}

export function Sidebar({ projectId, isMobile, onClose }: SidebarProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  
  const navigationSections: NavSection[] = projectId ? [
    {
      title: 'Database',
      items: [
        { name: 'Tables', href: `/projects/${projectId}/database/tables`, icon: Table2 },
        { name: 'SQL Editor', href: `/projects/${projectId}/database/sql`, icon: Code2 },
      ],
    },
    {
      title: 'Security',
      items: [
        { name: 'RLS Policies', href: `/projects/${projectId}/policies`, icon: Shield },
        { name: 'Authentication', href: `/projects/${projectId}/auth`, icon: Users },
      ],
    },
    {
      title: 'API',
      items: [
        { name: 'API Keys', href: `/projects/${projectId}/api/keys`, icon: Key },
        { name: 'Documentation', href: `/projects/${projectId}/api/docs`, icon: FileText },
      ],
    },
    {
      title: 'Storage & Settings',
      items: [
        { name: 'Storage', href: `/projects/${projectId}/storage`, icon: FolderOpen },
        { name: 'Settings', href: `/projects/${projectId}/settings`, icon: Settings },
      ],
    },
  ] : [];

  const isActive = (href: string) => router.pathname === href;

  return (
    <aside 
      onMouseEnter={() => !isMobile && setIsExpanded(true)}
      onMouseLeave={() => !isMobile && setIsExpanded(false)}
      className={cn(
        "group flex flex-col h-full bg-[#0F0F23] border-r border-[#2D2D5A] fixed left-0 top-0 z-40 transition-all duration-300 ease-in-out",
        isExpanded ? "w-64" : "w-16",
        isMobile && "w-64 shadow-2xl"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-5 border-b border-[#2D2D5A] min-h-[73px]">
        <Link 
          href="/projects" 
          className="flex items-center space-x-2 hover-group transition-all overflow-hidden"
        >
          <div className="flex-shrink-0 p-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
            <Database className="h-5 w-5 text-primary" />
          </div>
          <span className={cn(
            "font-bold text-base tracking-tight whitespace-nowrap transition-all duration-300",
            isExpanded || isMobile ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 w-0"
          )}>
            Supabase
          </span>
        </Link>
        {isMobile && onClose && (
          <button 
            onClick={onClose} 
            className="lg:hidden p-1.5 hover:bg-accent rounded-md transition-colors flex-shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Quick Actions */}
      {projectId && (
        <div className="px-3 py-3 border-b border-[#2D2D5A]/50">
          <Link
            href="/projects"
            className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all nav-group overflow-hidden"
          >
            <Layers className="h-4 w-4 flex-shrink-0 nav-group-hover:scale-110 transition-transform" />
            <span className={cn(
              "whitespace-nowrap transition-all duration-300",
              isExpanded || isMobile ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 w-0"
            )}>
              All Projects
            </span>
          </Link>
        </div>
      )}

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-6 custom-scrollbar">
        {navigationSections.map((section, sectionIdx) => (
          <div key={section.title} className="space-y-1">
            {/* Section Header */}
            {(isExpanded || isMobile) && (
              <div className="px-3 mb-2">
                <h3 className={cn(
                  "text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider transition-all duration-300",
                  isExpanded || isMobile ? "opacity-100" : "opacity-0"
                )}>
                  {section.title}
                </h3>
              </div>
            )}
            
            {/* Section Items */}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "nav-item-group relative flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 overflow-hidden",
                      active 
                        ? "bg-primary/10 text-primary shadow-sm" 
                        : "text-muted-foreground hover:bg-[#1A1A2E] hover:text-foreground"
                    )}
                    onClick={isMobile ? onClose : undefined}
                    title={!(isExpanded || isMobile) ? item.name : undefined}
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <Icon 
                        className={cn(
                          "h-4 w-4 flex-shrink-0 transition-all",
                          active 
                            ? "text-primary" 
                            : "text-muted-foreground nav-item-group-hover:text-foreground nav-item-group-hover:scale-110"
                        )} 
                      />
                      <span className={cn(
                        "whitespace-nowrap transition-all duration-300",
                        isExpanded || isMobile ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 w-0"
                      )}>
                        {item.name}
                      </span>
                    </div>
                    {item.badge && (isExpanded || isMobile) && (
                      <span className="text-xs px-1.5 py-0.5 rounded-md bg-primary/20 text-primary font-semibold flex-shrink-0">
                        {item.badge}
                      </span>
                    )}
                    
                    {/* Tooltip on hover when collapsed */}
                    {!isExpanded && !isMobile && (
                      <div className="absolute left-full ml-2 px-3 py-2 bg-[#1A1A2E] border border-[#2D2D5A] rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
                        {item.name}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      {(isExpanded || isMobile) && (
        <div className="border-t border-[#2D2D5A] p-3 transition-all duration-300">
          <div className="px-3 py-2 rounded-lg bg-[#1A1A2E] border border-[#2D2D5A]">
            <p className="text-xs text-muted-foreground mb-1">Need help?</p>
            <a 
              href="#" 
              className="text-xs text-primary hover:underline font-medium"
            >
              View Documentation →
            </a>
          </div>
        </div>
      )}
      
      {/* Expand Indicator */}
      {!isMobile && (
        <div className="absolute -right-3 top-1/2 -translate-y-1/2">
          <div className={cn(
            "w-6 h-6 rounded-full bg-[#1A1A2E] border border-[#2D2D5A] flex items-center justify-center transition-all duration-300",
            isExpanded ? "rotate-180" : "rotate-0"
          )}>
            <ChevronRight className="h-3 w-3 text-muted-foreground" />
          </div>
        </div>
      )}
    </aside>
  );
}

