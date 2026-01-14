import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import TopBar from "../components/TopBar.jsx";
import Column from "../components/Column.jsx";
import CreateIssueForm from "../components/CreateIssueForm.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

import { fetchBoard, createCard, updateCard, deleteCard, moveCard } from '../services/boardService.js';

export default function BoardPage() {
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [deletingInfo, setDeletingInfo] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await fetchBoard();
        if (!active) return;
        setColumns(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to load board:', error);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  function handleDragStart(e, card, columnId) {
    const payload = JSON.stringify({ cardId: card.id, fromColumnId: columnId });
    e.dataTransfer.setData("application/json", payload);
  }

  async function handleDropCard(e, targetColumnId) {
    try {
      // Parse the payload from the drag event
      const payload = JSON.parse(e.dataTransfer.getData('application/json'));
      
      // Update the UI optimistically
      setColumns((prev) => {
        let sourceColumnId = payload.fromColumnId;
        if (!sourceColumnId) {
          for (const col of prev) {
            if (col.cards.some((c) => c.id === payload.cardId)) {
              sourceColumnId = col.id;
              break;
            }
          }
        }
        if (!sourceColumnId || sourceColumnId === targetColumnId) return prev;

        const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
        let movingCard;
        for (const col of next) {
          if (col.id === sourceColumnId) {
            const index = col.cards.findIndex((c) => c.id === payload.cardId);
            if (index !== -1) {
              [movingCard] = col.cards.splice(index, 1);
            }
          }
        }
        if (!movingCard) return prev;

        for (const col of next) {
          if (col.id === targetColumnId) {
            col.cards.unshift(movingCard);
          }
        }
        return next;
      });

      // Actually move the card on the server
      await moveCard(payload.cardId, payload.fromColumnId, targetColumnId);
    } catch (error) {
      console.error('Failed to move card:', error);
      // TODO: Handle error appropriately, maybe revert UI change
    }
  }

  async function handleCreateOrUpdate(input) {
    if (editingCard) {
      // Update logic
      try {
        const updatedCard = await updateCard(editingCard.id, input);
        setColumns((prev) =>
          prev.map((col) => ({
            ...col,
            cards: col.cards.map((c) =>
              c.id === editingCard.id ? updatedCard : c
            ),
          }))
        );
        setEditingCard(null);
      } catch (error) {
        console.error('Failed to update card:', error);
      }
    } else {
      // Create logic
      try {
        const columnId = "todo";
        const newCard = await createCard(columnId, input);
        setColumns((prev) =>
          prev.map((col) =>
            col.id === columnId
              ? { ...col, cards: [newCard, ...col.cards] }
              : col
          )
        );
      } catch (error) {
        console.error('Failed to create card:', error);
      }
    }
    setIsCreateOpen(false);
  }

  async function handleEdit(card) {
    setEditingCard(card);
    setIsCreateOpen(true);
  }

  function handleDeleteClick(cardId, columnId) {
    setDeletingInfo({ cardId, columnId });
  }

  async function confirmDelete() {
    if (!deletingInfo) return;
    const { cardId } = deletingInfo;
    
    try {
      // Update UI optimistically
      setColumns((prev) =>
        prev.map((col) =>
          col.id === deletingInfo.columnId
            ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
            : col
        )
      );
      
      // Delete from server
      await deleteCard(cardId);
      setDeletingInfo(null);
    } catch (error) {
      console.error('Failed to delete card:', error);
      // TODO: Handle error appropriately, maybe revert UI change
    }
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar 
        onAddIssue={() => {
          setEditingCard(null);
          setIsCreateOpen(true);
        }} 
        columns={columns}
      />
        <main className="flex-1 p-6 flex flex-col gap-6 overflow-hidden">
          {loading && columns.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <div className="flex-1 flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
              {columns.map((col) => (
                <div key={col.id} className="flex-shrink-0 w-[280px]">
                  <Column
                    column={col}
                    onDropCard={handleDropCard}
                    onDragStart={handleDragStart}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {(isCreateOpen || editingCard) && (
        <CreateIssueForm
          isOpen={isCreateOpen}
          onClose={() => {
            setIsCreateOpen(false);
            setEditingCard(null);
          }}
          onSubmit={handleCreateOrUpdate}
          editingCard={editingCard}
        />
      )}

      {deletingInfo && (
        <ConfirmModal
          title="Delete Issue"
          message="Are you sure you want to delete this issue? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeletingInfo(null)}
        />
      )}
    </div>
  );
}