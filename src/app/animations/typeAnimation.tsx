'use client'
import { TypeAnimation } from 'react-type-animation';

export default function TypingAnimation() {
  return (
    <div style={{
      backgroundColor: '#ffffff', // White background like Pokemon text box
      color: '#000000', // Black text
      fontFamily: 'monospace',
      padding: '1rem',
      borderRadius: '10px',
      border: '3px solid #000000', // Thick black border
      display: 'inline-block',
      fontSize: '1.2em',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' // Subtle shadow
    }}>
      <TypeAnimation
        sequence={[
         "Hello, I'm Thomas. I'm a full stack web developer."
        ]}
        wrapper="span"
        speed={50}
        style={{ display: 'inline-block' }}
        repeat={1}
      />
    </div>
  );
};

