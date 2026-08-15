export interface ValuePropItem {
  id: string;
  title: string;
  leadText: string;
  tailText: string;
  description: string;
  badge?: string;
  iconName: string;
}

export interface FeatureBullet {
  title: string;
  text: string;
}

export interface FeatureDeepDiveItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  pillTags: string[];
  bullets?: FeatureBullet[];
  ctaText?: string;
  ctaLink?: string;
  badge?: string;
  reverseLayout?: boolean; // For alternating zigzag layout
  themeColor: 'purple' | 'blue' | 'amber' | 'rose';
}
