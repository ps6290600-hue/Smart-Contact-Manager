function RecycleBin({
  deletedContacts,
  onRestore,
  onPermanentDelete,
  onEmptyBin,
}) {
  return (
    <div className="recycle-bin">
      <div className="recycle-header">
        <div>
          <h2>🗑️ Recycle Bin</h2>
          <p>
            Deleted contacts can be restored from here.
          </p>
        </div>

        {deletedContacts.length > 0 && (
          <button
            className="danger-btn"
            onClick={onEmptyBin}
          >
            Empty Bin
          </button>
        )}
      </div>

      {deletedContacts.length === 0 ? (
        <div className="empty-state">
          <div>🗑️</div>
          <h3>Recycle Bin is empty</h3>
        </div>
      ) : (
        deletedContacts.map((contact) => (
          <div
            className="deleted-contact"
            key={contact.id}
          >
            <div>
              <strong>{contact.name}</strong>
              <span>{contact.phone}</span>
              <small>
                Deleted:{" "}
                {new Date(
                  contact.deletedAt
                ).toLocaleString()}
              </small>
            </div>

            <div className="recycle-actions">
              <button
                onClick={() =>
                  onRestore(contact.id)
                }
              >
                ♻️ Restore
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  onPermanentDelete(contact.id)
                }
              >
                ❌ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default RecycleBin;