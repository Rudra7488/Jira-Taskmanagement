import LevelTag from "./LevelTag.jsx";
import { Pencil, Trash2 } from "lucide-react";

export default function Card({ card, onDragStart, columnId, onEdit, onDelete }) {
  // Ensure attachments is an array
  const attachments = Array.isArray(card.attachments) ? card.attachments : [];

  return (
    <div
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-indigo-300 transition-all flex flex-col w-full h-[160px] flex-shrink-0"
      draggable
      onDragStart={(e) => onDragStart(e, card, columnId)}
    >
      <div className="flex justify-between items-start h-5 overflow-hidden">
        <h4 className="m-0 text-sm font-bold leading-tight text-slate-800 flex-1 truncate">{card.title}</h4>
      </div>
      <div className="flex-1 overflow-hidden my-2">
        <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">{card.description}</p>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <LevelTag levelKey={card.level} />
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-gray-50">
        <div className="flex gap-1">
          <button 
            className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" 
            onClick={() => onEdit(card)} 
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button 
            className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors" 
            onClick={() => onDelete(card.id, columnId)} 
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
        <div className="flex -space-x-2">
          {attachments.map((url, index) => (
            <img 
              key={index} 
              src={url} 
              alt="attachment" 
              className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm" 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

