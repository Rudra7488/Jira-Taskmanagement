import Card from "./Card.jsx";

export default function Column({ column, onDropCard, onDragStart, onEdit, onDelete }) {
  function handleDrop(e) {
    e.preventDefault();
    const payload = e.dataTransfer.getData("application/json");
    if (!payload) return;
    try {
      const parsed = JSON.parse(payload);
      onDropCard(e, column.id); // Pass the event object instead of parsed payload
    } catch {
      return;
    }
  }

  const columnStyles = {
    todo: "bg-slate-50/60 border-t-slate-500",
    "in-progress": "bg-blue-50/60 border-t-blue-500",
    "in-review": "bg-red-50/60 border-t-red-500",
    done: "bg-green-50/60 border-t-green-500",
  };

  const titleStyles = {
    todo: "text-slate-600",
    "in-progress": "text-blue-600",
    "in-review": "text-red-600",
    done: "text-green-600",
  };

  const countStyles = {
    todo: "bg-slate-200 text-slate-600",
    "in-progress": "bg-blue-100 text-blue-600",
    "in-review": "bg-red-100 text-red-600",
    done: "bg-green-100 text-green-600",
  };

  return (
    <div
      className={`min-w-[280px] max-w-[280px] rounded-xl p-3 shadow-sm border border-gray-200 border-t-[3px] flex flex-col h-full ${columnStyles[column.id] || "bg-gray-50/60 border-t-gray-400"}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <div className="flex justify-between items-center mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold uppercase tracking-wider ${titleStyles[column.id] || "text-gray-600"}`}>
            {column.title}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${countStyles[column.id] || "bg-gray-200 text-gray-600"}`}>
            {column.cards.length}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3 min-h-[50px] overflow-y-auto scrollbar-hide">
        {column.cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            columnId={column.id}
            onDragStart={onDragStart}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}