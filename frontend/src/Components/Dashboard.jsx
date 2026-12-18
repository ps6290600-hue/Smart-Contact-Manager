function Dashboard({ contacts, deletedContacts }) {
  const favorites = contacts.filter(
    (contact) => contact.favorite
  ).length;

  const highPriority = contacts.filter(
    (contact) => contact.priority === "High"
  ).length;

  const categories = new Set(
    contacts.map((contact) => contact.category)
  ).size;

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <span>👥</span>
        <div>
          <small>Total Contacts</small>
          <strong>{contacts.length}</strong>
        </div>
      </div>

      <div className="dashboard-card">
        <span>⭐</span>
        <div>
          <small>Favorites</small>
          <strong>{favorites}</strong>
        </div>
      </div>

      <div className="dashboard-card">
        <span>🚩</span>
        <div>
          <small>High Priority</small>
          <strong>{highPriority}</strong>
        </div>
      </div>

      <div className="dashboard-card">
        <span>🏷️</span>
        <div>
          <small>Categories</small>
          <strong>{categories}</strong>
        </div>
      </div>

      <div className="dashboard-card">
        <span>🗑️</span>
        <div>
          <small>Recycle Bin</small>
          <strong>{deletedContacts.length}</strong>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;