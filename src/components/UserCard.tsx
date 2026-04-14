import React, { useState, useEffect } from 'react';

// Define User interface
interface User {
  id: number;
  name: string;
  age: number;
  email: string;
  avatar?: string;
}

// Define form data interface
interface UserFormData {
  name: string;
  age: string; // String for form input
  email: string;
  avatar: string;
}

// Define component modes
type ViewMode = 'list' | 'add' | 'edit';

// This component demonstrates:
// - Complex state management with multiple useState hooks
// - useEffect for data persistence
// - CRUD operations (Create, Read, Update, Delete)
// - Form handling with TypeScript
// - Conditional rendering based on application state

const UserCard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'John Doe',
      age: 30,
      email: 'john@example.com',
      avatar: 'https://via.placeholder.com/100x100?text=JD'
    },
    {
      id: 2,
      name: 'Jane Smith',
      age: 25,
      email: 'jane@example.com',
      avatar: 'https://via.placeholder.com/100x100?text=JS'
    }
  ]);
  
  const [currentMode, setCurrentMode] = useState<ViewMode>('list');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    age: '',
    email: '',
    avatar: ''
  });

  // Load users from localStorage on component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('userCardUsers');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
  }, []);

  // Save users to localStorage whenever users state changes
  useEffect(() => {
    localStorage.setItem('userCardUsers', JSON.stringify(users));
  }, [users]);

  const resetForm = (): void => {
    setFormData({
      name: '',
      age: '',
      email: '',
      avatar: ''
    });
  };

  const handleAddUser = (): void => {
    resetForm();
    setCurrentMode('add');
  };

  const handleEditUser = (user: User): void => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      age: user.age.toString(),
      email: user.email,
      avatar: user.avatar || ''
    });
    setCurrentMode('edit');
  };

  const handleDeleteUser = (id: number): void => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(user => user.id !== id));
    }
  };

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.age.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const ageNumber = parseInt(formData.age);
    if (isNaN(ageNumber) || ageNumber < 0 || ageNumber > 120) {
      alert('Please enter a valid age (0-120)');
      return;
    }

    if (currentMode === 'add') {
      const newUser: User = {
        id: Date.now(),
        name: formData.name.trim(),
        age: ageNumber,
        email: formData.email.trim(),
        avatar: formData.avatar.trim() || `https://via.placeholder.com/100x100?text=${formData.name.charAt(0).toUpperCase()}`
      };
      setUsers(prev => [...prev, newUser]);
    } else if (currentMode === 'edit' && editingUser) {
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id 
          ? {
              ...user,
              name: formData.name.trim(),
              age: ageNumber,
              email: formData.email.trim(),
              avatar: formData.avatar.trim() || user.avatar
            }
          : user
      ));
    }

    setCurrentMode('list');
    resetForm();
    setEditingUser(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCancel = (): void => {
    setCurrentMode('list');
    resetForm();
    setEditingUser(null);
  };

  const renderUserList = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>User Management ({users.length} users)</h3>
        <button 
          className="button" 
          onClick={handleAddUser}
          style={{ backgroundColor: '#28a745', color: 'white' }}
        >
          Add New User
        </button>
      </div>

      {users.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
          No users found. Click "Add New User" to create your first user.
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {users.map(user => {
            const isAdult = user.age >= 18;
            return (
              <div 
                key={user.id}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '15px',
                  padding: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  backgroundColor: '#f8f9fa'
                }}
              >
                <img 
                  src={user.avatar || 'https://via.placeholder.com/80x80?text=User'} 
                  alt={`${user.name}'s avatar`}
                  style={{ 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
                
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#333' }}>
                    {user.name}
                  </h4>
                  <p style={{ margin: '2px 0', color: '#666', fontSize: '0.9em' }}>
                    <strong>Age:</strong> {user.age} years old {isAdult ? '(Adult)' : '(Minor)'}
                  </p>
                  <p style={{ margin: '2px 0', color: '#666', fontSize: '0.9em' }}>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <span style={{ 
                    marginTop: '5px',
                    padding: '3px 8px',
                    borderRadius: '15px',
                    backgroundColor: isAdult ? '#28a745' : '#ffc107',
                    color: isAdult ? 'white' : '#333',
                    fontSize: '0.8em',
                    display: 'inline-block'
                  }}>
                    {isAdult ? 'Adult' : 'Minor'}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button 
                    className="button" 
                    onClick={() => handleEditUser(user)}
                    style={{ backgroundColor: '#007bff', color: 'white', padding: '5px 10px', fontSize: '0.85em' }}
                  >
                    Edit
                  </button>
                  <button 
                    className="button" 
                    onClick={() => handleDeleteUser(user.id)}
                    style={{ backgroundColor: '#dc3545', color: 'white', padding: '5px 10px', fontSize: '0.85em' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderUserForm = () => (
    <div>
      <h3>{currentMode === 'add' ? 'Add New User' : `Edit User: ${editingUser?.name}`}</h3>
      
      <form onSubmit={handleSubmitForm} style={{ maxWidth: '400px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            placeholder="Enter full name"
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Age *
          </label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleInputChange}
            required
            min="0"
            max="120"
            placeholder="Enter age"
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="Enter email address"
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Avatar URL (Optional)
          </label>
          <input
            type="url"
            name="avatar"
            value={formData.avatar}
            onChange={handleInputChange}
            placeholder="Enter image URL"
            style={{ 
              width: '100%', 
              padding: '8px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: '14px'
            }}
          />
          <small style={{ color: '#666', fontSize: '0.85em' }}>
            Leave empty to use default avatar
          </small>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            className="button"
            style={{ backgroundColor: '#28a745', color: 'white' }}
          >
            {currentMode === 'add' ? 'Add User' : 'Update User'}
          </button>
          <button 
            type="button" 
            className="button" 
            onClick={handleCancel}
            style={{ backgroundColor: '#6c757d', color: 'white' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="card">
      <h2>User Management System</h2>
      <p>This demonstrates CRUD operations, form handling, and local storage persistence.</p>
      
      {currentMode === 'list' ? renderUserList() : renderUserForm()}

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
        <strong>Learning points demonstrated:</strong>
        <ul style={{ marginBottom: 0 }}>
          <li><strong>useState:</strong> Managing complex state (users array, form data, UI mode)</li>
          <li><strong>useEffect:</strong> Data persistence with localStorage</li>
          <li><strong>CRUD Operations:</strong> Create, Read, Update, Delete users</li>
          <li><strong>Form Handling:</strong> Controlled inputs with TypeScript</li>
          <li><strong>Conditional Rendering:</strong> Different views based on application state</li>
          <li><strong>Event Handling:</strong> Form submission, button clicks with proper typing</li>
          <li><strong>Data Validation:</strong> Form validation and error handling</li>
          <li><strong>Local Storage:</strong> Persisting data between sessions</li>
        </ul>
      </div>
    </div>
  );
};

export default UserCard;