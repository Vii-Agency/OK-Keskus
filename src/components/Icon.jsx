import {
  Cctv,
  Zap,
  Flame,
  Cog,
  HardHat,
  MessageSquareText,
  ClipboardCheck,
  Workflow,
  ScanLine,
  FileCheck2,
  ShieldCheck,
  PhoneCall,
  ListChecks,
  Search,
  FileText,
  Lightbulb,
} from 'lucide-react';

// Andmefailides kasutatavad ikoonid nime järgi. Uue ikooni lisamiseks
// impordi see ülal ja lisa siia objekti.
const ICONS = {
  Cctv,
  Zap,
  Flame,
  Cog,
  HardHat,
  MessageSquareText,
  ClipboardCheck,
  Workflow,
  ScanLine,
  FileCheck2,
  ShieldCheck,
  PhoneCall,
  ListChecks,
  Search,
  FileText,
  Lightbulb,
};

export default function Icon({ name, ...props }) {
  const C = ICONS[name] || ShieldCheck;
  return <C aria-hidden="true" {...props} />;
}
