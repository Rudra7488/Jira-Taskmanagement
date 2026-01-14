import { useEffect, useState } from "react";

export default function TopBar({ onAddIssue, columns }) {
  const [recentAttachments, setRecentAttachments] = useState([]);
  const [totalAttachmentsCount, setTotalAttachmentsCount] = useState(0);

  useEffect(() => {
    if (columns && columns.length > 0) {
      // Flatten all cards from all columns and get their attachments
      const allAttachments = columns.flatMap(column => 
        column.cards.flatMap(card => 
          (card.attachments || []).map(attachment => ({
            url: attachment,
            cardTitle: card.title,
            columnName: column.title
          }))
        )
      );
      
      // Calculate total attachment count
      const totalAttachmentsCountValue = allAttachments.length;
      setTotalAttachmentsCount(totalAttachmentsCountValue);
      
      // Get the 4 most recent attachments
      const sortedAttachments = allAttachments.slice(-4).reverse();
      setRecentAttachments(sortedAttachments);
    }
  }, [columns]);

  return (
    <header className="h-20 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Development Board</h1>
        <p className="text-xs text-slate-500">Manage your tasks and project progress</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {/* Display recent attachments */}
            {recentAttachments.length > 0 ? (
              recentAttachments.map((attachment, index) => (
                <div 
                  key={index} 
                  className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 overflow-hidden shadow-sm"
                  title={`${attachment.cardTitle} (${attachment.columnName})`}
                >
                  <img 
                    src={attachment.url} 
                    alt="attachment" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              // Default user avatars when no attachments
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                </div>
              ))
            )}
            <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 shadow-sm">
              {totalAttachmentsCount}
            </div>
          </div>
        </div>
        <div className="h-8 w-px bg-slate-200"></div>
        <button 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95" 
          onClick={onAddIssue}
        >
          + Create Task
        </button>
      </div>
    </header>
  );
}