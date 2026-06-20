interface SectionBadgeProps {
  label: string;
  className?: string;
}

const SectionBadge = ({ label, className = "" }: SectionBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-[#D9E6EC] bg-[#FFFFFF] px-3 py-1 text-[11px] sm:text-[16px] font-semibold uppercase tracking-[0.12em] text-[#004F73] ${className}`}
    >
      {/* <span className="inline-block h-3 w-3 rounded-full border-2 border-[#045b83]" /> */}

      <div className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#004F73]">
        <div className="h-2 w-2 rounded-full bg-[#004F73]" />
      </div>

      {label}
    </span>
  );  
};

export default SectionBadge;
