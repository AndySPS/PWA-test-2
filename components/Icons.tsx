
import React from 'react';
import { 
  Menu, 
  Home, 
  Settings, 
  Search, 
  ArrowLeft, 
  MoreVertical, 
  Check, 
  X,
  User,
  Heart,
  Share2
} from 'lucide-react';

/**
 * STRICT PASCALCASE ENUM
 * Prevents casing errors across the application.
 */
export enum IconName {
  Menu = 'Menu',
  Home = 'Home',
  Settings = 'Settings',
  Search = 'Search',
  ArrowLeft = 'ArrowLeft',
  MoreVertical = 'MoreVertical',
  Check = 'Check',
  X = 'X',
  User = 'User',
  Heart = 'Heart',
  Share2 = 'Share2'
}

const IconMap = {
  [IconName.Menu]: Menu,
  [IconName.Home]: Home,
  [IconName.Settings]: Settings,
  [IconName.Search]: Search,
  [IconName.ArrowLeft]: ArrowLeft,
  [IconName.MoreVertical]: MoreVertical,
  [IconName.Check]: Check,
  [IconName.X]: X,
  [IconName.User]: User,
  [IconName.Heart]: Heart,
  [IconName.Share2]: Share2,
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 24, 
  color = 'currentColor', 
  className = '' 
}) => {
  const LucideIcon = IconMap[name];
  if (!LucideIcon) return null;

  return <LucideIcon size={size} color={color} className={className} />;
};
