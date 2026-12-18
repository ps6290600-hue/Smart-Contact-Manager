import { useEffect, useState } from "react";

function Notes({ contact, onSave, onClose }) {
  const [notes, setNotes] = useState(contact?.notes || "");

  useEffect(() => {
    setNotes(contact?.notes || "");
  }, [contact]);

  if (!contact) return null;

  const handleSave = () => {
    onSave(contact.id, notes);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="notes-modal">
        <div className="modal-header">
          <h2>📝 Notes for {contact.name}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Write something important about this contact..."
          rows="8"
        />

        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>

          <button className="primary-btn" onClick={handleSave}>
            💾 Save Notes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Notes;