import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const monthlyData = [
  { month: 'Jan', revenue: 850, cost: 620, profit: 230 },
  { month: 'Feb', revenue: 920, cost: 680, profit: 240 },
  { month: 'Mar', revenue: 880, cost: 710, profit: 170 },
  { month: 'Apr', revenue: 1050, cost: 750, profit: 300 },
  { month: 'May', revenue: 980, cost: 720, profit: 260 },
  { month: 'Jun', revenue: 1120, cost: 800, profit: 320 },
  { month: 'Jul', revenue: 1080, cost: 780, profit: 300 },
  { month: 'Aug', revenue: 1200, cost: 850, profit: 350 },
  { month: 'Sep', revenue: 1150, cost: 820, profit: 330 },
  { month: 'Oct', revenue: 1300, cost: 900, profit: 400 },
  { month: 'Nov', revenue: 1450, cost: 980, profit: 470 },
  { month: 'Dec', revenue: 1600, cost: 1050, profit: 550 },
];

const categoryPL = [
  { name: 'Laptops', revenue: 3120, cost: 2340, profit: 780, margin: 25 },
  { name: 'Mobiles', revenue: 2450, cost: 1960, profit: 490, margin: 20 },
  { name: 'Air Conditioners', revenue: 2340, cost: 1638, profit: 702, margin: 30 },
  { name: 'Refrigerators', revenue: 1890, cost: 1418, profit: 472, margin: 25 },
  { name: 'Televisions', revenue: 1780, cost: 1424, profit: 356, margin: 20 },
  { name: 'Smart Watches', revenue: 890, cost: 534, profit: 356, margin: 40 },
];

const periods = ['Monthly', 'Quarterly', 'Yearly'];

const ProfitLoss = () => {
  const [activePeriod, setActivePeriod] = useState('Monthly');

  const totalRevenue = monthlyData.reduce((sum, d) => sum + d.revenue, 0);
  const totalCost = monthlyData.reduce((sum, d) => sum + d.cost, 0);
  const totalProfit = monthlyData.reduce((sum, d) => sum + d.profit, 0);
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="font-display text-3xl font-bold mb-2">Profit & Loss Analysis</h1>
        <p className="text-muted-foreground">Track revenue, costs, and profitability trends</p>
      </div>

      {/* Period Filter */}
      <div className="flex flex-wrap gap-2 mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {periods.map((period) => (
          <Button
            key={period}
            variant={activePeriod === period ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActivePeriod(period)}
            className={activePeriod === period ? 'bg-primary' : ''}
          >
            <Calendar className="w-4 h-4 mr-2" />
            {period}
          </Button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Revenue</span>
              <ArrowUpRight className="w-4 h-4 text-success" />
            </div>
            <p className="text-3xl font-display font-bold">₹{(totalRevenue / 100).toFixed(1)}M</p>
            <p className="text-sm text-success mt-1">+12.5% vs last year</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Total Cost</span>
              <ArrowDownRight className="w-4 h-4 text-destructive" />
            </div>
            <p className="text-3xl font-display font-bold">₹{(totalCost / 100).toFixed(1)}M</p>
            <p className="text-sm text-muted-foreground mt-1">+8.2% vs last year</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm bg-gradient-to-br from-success/10 to-success/5 animate-fade-in" style={{ animationDelay: '0.25s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-success">Net Profit</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-3xl font-display font-bold text-success">₹{(totalProfit / 100).toFixed(1)}M</p>
            <p className="text-sm text-success mt-1">+18.3% vs last year</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Profit Margin</span>
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <p className="text-3xl font-display font-bold">{profitMargin}%</p>
            <p className="text-sm text-success mt-1">+2.1% improvement</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart */}
      <Card className="border-0 shadow-sm mb-8 animate-fade-in" style={{ animationDelay: '0.35s' }}>
        <CardHeader>
          <CardTitle className="font-display">Revenue vs Cost vs Profit (₹K)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`₹${value}K`, '']}
              />
              <Legend />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="cost" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} name="Cost" />
              <Line type="monotone" dataKey="profit" stroke="hsl(var(--success))" strokeWidth={3} dot={{ fill: 'hsl(var(--success))', strokeWidth: 2 }} name="Profit" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Category P&L Table */}
      <Card className="border-0 shadow-sm animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <CardHeader>
          <CardTitle className="font-display">Category-wise Profit & Loss (₹K)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Revenue</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Cost</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Profit/Loss</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Margin</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {categoryPL.map((cat) => (
                  <tr key={cat.name} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-4 font-medium">{cat.name}</td>
                    <td className="py-4 px-4 text-right">₹{cat.revenue}</td>
                    <td className="py-4 px-4 text-right text-muted-foreground">₹{cat.cost}</td>
                    <td className={`py-4 px-4 text-right font-semibold ${cat.profit >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {cat.profit >= 0 ? '+' : ''}₹{cat.profit}
                    </td>
                    <td className="py-4 px-4 text-right">{cat.margin}%</td>
                    <td className="py-4 px-4 text-center">
                      <Badge 
                        variant="outline" 
                        className={cat.profit >= 0 ? 'bg-success/10 text-success border-success/20' : 'bg-destructive/10 text-destructive border-destructive/20'}
                      >
                        {cat.profit >= 0 ? 'Profit' : 'Loss'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ProfitLoss;
