import { useState } from 'react';
import { useRouter } from 'next/router';
import { Menu, User, LogOut, ChevronDown, Bell, Search } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  projectName?: string;
  onMenuClick?: () => void;
}

export function Header({ projectName, onMenuClick }: HeaderProps) {
  const router = useRouter();
  
  const handleLogout = () => {
    document.cookie = 'token=; Max-Age=0; path=/';
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[#2D2D5A] bg-[#0F0F23]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0F0F23]/80 px-6">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 hover:bg-accent rounded-md transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Project Name / Breadcrumb */}
      <div className="flex-1">
        {projectName && (
          <div className="flex items-center space-x-3">
            <h1 className="text-lg font-semibold text-foreground">{projectName}</h1>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              Active
            </Badge>
          </div>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-2">
        {/* Search (Optional) */}
        <button className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#1A1A2E] border border-[#2D2D5A] text-muted-foreground hover:border-primary/50 transition-colors">
          <Search className="h-4 w-4" />
          <span className="text-sm">Search...</span>
          <kbd className="text-xs bg-[#252547] px-1.5 py-0.5 rounded border border-[#2D2D5A]">
            ⌘K
          </kbd>
        </button>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-accent rounded-md transition-colors">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full border-2 border-[#0F0F23]" />
        </button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center space-x-2 px-2 py-1.5 hover:bg-accent rounded-md transition-colors focus:outline-none">
            <Avatar className="h-8 w-8 border-2 border-primary/20">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                U
              </AvatarFallback>
            </Avatar>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-2 border-b border-border">
              <p className="text-sm font-medium">User Account</p>
              <p className="text-xs text-muted-foreground">user@example.com</p>
            </div>
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <span>Profile Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout} 
              className="cursor-pointer text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

