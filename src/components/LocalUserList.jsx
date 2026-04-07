import React, { useEffect, useState } from 'react';

function LocalUserList({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('/users.json');
        if (!response.ok) {
          throw new Error('Failed to load local users.');
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading local users.');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Part A</span>
          <h2>Local Users</h2>
        </div>
        <button type="button" className="secondary-btn" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      {loading && <p className="status-message">Loading local users...</p>}
      {error && <p className="status-message error-message">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {users.map((user) => (
            <article className="info-card" key={user.id}>
              <h3>{user.name}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default LocalUserList;
