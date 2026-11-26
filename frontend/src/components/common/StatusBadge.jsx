const StatusBadge = ({ status }) => {
  let styles = "bg-gray-100 text-gray-700";
  
  switch (status?.toUpperCase()) {
    case 'SCHEDULED':
    case 'PENDING':
    case 'AVAILABLE':
    case 'ACTIVE':
      styles = "bg-blue-50 text-brand-primary";
      break;
    case 'CHECKED_IN':
    case 'IN_CONSULTATION':
    case 'PROCESSING':
    case 'PARTIALLY_PAID':
      styles = "bg-amber-50 text-amber-600";
      break;
    case 'COMPLETED':
    case 'PAID':
    case 'DISPENSED':
      styles = "bg-emerald-50 text-emerald-600";
      break;
    case 'CANCELLED':
    case 'FAILED':
    case 'OCCUPIED':
    case 'OUT OF STOCK':
      styles = "bg-red-50 text-red-600";
      break;
    default:
      break;
  }

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${styles}`}>
      {status?.charAt(0) + status?.slice(1).toLowerCase()}
    </span>
  );
};

export default StatusBadge;