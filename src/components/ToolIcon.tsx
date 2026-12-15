import {
  Camera,
  CreditCard,
  Crop,
  UserCheck,
  Scissors,
  Sparkles,
  Wand2,
  Minimize2,
  LayoutGrid,
  PenTool,
  Type,
  Maximize2,
  FileImage,
  FileOutput,
  Files,
  FileDown,
  FileText,
  Heart,
  Briefcase,
  QrCode,
  Receipt,
  Printer,
  Wrench,
  Unlock,
  Hash,
  Calculator,
  Languages,
  Fingerprint,
  Stamp,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Camera,
  CreditCard,
  Crop,
  UserCheck,
  Scissors,
  Sparkles,
  Wand2,
  Minimize2,
  LayoutGrid,
  PenTool,
  Type,
  Maximize2,
  FileImage,
  FileOutput,
  Files,
  FileDown,
  FileText,
  Heart,
  Briefcase,
  QrCode,
  Receipt,
  Printer,
  Unlock,
  Hash,
  Calculator,
  Languages,
  Fingerprint,
  Stamp,
};

export function ToolIcon({
  name,
  className = "w-5 h-5",
  style,
}: {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = ICON_MAP[name] || Wrench;
  return <Icon className={className} style={style} aria-hidden="true" />;
}
