export default function NavBar({ title = 'Title', onBackClick }) {
  return (
    <div style={{ backgroundColor: '#181819', display: 'flex', gap: '16px', height: '56px', alignItems: 'center', padding: '16px', width: '100%', boxSizing: 'border-box' }}>
      <button
        onClick={onBackClick}
        aria-label="Go back"
        style={{ flexShrink: 0, width: '24px', height: '24px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <img src="/images/Arrow.svg" alt="Back" style={{ width: '24px', height: '24px' }} />
      </button>
      <h1 style={{ flex: 1, textAlign: 'center', fontFamily: 'Manrope, sans-serif', fontWeight: 'bold', fontSize: '18px', lineHeight: '22px', color: '#ffffff', margin: 0 }}>{title}</h1>
      <div style={{ flexShrink: 0, width: '24px', height: '24px' }} />
    </div>
  );
}
