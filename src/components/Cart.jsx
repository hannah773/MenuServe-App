import { useState } from 'react';
import Button from './Button';
import QuantityStepper from './QuantityStepper';
import NavBar from './NavBar';
import SectionDivider from './SectionDivider';
import Icon from './Icon';
import SizeModal from './SizeModal';

const imageUrls = [
  '/images/_055.jpg',
  '/images/_109.jpg',
  '/images/93816e6d-0a88-4883-aa3b-4e7c8fb67116 copy.jpg',
  '/images/aa9aeea3-c0f2-4939-98ad-ca34a67782b6 copy.jpg',
  '/images/f27695b1-2cae-4946-8556-40823c13ed7d (1) copy.jpg',
];

const colors = {
  surfaceBg: '#ffffff',
  surfaceInverted: '#181819',
  surfaceBright: '#f0f0f0',
  foregroundDefault: '#181819',
  foregroundInverted: '#ffffff',
  foregroundSubtle: '#37363b',
  borderDefault: '#e3e3e3',
  borderSubtle: '#f8f8f8',
  interactiveSurface: '#f0f0f0',
  success: '#16a34a',
  successDark: '#15803d',
};

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: 'Grilled Haloumi Fingers',
      modifiers: 'Extra prosciutto',
      priceNum: 14.00,
      quantity: 1,
    },
    {
      id: 2,
      title: 'Negroni',
      modifiers: '',
      priceNum: 16.00,
      quantity: 1,
    },
    {
      id: 3,
      title: 'Asahi Schooner',
      modifier1: 'Size',
      modifier1Value: 'Schooner',
      priceNum: 12.00,
      quantity: 1,
      size: 'Schooner',
    },
  ]);

  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [selectedItemForSize, setSelectedItemForSize] = useState(null);
  const [upsellApproach, setUpsellApproach] = useState('bottomSheet'); // 'bottomSheet', 'banner', or 'noUpsells'
  const [showCarousel, setShowCarousel] = useState(true); // Toggle carousel visibility

  const upsellItems = [
    { id: 106, name: 'Watermelon Highball', priceNum: 24.00, image: imageUrls[0], unavailable: false },
    { id: 107, name: 'Mojito', priceNum: 14.80, image: imageUrls[1], unavailable: false },
    { id: 108, name: 'Crispy Fries', priceNum: 12.00, image: imageUrls[2], unavailable: false },
    { id: 109, name: 'Chicken Tenders', priceNum: 16.50, image: imageUrls[3], unavailable: false },
  ];

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      // Remove item from cart if quantity reaches 0
      setCartItems(cartItems.filter(item => item.id !== id));
    } else {
      // Update quantity if greater than 0
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const handleAddToCart = (upsellItem) => {
    // Check if item already exists in cart
    const existingItem = cartItems.find(item => item.id === upsellItem.id);

    if (existingItem) {
      // If exists, increment quantity
      handleQuantityChange(upsellItem.id, existingItem.quantity + 1);
    } else {
      // If doesn't exist, add new item
      setCartItems([
        ...cartItems,
        {
          id: upsellItem.id,
          title: upsellItem.name,
          modifiers: '',
          priceNum: upsellItem.priceNum,
          quantity: 1,
        },
      ]);
    }
  };

  const handleOpenSizeModal = (item) => {
    setSelectedItemForSize(item);
    setSizeModalOpen(true);
  };

  const handleConfirmSize = (selectedSize, quantity) => {
    if (!selectedItemForSize) return;

    const sizeMap = {
      'Pot': { price: 8.00, title: 'Asahi Pot' },
      'Schooner': { price: 12.00, title: 'Asahi Schooner' },
      'Pint': { price: 16.00, title: 'Asahi Pint' },
      'Pitcher': { price: 28.00, title: 'Asahi Pitcher' },
    };

    const sizeInfo = sizeMap[selectedSize];

    setCartItems(cartItems.map(item => {
      if (item.id === selectedItemForSize.id) {
        return {
          ...item,
          title: sizeInfo.title,
          size: selectedSize,
          modifier1Value: selectedSize,
          priceNum: sizeInfo.price,
          quantity: quantity,
        };
      }
      return item;
    }));
  };

  // Calculate subtotal from cart items
  const subtotal = cartItems.reduce((sum, item) => sum + (item.priceNum * item.quantity), 0);
  const serviceCharge = Math.round(subtotal * 0.10 * 100) / 100; // 10% service charge, rounded to 2 decimals
  const total = subtotal + serviceCharge;

  return (
    <div style={{ backgroundColor: colors.surfaceBg, width: '430px', display: 'flex', flexDirection: 'column', minHeight: '932px' }}>
      {/* Prototype Toggle (Above Status Bar) */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', paddingTop: '12px', paddingBottom: '12px', paddingLeft: '16px', paddingRight: '16px', backgroundColor: colors.surfaceBg, borderBottom: `1px solid ${colors.borderDefault}`, flexWrap: 'wrap' }}>
        <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: colors.foregroundSubtle, margin: 0 }}>Upsell approach:</p>
        <button
          onClick={() => setUpsellApproach('bottomSheet')}
          style={{
            padding: '4px 12px',
            fontSize: '12px',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: upsellApproach === 'bottomSheet' ? 'bold' : '500',
            backgroundColor: upsellApproach === 'bottomSheet' ? colors.success : colors.surfaceBright,
            color: upsellApproach === 'bottomSheet' ? '#ffffff' : colors.foregroundDefault,
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Bottom Sheet
        </button>
        <button
          onClick={() => setUpsellApproach('banner')}
          style={{
            padding: '4px 12px',
            fontSize: '12px',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: upsellApproach === 'banner' ? 'bold' : '500',
            backgroundColor: upsellApproach === 'banner' ? colors.success : colors.surfaceBright,
            color: upsellApproach === 'banner' ? '#ffffff' : colors.foregroundDefault,
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          Banner
        </button>
        <button
          onClick={() => setUpsellApproach('noUpsells')}
          style={{
            padding: '4px 12px',
            fontSize: '12px',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: upsellApproach === 'noUpsells' ? 'bold' : '500',
            backgroundColor: upsellApproach === 'noUpsells' ? colors.success : colors.surfaceBright,
            color: upsellApproach === 'noUpsells' ? '#ffffff' : colors.foregroundDefault,
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          No Upsells
        </button>

        {/* Carousel Toggle - Right side */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '12px', color: colors.foregroundSubtle, margin: 0 }}>Carousel:</p>
          <button
            onClick={() => setShowCarousel(!showCarousel)}
            style={{
              padding: '4px 12px',
              fontSize: '12px',
              fontFamily: 'Manrope, sans-serif',
              fontWeight: showCarousel ? 'bold' : '500',
              backgroundColor: showCarousel ? colors.success : colors.surfaceBright,
              color: showCarousel ? '#ffffff' : colors.foregroundDefault,
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {showCarousel ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      {/* Status Bar */}
      <div style={{ height: '54px', paddingLeft: '16px', paddingRight: '16px', backgroundColor: colors.surfaceInverted, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: colors.foregroundInverted, fontFamily: 'Manrope, sans-serif', fontSize: '17px', fontWeight: '600' }}>
        <span>9:41</span>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <img src="/images/Wifi.svg" alt="Wifi" style={{ width: '16px', height: '16px' }} />
          <img src="/images/Cellular Connection.svg" alt="Cellular" style={{ width: '16px', height: '16px' }} />
          <img src="/images/Battery.svg" alt="Battery" style={{ width: '16px', height: '16px' }} />
        </div>
      </div>

      {/* NavBar */}
      <NavBar title="Dine in" />

      {/* Scrollable Content */}
      <div style={{ flex: '1', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {/* Table Selector */}
        <div style={{ borderBottom: `1px solid ${colors.borderDefault}`, display: 'flex', gap: '16px', alignItems: 'center', paddingLeft: '16px', paddingRight: '16px', paddingTop: '12px', paddingBottom: '12px', height: 'auto', backgroundColor: colors.surfaceBg }}>
          <p style={{ flex: 1, fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '16px', lineHeight: '20px', color: colors.foregroundDefault }}>Table number</p>
          <Button size="small" variant="secondary">Table 12</Button>
        </div>

        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', alignItems: 'flex-end', padding: '16px', backgroundColor: colors.surfaceBg }}>
          {cartItems.map((item, idx) => (
            <div key={item.id} style={{ width: '100%', display: 'flex', flexDirection: 'column', marginBottom: '16px' }}>
              {/* Item Row */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', gap: '12px' }}>
                {/* Details section */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '700', fontSize: '16px', lineHeight: '20px', color: colors.foregroundDefault, margin: 0 }}>{item.title}</h3>
                  {!item.modifier1 && item.modifiers && (
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '14px', lineHeight: '20px', color: colors.foregroundSubtle, margin: 0 }}>{item.modifiers}</p>
                  )}
                  <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundSubtle, margin: 0, whiteSpace: 'nowrap' }}>${item.priceNum.toFixed(2)}</p>
                </div>

                {/* Quantity Stepper */}
                <QuantityStepper
                  initialValue={item.quantity}
                  onChange={(qty) => handleQuantityChange(item.id, qty)}
                />
              </div>

              {/* View Sizes Link - Below item */}
              {item.id === 3 && upsellApproach === 'bottomSheet' && (
                <button
                  onClick={() => handleOpenSizeModal(item)}
                  style={{
                    padding: '0',
                    backgroundColor: 'transparent',
                    border: 'none',
                    fontSize: '14px',
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: '500',
                    color: colors.success,
                    cursor: 'pointer',
                    textDecoration: 'none',
                    transition: 'opacity 0.2s',
                    marginTop: '4px',
                    textAlign: 'left',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                >
                  Upgrade size
                </button>
              )}

              {/* Banner Approach - Upgrade to Pint */}
              {item.id === 3 && upsellApproach === 'banner' && item.size !== 'Pint' && item.size !== 'Pitcher' && (
                <div style={{ backgroundColor: colors.interactiveSurface, padding: '12px 16px', marginTop: '8px', marginLeft: '0', marginRight: '0', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button
                    onClick={() => {
                      // Instantly upgrade to Pint size (no modal)
                      setCartItems(cartItems.map(cartItem =>
                        cartItem.id === item.id
                          ? {
                              ...cartItem,
                              title: 'Asahi Pint',
                              size: 'Pint',
                              modifier1Value: 'Pint',
                              priceNum: 16.00,
                            }
                          : cartItem
                      ));
                    }}
                    style={{
                      padding: '0',
                      fontSize: '14px',
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: '500',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderRadius: '0',
                      cursor: 'pointer',
                      color: colors.foregroundDefault,
                      transition: 'color 0.2s',
                      textAlign: 'left',
                      whiteSpace: 'normal',
                      textDecoration: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.foregroundSubtle;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.foregroundDefault;
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img src="/images/ArrowUp.svg" alt="Upgrade" style={{ width: '16px', height: '16px', flexShrink: 0 }} />
                      <span>Upgrade to a pint?</span>
                    </div>
                    <span>+$4.00</span>
                  </button>
                </div>
              )}

              {/* Banner Approach - Upgrade to Pitcher */}
              {item.id === 3 && upsellApproach === 'banner' && item.size === 'Pint' && (
                <div style={{ backgroundColor: colors.interactiveSurface, padding: '12px 16px', marginTop: '8px', marginLeft: '0', marginRight: '0', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button
                    onClick={() => {
                      // Instantly upgrade to Pitcher size (no modal)
                      setCartItems(cartItems.map(cartItem =>
                        cartItem.id === item.id
                          ? {
                              ...cartItem,
                              title: 'Asahi Pitcher',
                              size: 'Pitcher',
                              modifier1Value: 'Pitcher',
                              priceNum: 28.00,
                            }
                          : cartItem
                      ));
                    }}
                    style={{
                      padding: '0',
                      fontSize: '14px',
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: '500',
                      backgroundColor: 'transparent',
                      border: 'none',
                      borderRadius: '0',
                      cursor: 'pointer',
                      color: colors.foregroundDefault,
                      transition: 'color 0.2s',
                      textAlign: 'left',
                      whiteSpace: 'normal',
                      textDecoration: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = colors.foregroundSubtle;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.foregroundDefault;
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img src="/images/ArrowUp.svg" alt="Upgrade" style={{ width: '16px', height: '16px', flexShrink: 0 }} />
                      <span>Make it a pitcher?</span>
                    </div>
                    <span>+$12.00</span>
                  </button>
                </div>
              )}
            </div>
          ))}
          <Button variant="secondary" size="small">+ Add items</Button>
        </div>

        {/* Upsells Section - Show carousel independently of upsell approach when carousel toggle is on */}
        {showCarousel && (
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <SectionDivider />

          <div style={{ padding: '12px 16px', backgroundColor: colors.surfaceBg }}>
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '16px', lineHeight: '20px', color: colors.foregroundDefault, margin: 0 }}>Frequently Ordered with</h2>
          </div>

          {/* Carousel */}
          <div style={{ padding: '0 16px', overflowX: 'auto', backgroundColor: colors.surfaceBg }}>
            <div style={{ display: 'flex', gap: '12px', paddingBottom: '16px' }}>
              {upsellItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
                  {/* Image Container with Button Overlay */}
                  <div style={{ position: 'relative', width: '96px', height: '96px', borderRadius: '8px', border: `1px solid ${colors.borderSubtle}`, overflow: 'hidden', backgroundColor: colors.surfaceBright }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {/* Plus Button Overlay */}
                    <button
                      onClick={() => handleAddToCart(item)}
                      style={{
                        position: 'absolute',
                        bottom: '4px',
                        right: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: colors.surfaceBright,
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.borderDefault}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.surfaceBright}
                    >
                      <img src="/images/plus.svg" alt="Add" style={{ width: '16px', height: '16px' }} />
                    </button>
                  </div>

                  {/* Details */}
                  <div style={{ width: '96px' }}>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '14px', lineHeight: '18px', color: colors.foregroundDefault, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '14px', lineHeight: '20px', color: colors.foregroundDefault, margin: 0 }}>${item.priceNum.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SectionDivider />
        </div>
        )}

        {!showCarousel && (
          <div style={{ borderTop: `1px solid ${colors.borderDefault}`, marginLeft: '16px', marginRight: '16px' }} />
        )}

        {/* Action Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: colors.surfaceBg, paddingBottom: '16px', paddingLeft: '16px', paddingRight: '16px' }}>
          <div style={{ borderBottom: `1px solid ${colors.borderDefault}`, display: 'flex', gap: '16px', alignItems: 'center', paddingLeft: '16px', paddingRight: '16px', paddingTop: '20px', paddingBottom: '20px' }}>
            <img src="/images/Icon.svg" alt="Voucher" style={{ width: '24px', height: '24px', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault, margin: 0 }}>Add voucher or discount code</p>
            </div>
            <img src="/images/Arrowright.svg" alt="Go" style={{ width: '24px', height: '24px', flexShrink: 0 }} />
          </div>

          <div style={{ borderBottom: `1px solid ${colors.borderDefault}`, display: 'flex', gap: '16px', alignItems: 'center', paddingLeft: '16px', paddingRight: '16px', paddingTop: '20px', paddingBottom: '20px' }}>
            <img src="/images/edit.svg" alt="Edit" style={{ width: '24px', height: '24px', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault, margin: 0 }}>Add a note to your order</p>
            </div>
            <img src="/images/Arrowright.svg" alt="Go" style={{ width: '24px', height: '24px', flexShrink: 0 }} />
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', backgroundColor: colors.borderDefault }} />

        {/* Line Items (Subtotal, Service Charge) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px', backgroundColor: colors.surfaceBg }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ flex: 1, fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault }}>Subtotal</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault, whiteSpace: 'nowrap' }}>${subtotal.toFixed(2)}</div>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ flex: 1, fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault }}>Service charge</div>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: '500', fontSize: '16px', lineHeight: '22px', color: colors.foregroundDefault, whiteSpace: 'nowrap' }}>${serviceCharge.toFixed(2)}</div>
          </div>
        </div>

        {/* Total */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', paddingLeft: '16px', paddingRight: '16px', paddingTop: '0px', paddingBottom: '0px', fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '18px', lineHeight: '22px', color: colors.foregroundDefault }}>
          <div style={{ whiteSpace: 'nowrap' }}>Total</div>
          <div style={{ flex: 1, textAlign: 'right' }}>${total.toFixed(2)}</div>
        </div>

        {/* Continue Button */}
        <div style={{ padding: '16px', backgroundColor: colors.surfaceBg }}>
          <Button variant="primary">Continue</Button>
        </div>

        {/* iOS Safari Address Bar */}
        <div style={{ height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: `1px solid ${colors.borderDefault}`, backgroundColor: colors.surfaceBright, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            <span style={{ fontSize: '12.66px', fontFamily: '"SF Pro Display", sans-serif', color: colors.foregroundDefault }}>meandu.com</span>
            <span style={{ fontSize: '12px', color: colors.foregroundDefault }}>✓</span>
          </div>
        </div>
      </div>

      {/* Size Modal */}
      <SizeModal
        isOpen={sizeModalOpen}
        item={selectedItemForSize}
        onClose={() => setSizeModalOpen(false)}
        onConfirm={handleConfirmSize}
        colors={colors}
      />
    </div>
  );
}
