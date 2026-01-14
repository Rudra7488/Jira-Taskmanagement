// Define levels locally since mockData.js was deleted
const levels = {
  BILLING: { label: "BILLING", color: "#4c6fff" },
  ACCOUNTS: { label: "ACCOUNTS", color: "#1f995d" },
  FORMS: { label: "FORMS", color: "#8c3fff" },
  FEEDBACK: { label: "FEEDBACK", color: "#f6a609" },
};

export default function LevelTag({ levelKey }) {
  const level = levels[levelKey];
  if (!level) return null;
  return (
    <span
      className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
      style={{ backgroundColor: level.color + "20", color: level.color }}
    >
      {level.label}
    </span>
  );
}