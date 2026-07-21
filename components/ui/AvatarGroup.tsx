/* eslint-disable @next/next/no-img-element */
import { cn } from "@/lib/utils";

interface AvatarGroupProps {
  images: string[];
  size?: number;
  max?: number;
  className?: string;
}

export function AvatarGroup({ images, size = 36, max = 4, className }: AvatarGroupProps) {
  const visible = images.slice(0, max);
  const rest = images.length - visible.length;
  return (
    <div className={cn("flex items-center", className)}>
      {visible.map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          width={size}
          height={size}
          className="rounded-full border-2 border-ivory-50 object-cover shadow-warm-xs"
          style={{ marginLeft: i === 0 ? 0 : -size / 3, width: size, height: size }}
        />
      ))}
      {rest > 0 && (
        <span
          className="flex items-center justify-center rounded-full border-2 border-ivory-50 bg-champagne-100 text-xs font-medium text-champagne-700"
          style={{ marginLeft: -size / 3, width: size, height: size }}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}
