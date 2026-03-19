"use client";

export function LoginBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden bg-gradient-to-br from-shell via-shell-raised to-shell-card">
      {/* Animated gradient orbs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-brand/20 via-brand/5 to-transparent rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-tr from-insight/15 via-attain/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-gradient-to-tl from-aurora/15 via-insight/5 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Grid overlay for subtle texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,#000_1px,transparent_1px)] bg-[length:40px_40px]" />
    </div>
  );
}
