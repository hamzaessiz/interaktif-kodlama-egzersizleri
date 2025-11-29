export type LayoutConfig = {
  sidebarPosition: 'left' | 'right';
  panelLayout: 'vertical' | 'horizontal';
  panelOrder: Array<'instructions' | 'editor' | 'console' | 'tests'>;
  panelSizes: Record<string, number>;
  collapsedPanels: string[];
};

const DEFAULT_LAYOUT: LayoutConfig = {
  sidebarPosition: 'left',
  panelLayout: 'vertical',
  panelOrder: ['instructions', 'editor', 'console', 'tests'],
  panelSizes: {
    instructions: 20,
    editor: 50,
    console: 30,
    tests: 40,
    left: 60,
  },
  collapsedPanels: [],
};

export function loadLayoutConfig(): LayoutConfig {
  if (typeof window === 'undefined') return DEFAULT_LAYOUT;
  const stored = localStorage.getItem('layoutConfig');
  if (!stored) return DEFAULT_LAYOUT;
  try {
    return JSON.parse(stored);
  } catch {
    return DEFAULT_LAYOUT;
  }
}

export function saveLayoutConfig(config: LayoutConfig): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('layoutConfig', JSON.stringify(config));
}

export function updatePanelSize(config: LayoutConfig, panelId: string, size: number): LayoutConfig {
  return {
    ...config,
    panelSizes: { ...config.panelSizes, [panelId]: size },
  };
}

export function togglePanelCollapsed(config: LayoutConfig, panelId: string): LayoutConfig {
  const isCollapsed = config.collapsedPanels.includes(panelId);
  return {
    ...config,
    collapsedPanels: isCollapsed
      ? config.collapsedPanels.filter(p => p !== panelId)
      : [...config.collapsedPanels, panelId],
  };
}

export function setSidebarPosition(config: LayoutConfig, position: 'left' | 'right'): LayoutConfig {
  return { ...config, sidebarPosition: position };
}

export function setPanelOrder(config: LayoutConfig, order: Array<'instructions' | 'editor' | 'console' | 'tests'>): LayoutConfig {
  return { ...config, panelOrder: order };
}
