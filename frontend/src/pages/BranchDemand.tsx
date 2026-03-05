import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp, Sparkles } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const statusColors = {
  high: 'bg-success/10 text-success border-success/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  low: 'bg-destructive/10 text-destructive border-destructive/20',
};

const BranchDemand = () => {
  const [year, setYear] = useState<number>(2024);
  const [branches, setBranches] = useState<any[]>([]);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [radarData, setRadarData] = useState<any[]>([]);

  useEffect(() => {
    // 🔹 Branch demand by year
    fetch(`http://127.0.0.1:8000/sales/branch?year=${year}`)
      .then(res => res.json())
      .then(data => {
        const formatted = data.map((item: any) => {
          const predicted = item.sales * 1.08;
          return {
            name: item.branch,
            currentDemand: item.sales,
            predictedDemand: predicted,
            growth: 8.0,
            status:
              item.sales > 80000 ? 'high' :
              item.sales > 50000 ? 'medium' : 'low',
          };
        });

        setBranches(formatted);

        setRadarData(
          formatted.map(b => ({
            branch: b.name,
            demand: b.predictedDemand / 1000,
          }))
        );
      });

    // 🔹 Trend (same year, grouped monthly)
    fetch(`http://127.0.0.1:8000/sales/daywise`)
      .then(res => res.json())
      .then(data => {
        const grouped: any = {};

        data.forEach((d: any) => {
          const dt = new Date(d.date);
          if (dt.getFullYear() !== year) return;

          const month = dt.toLocaleString('default', { month: 'short' });

          if (!grouped[month]) {
            grouped[month] = {
              month,
              Tirupati: 0,
              Hyderabad: 0,
              Kolkata: 0,
              Bangalore: 0,
            };
          }

          grouped[month][d.branch] += d.sales;
        });

        setTrendData(Object.values(grouped));
      });

  }, [year]);

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <h1 className="text-3xl font-bold">Branch-wise Demand</h1>
        </div>

        {/* Year Selector */}
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border px-3 py-2 rounded mt-2"
        >
          <option value={2024}>2024</option>
          <option value={2023}>2023</option>
          <option value={2022}>2022</option>
          <option value={2021}>2021</option>
          <option value={2020}>2020</option>
        </select>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Demand Trend ({year})</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area dataKey="Tirupati" stroke="#6366f1" fillOpacity={0.2} fill="#6366f1" />
                <Area dataKey="Hyderabad" stroke="#22c55e" fillOpacity={0.2} fill="#22c55e" />
                <Area dataKey="Kolkata" stroke="#f59e0b" fillOpacity={0.2} fill="#f59e0b" />
                <Area dataKey="Bangalore" stroke="#ec4899" fillOpacity={0.2} fill="#ec4899" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Branch Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="branch" />
                <PolarRadiusAxis />
                <Radar dataKey="demand" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {branches.map(b => (
          <Card key={b.name}>
            <CardContent className="p-5">
              <div className="flex justify-between mb-3">
                <MapPin />
                <Badge className={statusColors[b.status]}>{b.status}</Badge>
              </div>
              <h3 className="font-bold">{b.name}</h3>
              <p>Current: ₹{(b.currentDemand / 1000).toFixed(0)}K</p>
              <p className="text-primary font-bold">
                Predicted: ₹{(b.predictedDemand / 1000).toFixed(0)}K
              </p>
              <div className="flex items-center gap-1 text-success text-sm mt-2">
                <TrendingUp className="w-4 h-4" /> +8%
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default BranchDemand;
