import React, { useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import { User } from '../../../types/user.types';
import UserPosts from './UserPosts';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import './UserList.css';

const UserList: React.FC = () => {
  const { data: users, isLoading, error, refetch } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users?.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <Loader fullScreen />;
  if (error) return <ErrorMessage message="Failed to load users" retry={() => refetch()} />;

  return (
    <div className="users-page">
      <div className="page-header">
        <h1 className="page-title">👥 Users Management</h1>
        <p className="page-description">Browse users and explore their posts and comments</p>
      </div>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search users by name, email, or username..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="users-grid">
        {filteredUsers?.map((user) => (
          <div
            key={user.id}
            className={`user-card ${selectedUser?.id === user.id ? 'selected' : ''}`}
            onClick={() => setSelectedUser(selectedUser?.id === user.id ? null : user)}
          >
            <div className="user-avatar-placeholder">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-info-section">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">✉️ {user.email}</p>
              <p className="user-company">🏢 {user.company.name}</p>
              <p className="user-location">📍 {user.address.city}</p>
            </div>
            <button className="view-posts-btn">
              {selectedUser?.id === user.id ? 'Hide Posts' : 'View Posts'}
            </button>
          </div>
        ))}
      </div>

      {filteredUsers?.length === 0 && (
        <div className="no-results">
          <p>No users found matching "{searchTerm}"</p>
        </div>
      )}

      {selectedUser && (
        <div className="posts-section">
          <UserPosts userId={selectedUser.id} userName={selectedUser.name} />
        </div>
      )}
    </div>
  );
};

export default UserList;
