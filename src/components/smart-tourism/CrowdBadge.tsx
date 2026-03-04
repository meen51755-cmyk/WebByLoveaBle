interface CrowdBadgeProps {
  level: "low" | "medium" | "high";
  label?: string;
}

const levelConfig = {
  low: { className: "status-low", text: "Low Crowd" },
  medium: { className: "status-medium", text: "Moderate" },
  high: { className: "status-high", text: "Crowded" },
};

const CrowdBadge = ({ level, label }: CrowdBadgeProps) => {
  const config = levelConfig[level];
  return (
    <span className={`${config.className} inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label || config.text}
    </span>
  );
};

export default CrowdBadge;
