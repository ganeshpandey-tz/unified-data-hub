import React, { useState } from 'react';

// This component demonstrates:
// - useState hook with TypeScript
// - Event handling with types
// - Basic state management

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => {
    setCount(prev => prev + 1);
  };

  const decrement = (): void => {
    setCount(prev => prev - 1);
  };

  const reset = (): void => {
    setCount(0);
  };

  return (
    <div className="card">
      <h2>Counter Component</h2>
      <p>This demonstrates useState hook with TypeScript types.</p>
      
      <div style={{ fontSize: '2em', margin: '20px 0' }}>
        Count: {count}
      </div>
      
      <div>
        <button className="button" onClick={increment}>
          Increment (+)
        </button>
        <button className="button" onClick={decrement}>
          Decrement (-)
        </button>
        <button className="button" onClick={reset}>
          Reset
        </button>
      </div>
      
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
        <strong>Learning points:</strong>
        <ul>
          <li>useState hook with explicit type annotation: useState&lt;number&gt;(0)</li>
          <li>Event handler functions with return type void</li>
          <li>State update with previous value using callback</li>
        </ul>
      </div>
    </div>
  );
};

export default Counter;