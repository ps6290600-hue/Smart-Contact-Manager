function DuplicateDetector({ contacts, onMerge }) {
  const groups = [];

  const checked = new Set();

  contacts.forEach((contact, index) => {
    if (checked.has(contact.id)) return;

    const matches = contacts.filter(
      (other, otherIndex) =>
        otherIndex > index &&
        other.phone.replace(/\D/g, "") ===
          contact.phone.replace(/\D/g, "")
    );

    if (matches.length > 0) {
      groups.push({
        main: contact,
        duplicates: matches,
      });

      checked.add(contact.id);

      matches.forEach((item) => checked.add(item.id));
    }
  });

  return (
    <div className="duplicate-box">
      <h2>🔍 Duplicate Detector</h2>

      <p>
        Contacts with the same phone number are shown here.
      </p>

      {groups.length === 0 ? (
        <div className="empty-state">
          <div>✅</div>
          <h3>No duplicate contacts found!</h3>
          <p>Your contact list looks clean.</p>
        </div>
      ) : (
        groups.map((group) =>
          group.duplicates.map((duplicate) => (
            <div
              className="duplicate-group"
              key={duplicate.id}
            >
              <div className="duplicate-person">
                <strong>{group.main.name}</strong>
                <span>{group.main.phone}</span>
              </div>

              <div>↔️</div>

              <div className="duplicate-person">
                <strong>{duplicate.name}</strong>
                <span>{duplicate.phone}</span>
              </div>

              <button
                className="merge-btn"
                onClick={() =>
                  onMerge(group.main, duplicate)
                }
              >
                🔗 Merge
              </button>
            </div>
          ))
        )
      )}
    </div>
  );
}

export default DuplicateDetector;