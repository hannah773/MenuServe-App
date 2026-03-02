export default function Badge({ label = 'Unavailable', icon = null, variant = 'default' }) {
  const variants = {
    default: 'bg-gray-200 text-gray-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
  };

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold ${variants[variant]}`}>
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
}
