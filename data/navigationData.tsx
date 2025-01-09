export interface NavigationItem {
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { label: "Workflows", href: "#workflows" },
  { label: "Integrations", href: "#integrations" },
  { label: "AI Models", href: "#ai-models" },
  { label: "Tools & Plugins", href: "#tools-plugins" },
  { label: "Documentation", href: "#documentation" },
];
