import { useState } from 'react';
import QuantityStepper from './QuantityStepper';

export default function SizeModal({ isOpen, item, onClose, onConfirm, colors }) {
  const [selectedSize, setSelectedSize] = useState(item?.size || 'Schooner');
  const [quantity, setQuantity] = useState(1);

  const sizes = [
    { name: 'Pot', price: 8.00, base: true },
    { name: 'Schooner', price: 12.00, base: true },
    { name: 'Pint', price: 16.00, difference: '+4' },
    { name: 'Pitcher', price: 28.00, difference: '+12' },
  ];

  const currentSize = sizes.find(s => s.name === selectedSize);
  const baseSize = sizes.find(s => s.base);

  const handleConfirm = () => {
    onConfirm(selectedSize, quantity);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          zIndex: 999,
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '430px',
          backgroundColor: colors.surfaceBg,
          borderTopLeftRadius: '24px',
          borderTopRightRadius: '24px',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '90vh',
          boxShadow: '0 -2px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Header with Handle bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '12px', paddingBottom: '16px', borderBottom: `1px solid ${colors.borderDefault}` }}>
          <div
            style={{
              width: '40px',
              height: '4px',
              backgroundColor: colors.borderDefault,
              borderRadius: '2px',
              marginBottom: '12px',
            }}
          />

          {/* Title and Price */}
          <h2
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: '700',
              fontSize: '18px',
              lineHeight: '22px',
              color: colors.foregroundDefault,
              margin: '0 0 8px 0',
              textAlign: 'center',
            }}
          >
            {item?.title || 'Asahi On Tap'}
          </h2>
          <p
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: '500',
              fontSize: '16px',
              lineHeight: '20px',
              color: colors.foregroundDefault,
              margin: 0,
            }}
          >
            ${currentSize?.price.toFixed(2)}
          </p>
        </div>

        {/* Scrollable Content Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0' }}>
          {/* Size Section Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', borderBottom: `1px solid ${colors.borderDefault}` }}>
            <p
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: '700',
                fontSize: '18px',
                lineHeight: '22px',
                color: colors.foregroundDefault,
                margin: 0,
                flex: 1,
              }}
            >
              Size
            </p>
            <div
              style={{
                backgroundColor: '#cef2cb',
                color: '#247736',
                padding: '4px 8px',
                borderRadius: '6px',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: '700',
                fontSize: '12px',
                lineHeight: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <img src="/images/tick.svg" alt="Required" style={{ width: '14px', height: '14px' }} />
              <span>Required</span>
            </div>
          </div>

          {/* Size Options */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {sizes.map((size) => (
              <button
                key={size.name}
                onClick={() => setSelectedSize(size.name)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  height: '53px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: `1px solid ${colors.borderDefault}`,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.surfaceBright}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      border: `2px solid ${
                        selectedSize === size.name ? colors.success : colors.borderDefault
                      }`,
                      backgroundColor: selectedSize === size.name ? colors.success : 'transparent',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {selectedSize === size.name && (
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#ffffff',
                        }}
                      />
                    )}
                  </div>
                  <span
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: selectedSize === size.name ? '700' : '500',
                      fontSize: '14px',
                      lineHeight: '20px',
                      color: colors.foregroundDefault,
                    }}
                  >
                    {size.name}
                  </span>
                </div>
                {size.difference && (
                  <span
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: '700',
                      fontSize: '14px',
                      lineHeight: '20px',
                      color: colors.foregroundDefault,
                    }}
                  >
                    {size.difference}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Fixed Footer with Quantity and Button */}
        <div style={{ borderTop: `1px solid ${colors.borderDefault}`, padding: '16px', backgroundColor: colors.surfaceBg, display: 'flex', flexDirection: 'row', gap: '12px', flexShrink: 0, alignItems: 'center' }}>
          {/* Quantity Stepper */}
          <QuantityStepper
            initialValue={quantity}
            onChange={(qty) => setQuantity(qty)}
          />

          {/* Confirm Button */}
          <button
            onClick={handleConfirm}
            style={{
              padding: '16px 24px',
              backgroundColor: '#095D44',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              fontFamily: 'Manrope, sans-serif',
              fontWeight: '700',
              fontSize: '16px',
              lineHeight: '20px',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#063D2E')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#095D44')}
          >
            Confirm
          </button>
        </div>
      </div>
    </>
  );
}
