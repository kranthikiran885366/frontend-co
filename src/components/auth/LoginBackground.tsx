"use client";

export function LoginBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden bg-void">
      {/* Subtle warm tonal wash — not a gradient, just light warmth */}
      <div className="absolute top-0 right-0 w-[60%] h-[70%] bg-cosmic opacity-60" />
      <div className="absolute bottom-0 left-0 w-[50%] h-[40%] bg-sand/40" />
    </div>
  );
}
