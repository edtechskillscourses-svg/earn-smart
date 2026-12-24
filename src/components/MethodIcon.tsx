import {
  BookOpen,
  Briefcase,
  Cpu,
  Link2,
  Package,
  Video,
} from 'lucide-react';
import type { EarningMethod } from '../data/earnSmartData';

interface MethodIconProps {
  name: EarningMethod['iconName'];
  className?: string;
}

export function MethodIcon({ name, className = 'h-5 w-5' }: MethodIconProps) {
  switch (name) {
    case 'briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'link':
      return <Link2 className={className} aria-hidden="true" />;
    case 'package':
      return <Package className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
  }
}
