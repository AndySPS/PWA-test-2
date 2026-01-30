
import React, { ReactNode } from 'react';
import { Icon, IconName } from '../Icons';
import { useM3Theme } from '../../theme/ThemeConfig';

interface MainLayoutProps {
  children: ReactNode;
  title: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, title }) => {
  const theme = useM3Theme();

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: theme.colors.surface.base }}>
      {/* TopAppBar - 64dp height */}
      <header 
        className="flex items-center px-4 shrink-0" 
        style={{ 
          height: '64px', 
          backgroundColor: theme.colors.surface.base,
          color: theme.colors.surface.on
        }}
      >
        <button className="flex items-center justify-center w-12 h-12 -ml-2 rounded-full active:bg-black/10">
          <Icon name={IconName.Menu} />
        </button>
        <h1 className="ml-4 flex-1 truncate text-xl font-medium tracking-wide">
          {title}
        </h1>
        <button className="flex items-center justify-center w-12 h-12 rounded-full active:bg-black/10">
          <Icon name={IconName.Search} />
        </button>
        <button className="flex items-center justify-center w-12 h-12 rounded-full active:bg-black/10">
          <Icon name={IconName.MoreVertical} />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 pb-20">
        <div className="max-w-xl mx-auto py-4">
          {children}
        </div>
      </main>

      {/* NavigationBar (Bottom Nav) - 80dp height */}
      <nav 
        className="flex shrink-0 border-t" 
        style={{ 
          height: '80px', 
          backgroundColor: theme.colors.surface.variant,
          borderColor: 'rgba(0,0,0,0.05)'
        }}
      >
        <div className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-black/5">
          <div className="bg-primary-container px-5 py-1 rounded-full flex items-center justify-center" style={{ backgroundColor: theme.colors.primary.container }}>
            <Icon name={IconName.Home} size={24} color={theme.colors.primary.onContainer} />
          </div>
          <span className="text-xs font-medium" style={{ color: theme.colors.primary.onContainer }}>Home</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-black/5">
          <Icon name={IconName.User} size={24} color={theme.colors.surface.onVariant} />
          <span className="text-xs font-medium" style={{ color: theme.colors.surface.onVariant }}>Profile</span>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-1 active:bg-black/5">
          <Icon name={IconName.Settings} size={24} color={theme.colors.surface.onVariant} />
          <span className="text-xs font-medium" style={{ color: theme.colors.surface.onVariant }}>Settings</span>
        </div>
      </nav>
    </div>
  );
};
