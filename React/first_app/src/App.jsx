import React from 'react';
import Counter from './Counter';
import ToggleParagraph from './Para';
import ToggleComponents from './ToggleComponents';

const App = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Counter App</h1>
      <Counter initialValue={5} />

      <h1>Toggle Paragraph Example</h1>
      <ToggleParagraph />

       <h1>Toggle Between Two Components</h1>
      <ToggleComponents />
    </div>
  );
};

export default App;
