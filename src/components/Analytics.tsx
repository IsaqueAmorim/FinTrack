import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';

const data = [
  { name: 'Compras Online', value: 1200 },
  { name: 'Lazer', value: 800 },
  { name: 'Saúde', value: 400 },
  { name: 'Viagem', value: 300 },
  { name: 'Outros', value: 200 },
];

const netWorthData = [
  { month: 'Jan', value: 15000 },
  { month: 'Fev', value: 16200 },
  { month: 'Mar', value: 15800 },
  { month: 'Abr', value: 17500 },
  { month: 'Mai', value: 19000 },
  { month: 'Jun', value: 21500 },
];

const COLORS = ['#007bff', '#00d4ff', '#ff4d4d', '#8b5cf6', '#f43f5e'];

const Analytics = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white tracking-tight">Estatísticas</h2>
      
      {/* Net Worth Chart */}
      <div className="star-card p-8">
        <h3 className="text-lg font-bold text-white mb-8">Evolução do Patrimônio Líquido</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={netWorthData}>
              <defs>
                <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c212c" vertical={false} />
              <XAxis dataKey="month" stroke="#4a5568" tickLine={false} axisLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
              <YAxis stroke="#4a5568" tickLine={false} axisLine={false} tickFormatter={(value) => `R$${value/1000}k`} tick={{ fontSize: 10, fontWeight: 'bold' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#11141d', border: '1px solid #1c212c', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
                formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Patrimônio Líquido']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#00d4ff" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorNetWorth)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="star-card p-8">
          <h3 className="text-lg font-bold text-white mb-8">Despesas por Categoria</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#11141d', border: '1px solid #1c212c', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="star-card p-8">
          <h3 className="text-lg font-bold text-white mb-8">Resumo Mensal</h3>
          <div className="space-y-6">
            {data.map((item, index) => (
              <div key={index} className="flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-zinc-400 text-sm font-medium group-hover:text-white transition-colors">{item.name}</span>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="w-32 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full" 
                      style={{ 
                        width: `${(item.value / 1200) * 100}%`,
                        backgroundColor: COLORS[index % COLORS.length] 
                      }} 
                    />
                  </div>
                  <span className="text-white font-bold text-sm">R$ {item.value.toLocaleString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
