import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Package,
  Bell,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';

const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Low Stock Alert: Laptops',
    message: 'Stock level for Dell Inspiron 15 is below threshold (12 units remaining)',
    time: '2 hours ago',
    icon: Package,
    action: 'Reorder Now',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Sales Drop: Mumbai Branch',
    message: 'Daily sales dropped by 18% compared to last week average',
    time: '4 hours ago',
    icon: TrendingDown,
    action: 'View Details',
  },
  {
    id: 3,
    type: 'success',
    title: 'High Demand: Smart Watches',
    message: 'Smart Watch sales exceeded predictions by 45% this week',
    time: '6 hours ago',
    icon: TrendingUp,
    action: 'Analyze Trend',
  },
  {
    id: 4,
    type: 'critical',
    title: 'Profit Margin Alert',
    message: 'Television category profit margin fell below 15% threshold',
    time: '8 hours ago',
    icon: AlertTriangle,
    action: 'Review Pricing',
  },
  {
    id: 5,
    type: 'warning',
    title: 'Inventory Mismatch',
    message: 'Physical count differs from system records for Air Conditioners',
    time: '12 hours ago',
    icon: XCircle,
    action: 'Reconcile',
  },
  {
    id: 6,
    type: 'info',
    title: 'Demand Forecast Updated',
    message: 'AI model updated demand predictions for next quarter',
    time: '1 day ago',
    icon: Bell,
    action: 'View Forecast',
  },
  {
    id: 7,
    type: 'success',
    title: 'Target Achieved: Delhi NCR',
    message: 'Monthly sales target exceeded by 12% for Delhi NCR branch',
    time: '1 day ago',
    icon: CheckCircle,
    action: 'View Report',
  },
  {
    id: 8,
    type: 'warning',
    title: 'Seasonal Demand Shift',
    message: 'Air Cooler demand expected to rise by 200% next month',
    time: '2 days ago',
    icon: Clock,
    action: 'Plan Inventory',
  },
];

const alertStyles = {
  critical: {
    bg: 'bg-destructive/10',
    border: 'border-destructive/20',
    icon: 'text-destructive',
    badge: 'bg-destructive text-destructive-foreground',
  },
  warning: {
    bg: 'bg-warning/10',
    border: 'border-warning/20',
    icon: 'text-warning',
    badge: 'bg-warning text-warning-foreground',
  },
  success: {
    bg: 'bg-success/10',
    border: 'border-success/20',
    icon: 'text-success',
    badge: 'bg-success text-success-foreground',
  },
  info: {
    bg: 'bg-primary/10',
    border: 'border-primary/20',
    icon: 'text-primary',
    badge: 'bg-primary text-primary-foreground',
  },
};

const alertStats = [
  { label: 'Critical', count: 2, color: 'bg-destructive' },
  { label: 'Warning', count: 3, color: 'bg-warning' },
  { label: 'Success', count: 2, color: 'bg-success' },
  { label: 'Info', count: 1, color: 'bg-primary' },
];

const Alerts = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="font-display text-3xl font-bold mb-2">Alerts & Notifications</h1>
        <p className="text-muted-foreground">Monitor important updates and take action</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {alertStats.map((stat, i) => (
          <Card 
            key={stat.label} 
            className="border-0 shadow-sm animate-fade-in"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <span className="text-xl font-bold text-white">{stat.count}</span>
              </div>
              <div>
                <p className="text-2xl font-display font-bold">{stat.count}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alerts List */}
      <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-display">Recent Alerts</CardTitle>
          <Button variant="outline" size="sm">
            Mark All as Read
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {alerts.map((alert, i) => {
              const style = alertStyles[alert.type as keyof typeof alertStyles];
              return (
                <div 
                  key={alert.id} 
                  className={`p-5 hover:bg-muted/30 transition-colors animate-fade-in`}
                  style={{ animationDelay: `${0.25 + i * 0.05}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${style.bg} ${style.border} border flex items-center justify-center flex-shrink-0`}>
                      <alert.icon className={`w-6 h-6 ${style.icon}`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <h3 className="font-semibold text-foreground">{alert.title}</h3>
                        <Badge className={`${style.badge} flex-shrink-0`}>
                          {alert.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{alert.time}</span>
                        <Button variant="ghost" size="sm" className="h-8 text-primary hover:text-primary">
                          {alert.action}
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default Alerts;
