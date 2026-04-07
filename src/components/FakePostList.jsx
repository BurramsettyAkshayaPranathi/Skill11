import React, { useEffect, useState } from 'react';
import axios from 'axios';

const teluguAuthorMap = {
  1: 'Siri Reddy',
  2: 'Deepthi Naidu',
  3: 'Amulya Sri',
  4: 'Niharika Rao',
  5: 'Manasa Reddy',
  6: 'Tejaswini Devi',
  7: 'Saanvi Chowdary',
  8: 'Akshaya Lakshmi',
  9: 'Pranavi Rani',
  10: 'Vyshnavi Teja',
  11: 'Sowmya Nandini',
  12: 'Likitha Sri',
  13: 'Keerthi Reddy',
  14: 'Anusha Priya',
  15: 'Divya Harika',
};

function FakePostList({ onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('all');

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get('https://dummyjson.com/posts');
      setPosts(response.data.posts || []);
    } catch (err) {
      setError(err.message || 'Something went wrong while fetching posts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const userOptions = [...new Set(posts.map((post) => post.userId))].sort((a, b) => a - b);

  const filteredPosts =
    selectedUserId === 'all'
      ? posts
      : posts.filter((post) => String(post.userId) === selectedUserId);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Part C</span>
          <h2>Fake API Posts</h2>
        </div>
        <div className="actions-row">
          <button type="button" className="secondary-btn" onClick={loadPosts}>
            Refresh
          </button>
          <button type="button" className="secondary-btn" onClick={onBack}>
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <label htmlFor="userFilter">Filter by User ID</label>
        <select
          id="userFilter"
          value={selectedUserId}
          onChange={(event) => setSelectedUserId(event.target.value)}
        >
          <option value="all">All Users</option>
          {userOptions.map((userId) => (
            <option key={userId} value={String(userId)}>
              {teluguAuthorMap[userId] || `User ${userId}`}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status-message">Loading posts...</p>}
      {error && <p className="status-message error-message">{error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {filteredPosts.map((post) => (
            <article className="info-card" key={post.id}>
              <span className="chip">{teluguAuthorMap[post.userId] || `User ${post.userId}`}</span>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default FakePostList;
