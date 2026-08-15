export interface MetricStatItem {
  id: string;
  value: string;
  prefix?: string;
  suffix?: string;
  numericTarget?: number;
  label: string;
  description: string;
  trend?: string;
  iconName: string;
}

export interface SecurityFeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName: string;
  details: string[];
}

export interface ClientLogo {
  name: string;
  label: string;
  svgIcon?: string;
}
