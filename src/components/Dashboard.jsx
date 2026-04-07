import React, { useState } from 'react';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';

const views = {
  home: 'home',
  localUsers: 'localUsers',
  usersApi: 'usersApi',
  fakePosts: 'fakePosts',
};

function Dashboard() {
  const [activeView, setActiveView] = useState(views.home);
  let currentView = (
    <section className="panel hero-panel">
      <span className="eyebrow">React API Integration</span>
      <h1>News Portal Dashboard</h1>
      <p className="hero-copy">
        Explore local JSON data, remote user data, and post data from a fake API through
        simple navigation links.
      </p>

      <div className="nav-grid">
        <button type="button" className="nav-card" onClick={() => setActiveView(views.localUsers)}>
          <span>Local Users</span>
          <small>Load data from public/users.json using fetch()</small>
        </button>

        <button type="button" className="nav-card" onClick={() => setActiveView(views.usersApi)}>
          <span>Users API</span>
          <small>Fetch users from JSONPlaceholder with loading and error states</small>
        </button>

        <button type="button" className="nav-card" onClick={() => setActiveView(views.fakePosts)}>
          <span>Fake API Posts</span>
          <small>Use axios, refresh data, and filter posts by user</small>
        </button>
      </div>
    </section>
  );

  if (activeView === views.localUsers) {
    currentView = <LocalUserList onBack={() => setActiveView(views.home)} />;
  } else if (activeView === views.usersApi) {
    currentView = <UserList onBack={() => setActiveView(views.home)} />;
  } else if (activeView === views.fakePosts) {
    currentView = <FakePostList onBack={() => setActiveView(views.home)} />;
  }

  return (
    <main className="app-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />
      <div className="content-wrap">{currentView}</div>
    </main>
  );
}

export default Dashboard;
