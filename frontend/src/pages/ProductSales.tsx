import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Smartphone,
  Refrigerator,
  WashingMachine,
  Laptop,
  Tv,
  Wind,
  Microwave,
  Watch,
  Fan,
  Snowflake,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const products = [
  { name: 'Mobiles', icon: Smartphone, sales: 245000, units: 1520, growth: 15.2 },
  { name: 'Refrigerators', icon: Refrigerator, sales: 189000, units: 420, growth: 8.5 },
  { name: 'Washing Machines', icon: WashingMachine, sales: 156000, units: 380, growth: 12.1 },
  { name: 'Laptops', icon: Laptop, sales: 312000, units: 890, growth: 22.4 },
  { name: 'Televisions', icon: Tv, sales: 178000, units: 650, growth: -3.2 },
  { name: 'Air Conditioners', icon: Wind, sales: 234000, units: 340, growth: 28.6 },
  { name: 'Microwave Ovens', icon: Microwave, sales: 67000, units: 890, growth: 5.8 },
  { name: 'Smart Watches', icon: Watch, sales: 89000, units: 2100, growth: 45.2 },
  { name: 'Smart Fans', icon: Fan, sales: 45000, units: 1200, growth: 18.3 },
  { name: 'Air Coolers', icon: Snowflake, sales: 78000, units: 560, growth: 9.7 },
  { name: 'Inverters', icon: Zap, sales: 123000, units: 280, growth: 14.5 },
];

const chartData = products.map(p => ({ name: p.name.split(' ')[0], sales: p.sales / 1000 }));

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--secondary))',
  'hsl(var(--accent))',
  'hsl(var(--success))',
  'hsl(var(--warning))',
  'hsl(250 70% 50%)',
  'hsl(200 80% 45%)',
  'hsl(320 70% 50%)',
  'hsl(160 60% 45%)',
  'hsl(30 80% 55%)',
  'hsl(280 60% 55%)',
];

const pieData = products.slice(0, 6).map((p, i) => ({
  name: p.name,
  value: p.sales,
  color: COLORS[i],
}));

const ProductSales = () => {
  const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
  const maxSales = Math.max(...products.map(p => p.sales));

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="font-display text-3xl font-bold mb-2">Product-wise Sales Analysis</h1>
        <p className="text-muted-foreground">Sales performance across all product categories</p>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <CardHeader>
            <CardTitle className="font-display">Sales by Product (₹K)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`₹${value}K`, 'Sales']}
                />
                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <CardHeader>
            <CardTitle className="font-display">Top 6 Products Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`₹${(value / 1000).toFixed(0)}K`, 'Sales']}
                />
                <Legend 
                  layout="vertical" 
                  align="right" 
                  verticalAlign="middle"
                  formatter={(value) => <span className="text-sm text-foreground">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((product, i) => (
          <Card 
            key={product.name} 
            className="border-0 shadow-sm hover-lift animate-fade-in"
            style={{ animationDelay: `${0.2 + i * 0.05}s` }}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${COLORS[i % COLORS.length]}20` }}
                >
                  <product.icon className="w-6 h-6" style={{ color: COLORS[i % COLORS.length] }} />
                </div>
                <span className={`text-sm font-medium ${product.growth >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {product.growth >= 0 ? '+' : ''}{product.growth}%
                </span>
              </div>
              
              <h3 className="font-semibold text-foreground mb-1">{product.name}</h3>
              <p className="text-2xl font-display font-bold mb-2">₹{(product.sales / 1000).toFixed(0)}K</p>
              <p className="text-sm text-muted-foreground mb-3">{product.units.toLocaleString()} units sold</p>
              
              <Progress value={(product.sales / maxSales) * 100} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default ProductSales;
