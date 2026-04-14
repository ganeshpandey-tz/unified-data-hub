import React, { useState } from 'react';

// Define interfaces for type safety
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// This component demonstrates:
// - Interface definitions
// - Array state management
// - Form handling with TypeScript
// - Conditional rendering

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Learn React basics', completed: true },
    { id: 2, text: 'Learn TypeScript with React', completed: false },
    { id: 3, text: 'Build a project', completed: false }
  ]);
  const [inputValue, setInputValue] = useState<string>('');

  const addTodo = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false
      };
      setTodos(prev => [...prev, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id: number): void => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number): void => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <div className="card">
      <h2>Todo List Component</h2>
      <p>This demonstrates interfaces, array state, and form handling.</p>

      <form onSubmit={addTodo} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
          style={{ 
            padding: '8px', 
            marginRight: '10px', 
            border: '1px solid #ddd', 
            borderRadius: '4px',
            width: '300px'
          }}
        />
        <button type="submit" className="button">
          Add Todo
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px',
              margin: '5px 0',
              backgroundColor: todo.completed ? '#d4edda' : '#fff',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              style={{ marginRight: '10px' }}
            />
            <span 
              style={{ 
                flex: 1, 
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#6c757d' : 'inherit'
              }}
            >
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{
                background: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <strong>Learning points:</strong>
        <ul>
          <li>Interface definition for Todo type</li>
          <li>Array state management with Todo[]</li>
          <li>Form event handling with React.FormEvent</li>
          <li>Input change events with React.ChangeEvent</li>
          <li>Conditional rendering and styling</li>
          <li>Array methods: map, filter, spread operator</li>
        </ul>
      </div>
    </div>
  );
};

export default TodoList;