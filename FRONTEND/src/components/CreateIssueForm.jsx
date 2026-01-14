import { useState, useEffect } from "react";
import { uploadImage } from "../services/boardService.js";

// Define levels locally since mockData.js was deleted
const levels = {
  BILLING: { label: "BILLING", color: "#4c6fff" },
  ACCOUNTS: { label: "ACCOUNTS", color: "#1f995d" },
  FORMS: { label: "FORMS", color: "#8c3fff" },
  FEEDBACK: { label: "FEEDBACK", color: "#f6a609" },
};

export default function CreateIssueForm({ isOpen, onClose, onSubmit, editingCard }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState("");
  const [attachmentFiles, setAttachmentFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (editingCard) {
      setTitle(editingCard.title || "");
      setDescription(editingCard.description || "");
      setLevel(editingCard.level || Object.keys(levels)[0]);
      setAttachmentFiles(editingCard.attachments || []);
    } else {
      setTitle("");
      setDescription("");
      setLevel(Object.keys(levels)[0] || "");
      setAttachmentFiles([]);
    }
  }, [editingCard, isOpen]);

  if (!isOpen) return null;

  async function handleFileChange(e) {
    if (e.target.files) {
      setIsUploading(true);
      const files = Array.from(e.target.files);
      // Upload each file to Cloudinary and get the URLs
      const uploadPromises = files.map(async (file) => {
        try {
          const result = await uploadImage(file);
          return result.url; // Return the Cloudinary URL
        } catch (error) {
          console.error('Failed to upload image:', error);
          // Fallback to local URL if upload fails
          return URL.createObjectURL(file);
        }
      });
      
      const uploadedUrls = await Promise.all(uploadPromises);
      setAttachmentFiles((prev) => [...prev, ...uploadedUrls]);
      setIsUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      level: level || Object.keys(levels)[0],
      attachments: attachmentFiles,
    });
    
    setTitle("");
    setDescription("");
    setAttachmentFiles([]);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden transform transition-all">
        <div className="flex items-center justify-between px-8 py-5 border-b border-gray-200 bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800">{editingCard ? "Edit Task" : "Create Task"}</h2>
          <button 
            className="text-3xl text-gray-400 hover:text-gray-600 transition-colors leading-none" 
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        
        <form className="p-8 flex flex-col gap-6" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Title</span>
            <input
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-gray-900 placeholder:text-gray-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </label>
          
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Description</span>
            <textarea
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-gray-900 placeholder:text-gray-400"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about this task..."
              rows={4}
            />
          </label>
          
          <div className="grid grid-cols-2 gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Level / Category</span>
              <div className="relative">
                <select
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-gray-900 appearance-none cursor-pointer transition-all"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  {Object.keys(levels).map((key) => (
                    <option key={key} value={key} className="text-gray-900 py-2">
                      {levels[key].label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </label>
            
            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Attachments</span>
              <div className="relative group">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  id="task-file-upload"
                  disabled={isUploading}
                />
                <label 
                  htmlFor="task-file-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 text-gray-500 hover:border-indigo-500 hover:text-indigo-600 cursor-pointer transition-all bg-gray-50 group-hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="font-semibold">
                    {isUploading 
                      ? "Uploading..." 
                      : attachmentFiles.length > 0 
                        ? `${attachmentFiles.length} Photos Selected` 
                        : "Add Photos"
                    }
                  </span>
                </label>
              </div>
            </label>
          </div>

          <div className="flex justify-end gap-4 mt-4">
            <button 
              type="button"
              className="px-6 py-3 rounded-lg font-bold text-gray-600 hover:bg-gray-100 transition-colors border border-gray-300" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-10 py-3 rounded-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100 transition-all active:scale-95"
              disabled={isUploading}
            >
              {editingCard ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}