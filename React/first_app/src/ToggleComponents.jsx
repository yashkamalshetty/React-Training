import React, { useState } from 'react';
import ComponentA from './ComponentA';
import ComponentB from './ComponentB';

const ToggleComponents = () => {
  const [showA, setShowA] = useState(true);

  const toggleComponent = () => {
    setShowA(prev => !prev);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <button onClick={toggleComponent}>
        {showA ? 'Show Component B' : 'Show Component A'}
      </button>

      <div style={{ marginTop: '20px' }}>
        {showA ? <ComponentA /> : <ComponentB />}
      </div>
    </div>
  );
};

export default ToggleComponents;
