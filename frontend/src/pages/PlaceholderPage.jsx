import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] text-brand-muted bg-white rounded-2xl border border-brand-border shadow-sm">
    <Construction size={64} className="text-brand-primary mb-4 opacity-50" />
    <h2 className="text-2xl font-bold text-brand-text mb-2">{title}</h2>
    <p>This module is currently under construction for the next phase.</p>
  </div>
);

export default PlaceholderPage;