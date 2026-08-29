export interface JewelryProduct {
  id: string;
  sku: string;
  name: string;
  screenIndex: number;
  category: string;
  cut: string;
  metal: string;
  carat: string;
  clarity: string;
  color: string;
  description: string;
  primaryImage: string;
  secondaryImages: string[];
  specs: {
    label: string;
    value: string;
  }[];
  details: {
    title: string;
    content: string;
  }[];
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  iconName: string;
}

export type ViewMode = 'editorial' | 'presentation' | 'grid';
