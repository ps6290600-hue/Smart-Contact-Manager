import { useState } from "react";

function ContactCard({ contact, onEdit, onDelete, onFavorite, onNotes, onBlock }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = (contact.name || "C").split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();
  const priority = contact.priority || "Medium";
  const category = contact.category || "Other";
  const phone = contact.phone || "";
  const email = contact.email || "";
  const tags = contact.tags || [];

  return (
    <div className="contact-card">
      <div className="contact-top">
        <div className="contact-avatar">{initials}</div>
        <div className="contact-main"><h3>{contact.name || "Unnamed Contact"}</h3><span className="category-badge">{category}</span></div>
        <button className={`favorite-btn ${contact.favorite ? "active" : ""}`} onClick={() => onFavorite(contact.id)} aria-label="Toggle favourite">{contact.favorite ? "★" : "☆"}</button>
        <div className="contact-menu-wrap">
          <button className="more-btn" onClick={() => setMenuOpen((open) => !open)} aria-label="Contact options" aria-expanded={menuOpen}>⋮</button>
          {menuOpen && <>
            <button className="menu-dismiss" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
            <div className="contact-menu">
              <button onClick={() => { onEdit(contact); setMenuOpen(false); }}>✎ Edit contact</button>
              <button onClick={() => { onNotes(contact); setMenuOpen(false); }}>▤ Add / view notes</button>
              {onBlock && <button onClick={() => { onBlock(contact.id); setMenuOpen(false); }}>⊘ Block contact</button>}
              <button className="menu-danger" onClick={() => { onDelete(contact.id); setMenuOpen(false); }}>⌫ Move to recycle bin</button>
            </div>
          </>}
        </div>
      </div>
      <div className="contact-info">
        {phone && <p>☎ {phone}</p>}
        {email && <p>✉ {email}</p>}
        {contact.work && <p>▣ {contact.work}</p>}
        <span className={`priority ${priority.toLowerCase()}`}>{priority} Priority</span>
      </div>
      {tags.length > 0 && <div className="tags">{tags.map((tag, index) => <span className="tag" key={index}>#{tag}</span>)}</div>}
      {contact.notes && <div className="notes-preview">▤ {contact.notes}</div>}
      <div className="quick-actions">
        {phone && <a href={`tel:${phone}`} className="quick-btn">Call</a>}
        {email && <a href={`mailto:${email}`} className="quick-btn">Email</a>}
        <button className="quick-btn" onClick={() => onNotes(contact)}>Notes</button>
      </div>
      {contact.createdAt && <small className="contact-date">Added {new Date(contact.createdAt).toLocaleDateString()}</small>}
    </div>
  );
}
export default ContactCard;
