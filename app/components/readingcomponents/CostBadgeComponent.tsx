// Import React
import React from 'react';
import { Badge } from "@/components/ui/badge";

interface CostBadgeComponentProps {
  cost: number;
  coins: number;
}

const CostBadgeComponent: React.FC<CostBadgeComponentProps> = ({ cost, coins }) => {
  const badgeContent = cost === 0 ? 'Free!' : `${cost}cr`;
  const badgeColor = coins >= cost ? 'bg-green-600' : 'bg-yellow-200';
  const textColor = coins >= cost ? 'text-white' : 'text-black';

  // Render the Badge component with dynamic content
  return (
    <Badge className={`badge ${badgeColor} ${textColor} ml-1`}>{badgeContent}</Badge>
  );
};

export default CostBadgeComponent;
