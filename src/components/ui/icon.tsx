import { cn } from "@/lib/utils";

const iconPaths: Record<string, string> = {
  "layout-dashboard":
    "M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5ZM4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4Z",
  users: "M4 6a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm8 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm-4 6a4 4 0 0 0-4 4v2h8v-2a4 4 0 0 0-4-4Z",
  dumbbell:
    "M6 5v2h2V5H6Zm4 0v2h4V5h-4Zm-2 4v6h2V9H8Zm-4 2v2H2v-2h2Zm14 0v2h2v-2h-2ZM6 19v-2H4v2h2Zm12 0v-2h2v2h-2Z",
  "clipboard-check":
    "M9 2a2 2 0 0 1 2 2v1h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7H5a2 2 0 0 1 2-2V4a2 2 0 0 1 2-2Zm4 10-3 3-1.5-1.5L12 13l2.5-2.5L14 10Z",
  "credit-card":
    "M2 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Zm2 0v2h12V6H4Zm0 4v4h12v-4H4Z",
  wallet:
    "M2 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6Zm2 0v2h12V6H4Zm4 4h4v2H8v-2Z",
  "trending-up":
    "M3 14l5-5 4 4 7-7v4h2V6h-6V8l-5 5-4-4-5 5Z",
  calendar:
    "M4 4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4Zm0 2v2h12V6H4Zm12 8H4v-4h12v4Z",
  "message-square":
    "M4 4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4l2 2 2-2h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4Z",
  user: "M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm-2 6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2H10v-2Z",
  menu: "M2 5h16v2H2V5Zm0 6h16v2H2v-2Zm0 6h16v2H2v-2Z",
  "chevron-left": "M12 16l-6-6 6-6v12Z",
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className, size = 20 }: IconProps) {
  const path = iconPaths[name];
  if (!path) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}
