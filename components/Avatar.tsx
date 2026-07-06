import { getAvatarColor, getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { outer: "w-7 h-7", text: "text-[10px]" },
  md: { outer: "w-9 h-9", text: "text-xs" },
  lg: { outer: "w-11 h-11", text: "text-sm" },
};

export function Avatar({ name, size = "md", className = "" }: AvatarProps) {
  const color = getAvatarColor(name);
  const initials = getInitials(name);
  const { outer, text } = sizeMap[size];

  return (
    <div
      className={`${outer} rounded-full flex items-center justify-center flex-shrink-0 font-semibold ${text} ${className}`}
      style={{ backgroundColor: `${color}22`, color, border: `1.5px solid ${color}44` }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
