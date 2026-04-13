'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { GlassCard } from '@/components/ui/GlassCard';
import { formatCurrency } from '@/lib/utils';

interface SalesTrendChartProps {
  data: { date: string; sales: number }[];
}

export function SalesTrendChart({ data }: SalesTrendChartProps) {
  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Sales Trend - 7 Days</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={{ stroke: '#e2e8f0' }}
              tickFormatter={(value) => formatCurrency(value).replace(/Rp/, '').trim()}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              formatter={(value) => [formatCurrency(Number(value)), 'Sales']}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#FF5F00"
              strokeWidth={3}
              dot={{ fill: '#FF5F00', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#FF5F00' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}

interface PaymentPieChartProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#FF5F00', '#FFC300', '#FFD400', '#FF8C00'];

export function PaymentPieChart({ data }: PaymentPieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Payment Method</h3>
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
              formatter={(value) => [formatCurrency(Number(value)), '']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap justify-center gap-3 mt-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-xs text-slate-600">
              {item.name} ({total > 0 ? Math.round((item.value / total) * 100) : 0}%)
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
