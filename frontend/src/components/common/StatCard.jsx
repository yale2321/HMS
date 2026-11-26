const StatCard = ({ title, value, icon: Icon, iconColor }) => (
  <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm flex justify-between items-start">
    <div>
      <p className="text-brand-muted text-sm mb-1">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${iconColor}`}><Icon size={24}/></div>
  </div>
);
export default StatCard;