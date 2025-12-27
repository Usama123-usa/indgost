
import { NavLink, StatItem } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' },
];

export const APP_STATS: StatItem[] = [
  { label: 'Cities Connected', value: '50+', icon: 'location_city', color: 'text-primary' },
  { label: 'Tons CO2 Saved', value: '10k', icon: 'eco', color: 'text-accent' },
  { label: 'Charging Stations', value: '250+', icon: 'ev_station', color: 'text-primary-light' },
  { label: 'Solar Power (MW)', value: '45MW', icon: 'solar_power', color: 'text-yellow-500' },
];

export const PARTNERS = [
  'HUAWEI', 'Zong 4G', 'Jazz', 'SIEMENS', 'K-Electric', 'SNGPL', 'NEPRA', 'BYD', 'ABB'
];
