interface FiligreeDividerProps {
  icon: string;
}

export function FiligreeDivider({ icon }: FiligreeDividerProps) {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-center my-4 md:my-6" aria-hidden="true">
      <div className="h-px bg-outline-variant/60 flex-1" />
      <div className="mx-3 flex items-center gap-1.5 text-primary">
        <span className="w-1.5 h-1.5 rotate-45 bg-primary-container" />
        <span className="material-symbols-outlined text-[15px]">{icon}</span>
        <span className="w-1.5 h-1.5 rotate-45 bg-primary-container" />
      </div>
      <div className="h-px bg-outline-variant/60 flex-1" />
    </div>
  );
}
