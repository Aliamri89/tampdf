import {
  ArrowUpDown,
  Combine,
  Crop,
  Eraser,
  Expand,
  FileImage,
  FileOutput,
  FilePen,
  FileSearch,
  FileStack,
  FileText,
  FlipHorizontal,
  FlipHorizontal2,
  GalleryHorizontalEnd,
  Image,
  ImageDown,
  ImagePlus,
  Images,
  ListOrdered,
  Minimize2,
  RotateCw,
  Scaling,
  Scissors,
  ShieldOff,
  Stamp,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { FormatIcon, isFormatIcon } from "@/components/format-icon";

const icons: Record<string, LucideIcon> = {
  FileText,
  Image,
  Combine,
  Minimize2,
  ImageDown,
  ImagePlus,
  FileImage,
  RotateCw,
  Scissors,
  Trash2,
  ArrowUpDown,
  Crop,
  Scaling,
  Images,
  FileOutput,
  ListOrdered,
  Stamp,
  Eraser,
  FileSearch,
  FilePen,
  ShieldOff,
  FlipHorizontal2,
  FlipHorizontal,
  GalleryHorizontalEnd,
  FileStack,
  Expand,
};

export function Icon({
  name,
  ...props
}: { name: string } & React.ComponentProps<LucideIcon>) {
  if (isFormatIcon(name)) return <FormatIcon name={name} size={props.size} className={props.className} />;
  const LucideIconComponent = icons[name] ?? FileText;
  return <LucideIconComponent {...props} />;
}
