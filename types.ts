
export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  description: string;
  date: string;
  beforeImg: string;
  afterImg: string;
  stats: {
    label: string;
    value: string;
    icon: string;
  }[];
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'EV' | 'Solar' | 'Battery';
  features: string[];
  isFocus?: boolean;
}
