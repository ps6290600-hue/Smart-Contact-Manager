function Analytics({ contacts }) {
  const categories = {};

  contacts.forEach((contact) => {
    categories[contact.category] =
      (categories[contact.category] || 0) + 1;
  });

  const high = contacts.filter(
    (c) => c.priority === "High"
  ).length;

  const medium = contacts.filter(
    (c) => c.priority === "Medium"
  ).length;

  const low = contacts.filter(
    (c) => c.priority === "Low"
  ).length;

  const maxCategory = Math.max(
    ...Object.values(categories),
    1
  );

  return (
    <div className="analytics">
      <h2>📈 Contact Analytics</h2>

      <p>
        A quick overview of your saved contacts.
      </p>

      <div className="priority-stats">
        <div>
          🔴 High
          <strong>{high}</strong>
        </div>

        <div>
          🟡 Medium
          <strong>{medium}</strong>
        </div>

        <div>
          🟢 Low
          <strong>{low}</strong>
        </div>
      </div>

      <div className="analytics-section">
        <h3>📊 Contacts by Category</h3>

        {Object.keys(categories).length === 0 ? (
          <p>No data available.</p>
        ) : (
          Object.entries(categories).map(
            ([category, count]) => (
              <div className="bar-row" key={category}>
                <div className="bar-label">
                  <span>{category}</span>
                  <strong>{count}</strong>
                </div>

                <div className="bar-background">
                  <div
                    className="bar"
                    style={{
                      width: `${(count / maxCategory) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}

export default Analytics;