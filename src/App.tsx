import React, { useState } from 'react';
import { Button } from './components/Button';

function App() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div>
      <h1>Palette UX Demo</h1>
      <p>Demonstrating accessible, state-aware components.</p>

      <div style={{ marginTop: '20px' }}>
        <h2>Interactive Button</h2>
        <Button
          onClick={handleClick}
          isLoading={loading}
          data-testid="save-btn"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>Icon Button (Accessible)</h2>
        <Button aria-label="Delete item" style={{ backgroundColor: '#ef4444' }}>
          🗑️
        </Button>
      </div>
    </div>
  );
}

export default App;
