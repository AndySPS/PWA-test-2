
import React from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { useM3Theme } from './theme/ThemeConfig';
import { Icon, IconName } from './components/Icons';

const App: React.FC = () => {
  const theme = useM3Theme();

  return (
    <MainLayout title="M3 Showcase">
      <section className="space-y-8">
        
        {/* Typography Section */}
        <div>
          <h2 className={`${theme.typography.label} mb-4 uppercase text-outline`} style={{ color: theme.colors.outline }}>
            Typography
          </h2>
          <div className="space-y-2">
            <h1 className={theme.typography.headline}>Headline Small</h1>
            <h2 className={theme.typography.title}>Title Medium</h2>
            <p className={theme.typography.body}>Body Large - High readability text for primary content.</p>
            <span className={theme.typography.label}>Label Small</span>
          </div>
        </div>

        {/* Buttons Section - 48dp targets */}
        <div>
          <h2 className={`${theme.typography.label} mb-4 uppercase text-outline`} style={{ color: theme.colors.outline }}>
            Buttons (48dp Touch Targets)
          </h2>
          <div className="flex flex-wrap gap-4">
            {/* Filled Button */}
            <button 
              className="h-12 px-6 rounded-full font-medium transition-transform active:scale-95 flex items-center gap-2"
              style={{ backgroundColor: theme.colors.primary.base, color: theme.colors.primary.on }}
            >
              <Icon name={IconName.Check} size={18} />
              Filled
            </button>
            
            {/* Tonal Button */}
            <button 
              className="h-12 px-6 rounded-full font-medium transition-transform active:scale-95 flex items-center gap-2"
              style={{ backgroundColor: theme.colors.secondary.container, color: theme.colors.secondary.onContainer }}
            >
              Tonal
            </button>

            {/* Outlined Button */}
            <button 
              className="h-12 px-6 rounded-full font-medium border transition-transform active:scale-95"
              style={{ borderColor: theme.colors.outline, color: theme.colors.primary.base }}
            >
              Outlined
            </button>
          </div>
        </div>

        {/* Cards Section */}
        <div>
          <h2 className={`${theme.typography.label} mb-4 uppercase text-outline`} style={{ color: theme.colors.outline }}>
            Cards (Surface Levels)
          </h2>
          <div className="space-y-4">
            {/* Elevated Card */}
            <div 
              className="p-4 rounded-xl shadow-md border border-black/5"
              style={{ backgroundColor: theme.colors.surface.base }}
            >
              <h3 className={theme.typography.title}>Elevated Card</h3>
              <p className={`${theme.typography.body} text-sm mt-1`} style={{ color: theme.colors.surface.onVariant }}>
                Cards provide a entry point to more detailed information.
              </p>
              <div className="flex justify-end mt-4 gap-2">
                <button className="px-4 h-10 rounded-full text-sm font-medium" style={{ color: theme.colors.primary.base }}>Action</button>
              </div>
            </div>

            {/* Outlined Card */}
            <div 
              className="p-4 rounded-xl border"
              style={{ borderColor: theme.colors.outline, backgroundColor: theme.colors.surface.base }}
            >
              <h3 className={theme.typography.title}>Outlined Card</h3>
              <p className={`${theme.typography.body} text-sm mt-1`} style={{ color: theme.colors.surface.onVariant }}>
                Minimal visual noise for simple grouping.
              </p>
            </div>
          </div>
        </div>

        {/* Chips Section */}
        <div>
          <h2 className={`${theme.typography.label} mb-4 uppercase text-outline`} style={{ color: theme.colors.outline }}>
            Chips
          </h2>
          <div className="flex flex-wrap gap-2">
            {[ 'Android', 'Material 3', 'TypeScript', 'React' ].map(label => (
              <div 
                key={label}
                className="h-8 px-3 rounded-lg border flex items-center gap-1 text-sm font-medium"
                style={{ borderColor: theme.colors.outline, color: theme.colors.surface.on }}
              >
                {label}
                <Icon name={IconName.X} size={14} />
              </div>
            ))}
          </div>
        </div>

      </section>
    </MainLayout>
  );
};

export default App;
