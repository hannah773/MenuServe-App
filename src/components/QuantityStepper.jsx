import { useState } from 'react';

export default function QuantityStepper({ initialValue = 1, onChange }) {
  const [quantity, setQuantity] = useState(initialValue);
  const [isDecrementHovered, setIsDecrementHovered] = useState(false);
  const [isIncrementHovered, setIsIncrementHovered] = useState(false);

  const handleDecrement = () => {
    if (quantity > 0) {
      const newValue = quantity - 1;
      setQuantity(newValue);
      onChange?.(newValue);
    }
  };

  const handleIncrement = () => {
    const newValue = quantity + 1;
    setQuantity(newValue);
    onChange?.(newValue);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e3e3e3', borderRadius: '8px', overflow: 'hidden' }}>
      <button
        onClick={handleDecrement}
        aria-label="Decrease quantity"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
          background: isDecrementHovered ? '#f0f0f0' : '#ffffff',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={() => setIsDecrementHovered(true)}
        onMouseLeave={() => setIsDecrementHovered(false)}
      >
        <img src="/images/minus.svg" alt="Decrease" style={{ width: '16px', height: '16px' }} />
      </button>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '40px', borderLeft: '1px solid #e3e3e3', borderRight: '1px solid #e3e3e3', fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '16px', color: '#181819' }}>
        {quantity}
      </div>
      <button
        onClick={handleIncrement}
        aria-label="Increase quantity"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
          background: isIncrementHovered ? '#f0f0f0' : '#ffffff',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={() => setIsIncrementHovered(true)}
        onMouseLeave={() => setIsIncrementHovered(false)}
      >
        <img src="/images/plus.svg" alt="Increase" style={{ width: '16px', height: '16px' }} />
      </button>
    </div>
  );
}
