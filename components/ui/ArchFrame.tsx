import type { ReactNode } from "react";
import type { FrameShape } from "@/lib/catalog";

interface ArchFrameProps {
  shape?: FrameShape;
  className?: string;
  children: ReactNode;
}

export function ArchFrame({
  shape = "arch",
  className = "",
  children,
}: ArchFrameProps) {
  const shapeClass =
    shape === "arch"
      ? "rounded-t-[999px] rounded-b-sm"
      : shape === "circle"
      ? "rounded-full"
      : shape === "tall"
      ? "rounded-sm"
      : shape === "wide"
      ? "rounded-sm"
      : shape === "chamfer"
      ? "rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm"
      : "rounded-none";

  return (
    <div
      className={`relative overflow-hidden border border-stone bg-[#E8EDF9] ${shapeClass} ${className}`}
    >
      {children}
    </div>
  );
}
