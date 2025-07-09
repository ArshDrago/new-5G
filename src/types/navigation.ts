export interface NavItem {
  title: string;
  url?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  items: NavSubItem[];
}

export interface NavSubItem {
  title: string;
  url: string;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export type NavigationData = NavSection[];
