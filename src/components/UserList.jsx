import React, { useEffect, useState } from 'react';

const teluguNames = [
  'Sravani Reddy',
  'Sindhu Priya',
  'Harika Nandini',
  'Keerthana Rao',
  'Mounika Sri',
  'Bhavya Lakshmi',
  'Navya Teja',
  'Sushmita Devi',
  'Lasya Rani',
  'Pavani Chowdary',
];

function UserList({ onBack }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users from JSONPlaceholder.');
        }

        const data = await response.json();
        const formattedUsers = data.map((user, index) => ({
          ...user,
          name: teluguNames[index] || `Telugu User ${index + 1}`,
          email: `${(teluguNames[index] || `telugu.user${index + 1}`)
            .toLowerCase()
            .replace(/\s+/g, '.')}@example.com`,
        }));

        setUsers(formattedUsers);
      } catch (err) {
        setError(err.message || 'Something went wrong while fetching users.');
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
          <span className="eyebrow">Part B</span>
          <h2>Users API</h2>
        </div>
        <button type="button" className="secondary-btn" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      {loading && <p className="status-message">Loading API users...</p>}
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

export default UserList;
