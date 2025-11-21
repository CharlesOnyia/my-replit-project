import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Activity } from 'lucide-react';

interface InsightCardProps {
  title: string;
  value: string | number;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
  delay?: number;
}

const InsightCard: React.FC<InsightCardProps> = ({ title, value, description, trend, delay = 0 }) => {
  return (
    <div data-aos="fade-up" data-aos-delay={delay}>
      <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-white/60 backdrop-blur-sm" data-testid={`card-insight-${title.toLowerCase().replace(/\s/g, '-')}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-2">
               <div className={`p-2 rounded-full ${
                   trend === 'up' ? 'bg-red-100 text-red-600' :
                   trend === 'down' ? 'bg-green-100 text-green-600' :
                   'bg-blue-100 text-blue-600'
               }`}>
                 {trend === 'up' && <ArrowUp className="w-4 h-4" />}
                 {trend === 'down' && <ArrowDown className="w-4 h-4" />}
                 {trend === 'neutral' && <Activity className="w-4 h-4" />}
               </div>
               <p className="text-sm font-medium text-muted-foreground">{title}</p>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{value}</h3>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InsightCard;
