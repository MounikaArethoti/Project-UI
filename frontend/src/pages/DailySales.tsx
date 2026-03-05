import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { TrendingUp, TrendingDown, CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const DailySales = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [salesData, setSalesData] = useState<any[]>([]);

  // 🔹 Fetch data whenever date changes
  useEffect(() => {
    if (!selectedDate) return;

    const dateStr = format(selectedDate, 'yyyy-MM-dd');

    fetch(`http://127.0.0.1:8000/sales/daywise?date=${dateStr}`)
      .then(res => res.json())
      .then(data => {
        // Backend returns [{ date, sales }]
        const formatted = data.map((d: any) => ({
          date: format(new Date(d.date), 'dd MMM yyyy'),
          actual: d.sales,
          predicted: d.sales * 1.05, // demo AI prediction
        }));

        setSalesData(formatted);
      });
  }, [selectedDate]);

  const totalActual = salesData.reduce((sum, d) => sum + d.actual, 0);
  const totalPredicted = salesData.reduce((sum, d) => sum + d.predicted, 0);
  const accuracy =
    totalPredicted > 0
      ? ((1 - Math.abs(totalActual - totalPredicted) / totalPredicted) * 100).toFixed(1)
      : '0';

  const trend = totalActual >= totalPredicted;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Day-to-Day Sales Analysis</h1>
        <p className="text-muted-foreground">
          Select a date (2020–2024) to view sales performance
        </p>
      </div>

      {/* Calendar (ONLY FILTER) */}
      <div className="mb-6">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-[260px] justify-start text-left font-normal",
                !selectedDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              fromYear={2020}
              toYear={2024}
              initialFocus
              className="p-3 pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Actual Sales</p>
            <p className="text-3xl font-bold">₹{(totalActual / 1000).toFixed(0)}K</p>
            <div className="flex items-center gap-1 mt-2 text-success">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Dataset value</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-1">AI Predicted Sales</p>
            <p className="text-3xl font-bold">₹{(totalPredicted / 1000).toFixed(0)}K</p>
            <div className="flex items-center gap-1 mt-2 text-primary">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">AI estimation</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-1">Prediction Accuracy</p>
            <p className="text-3xl font-bold">{accuracy}%</p>
            <div
              className={`flex items-center gap-1 mt-2 ${
                trend ? 'text-success' : 'text-destructive'
              }`}
            >
              {trend ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span className="text-sm">
                {trend ? 'Above prediction' : 'Below prediction'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend (Line Chart)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#6366f1"
                  strokeWidth={3}
                  name="Actual Sales"
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#22c55e"
                  strokeDasharray="5 5"
                  strokeWidth={3}
                  name="Predicted Sales"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales Comparison (Bar Chart)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="actual" fill="#6366f1" name="Actual" />
                <Bar dataKey="predicted" fill="#22c55e" name="Predicted" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DailySales;
