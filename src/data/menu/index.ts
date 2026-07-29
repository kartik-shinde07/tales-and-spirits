import { BranchMenu } from './types';
import nagpurMenu from './nagpur';
import nashikMenu from './nashik';
import puneSbRoadMenu from './pune-sb-road';
import puneBalewadiMenu from './pune-balewadi';
import puneVimanNagarMenu from './pune-viman-nagar';
import kolhapurMenu from './kolhapur';
import puneMagarpattaMenu from './pune-magarpatta';

const menuRegistry: Record<string, BranchMenu> = {
  nagpur: nagpurMenu,
  nashik: nashikMenu,
  'pune-sb-road': puneSbRoadMenu,
  'pune-balewadi': puneBalewadiMenu,
  'pune-viman-nagar': puneVimanNagarMenu,
  kolhapur: kolhapurMenu,
  'pune-magarpatta': puneMagarpattaMenu,
  // Alias fallback mapping
  'pune-baner': puneBalewadiMenu,
};

export function getMenuByBranch(slug: string): BranchMenu | undefined {
  return menuRegistry[slug];
}

export function getAllBranchSlugs(): string[] {
  return [
    'nagpur',
    'nashik',
    'pune-sb-road',
    'pune-balewadi',
    'pune-viman-nagar',
    'kolhapur',
    'pune-magarpatta',
  ];
}

export { branches, getBranchBySlug } from './branches';
export type { Branch, Category, MenuItem, BranchMenu, DishTag } from './types';
