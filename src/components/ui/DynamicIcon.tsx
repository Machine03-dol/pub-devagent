import React from 'react';
import * as LucideIcons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * DynamicIcon Component
 * Maps icon names from the backend (e.g., "Bot", "Shield") to Lucide React components.
 * This allows the Admin to change icons via the API without changing code.
 */
export const DynamicIcon = ({ name, className, fallback }: DynamicIconProps) => {
  // @ts-ignore - Dynamic lookup of Lucide icons
  const IconComponent = LucideIcons[name];

  if (!IconComponent) {
    return fallback || <LucideIcons.HelpCircle className={className} />;
  }

  return <IconComponent className={className} />;
};
