import { useEffect, useState } from "react";

function ContactForm({ onSave, editingContact, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    work: "",
    category: "Friend",
    tags: "",
    priority: "Medium",
  });

  useEffect(() => {
    if (editingContact) {
      setForm({
        name: editingContact.name || "",
        phone: editingContact.phone || "",
        email: editingContact.email || "",
        work: editingContact.work || "",
        category: editingContact.category || "Friend",
        tags: (editingContact.tags || []).join(", "),
        priority: editingContact.priority || "Medium",
      });
    } else {
      setForm({
        name: "",
        phone: "",
        email: "",
        work: "",
        category: "Friend",
        tags: "",
        priority: "Medium",
      });
    }
  }, [editingContact]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      alert("Name and phone number are required.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      work: form.work.trim(),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });

    if (!editingContact) {
      setForm({
        name: "",
        phone: "",
        email: "",
        work: "",
        category: "Friend",
        tags: "",
        priority: "Medium",
      });
    }
  };

  return (
    <div className="form-card">
      <div className="section-title">
        <h2>{editingContact ? "✏️ Edit Contact" : "➕ Add Contact"}</h2>

        {editingContact && (
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="input-group">
          <label>Phone *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>

        <div className="input-group">
          <label>Email <span className="optional-label">(Optional)</span></label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email (optional)"
          />
        </div>

        <div className="input-group">
          <label>Work / Company <span className="optional-label">(Optional)</span></label>
          <input name="work" value={form.work} onChange={handleChange} placeholder="Company or workplace" />
        </div>

        <div className="input-group">
          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Friend</option>
            <option>College</option>
            <option>Family</option>
            <option>Work</option>
            <option>Business</option>
            <option>Emergency</option>
            <option>Other</option>
          </select>
        </div>

        <div className="input-group">
          <label>Tags</label>
          <input
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="e.g. best friend, project"
          />
          <small>Separate multiple tags with commas.</small>
        </div>

        <div className="input-group">
          <label>Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <button className="primary-btn" type="submit">
          {editingContact ? "💾 Update Contact" : "➕ Save Contact"}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;