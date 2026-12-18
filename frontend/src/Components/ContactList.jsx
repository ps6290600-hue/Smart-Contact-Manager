import ContactCard from "./ContactCard";

function ContactList({
  contacts,
  onEdit,
  onDelete,
  onFavorite,
  onNotes,
  onBlock,
}) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <div>📭</div>
        <h3>No contacts found</h3>
        <p>Try another search or add a new contact.</p>
      </div>
    );
  }

  return (
    <div className="contact-grid">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
          onFavorite={onFavorite}
          onNotes={onNotes}
          onBlock={onBlock}
        />
      ))}
    </div>
  );
}

export default ContactList;