export interface NavDropdownChild {
  title: string;
  description: string;
  href: string;
  icon?: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: NavDropdownChild[];
}

export interface FooterLink {
  label: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}
