import React, { useState } from 'react';

const ToggleParagraph = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleParagraph = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <button onClick={toggleParagraph}>
        {isVisible ? 'Hide' : 'Show'} Paragraph
      </button>

      {isVisible && <p>This is the paragraph that toggles visibility.</p>}
    </div>
  );
};

export default ToggleParagraph;
