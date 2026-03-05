import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import {
  TrendingUp,
  Package,
  MapPin,
  DollarSign,
  Bell,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

const dashboardCards = [
  {
    icon: TrendingUp,
    title: 'Day-to-Day Sales',
    description: 'Analyze daily sales vs predictions with interactive charts',
    path: '/dashboard/daily-sales',
    gradient: 'from-primary to-accent',
    stats: '+12.5%',
    statsLabel: 'vs last week',
  },
  {
    icon: Package,
    title: 'Product-wise Sales',
    description: 'View sales performance across all product categories',
    path: '/dashboard/product-sales',
    gradient: 'from-secondary to-primary',
    stats: '11',
    statsLabel: 'categories',
  },
  {
    icon: MapPin,
    title: 'Branch Demand',
    description: 'AI-powered demand prediction by location',
    path: '/dashboard/branch-demand',
    gradient: 'from-accent to-secondary',
    stats: '8',
    statsLabel: 'branches',
  },
  {
    icon: DollarSign,
    title: 'Profit & Loss',
    description: 'Track revenue, costs, and profitability trends',
    path: '/dashboard/profit-loss',
    gradient: 'from-success to-secondary',
    stats: '+₹2.4M',
    statsLabel: 'net profit',
  },
  {
    icon: Bell,
    title: 'Alerts & Notifications',
    description: 'Monitor low stock, sales drops, and warnings',
    path: '/dashboard/alerts',
    gradient: 'from-warning to-destructive',
    stats: '5',
    statsLabel: 'active alerts',
  },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      {/* Welcome Header */}
      <div className="mb-8 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <h1 className="font-display text-3xl md:text-4xl font-bold">
            Welcome, Admin 👋
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Here's what's happening with your electronics sales today.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Revenue', value: '₹12.4M', change: '+8.2%' },
          { label: 'Units Sold', value: '24,853', change: '+5.1%' },
          { label: 'Active Products', value: '156', change: '+12' },
          { label: 'Conversion Rate', value: '3.2%', change: '+0.4%' },
        ].map((stat, i) => (
          <Card key={stat.label} className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-display font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-success mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardCards.map((card, i) => (
          <Link
            key={card.path}
            to={card.path}
            className="group animate-fade-in"
            style={{ animationDelay: `${0.2 + i * 0.1}s` }}
          >
            <Card className="h-full border-0 shadow-sm hover-lift overflow-hidden">
              <CardContent className="p-6 relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold mb-2 flex items-center gap-2">
                  {card.title}
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {card.description}
                </p>

                {/* Stats */}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-display font-bold text-foreground">
                    {card.stats}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {card.statsLabel}
                  </span>
                </div>

                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
