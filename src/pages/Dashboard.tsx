import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Droplets, ThermometerSun, Wind, AlertTriangle, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import dayjs from 'dayjs';
import { cn } from '../lib/utils';

// Mock real-time data
const generateChartData = () => {
  const data = [];
  const now = dayjs();
  for (let i = 24; i >= 0; i--) {
    data.push({
      time: now.subtract(i, 'hour').format('HH:00'),
      salinity: +(Math.random() * 4 + 1).toFixed(1), // 1-5 ppt
      temp: +(Math.random() * 8 + 25).toFixed(1), // 25-33 C
      moisture: +(Math.random() * 20 + 60).toFixed(0), // 60-80%
    });
  }
  return data;
};

const StatCard = ({ title, value, unit, icon: Icon, trend, trendValue, status }: any) => (
  <div className="card p-4 flex flex-col gap-1 relative group">
    <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full -mr-4 -mt-4 opacity-[0.03] transition-transform group-hover:scale-110 bg-current`}></div>
    <div className="flex justify-between items-start">
      <span className="text-slate-400 text-xs font-medium flex items-center gap-2">
        <Icon className="w-4 h-4 text-slate-400" />
        {title}
      </span>
      {status === 'warning' ? (
        <span className="text-amber-500 font-bold text-[10px] uppercase">! Low</span>
      ) : (
         <span className="text-emerald-500 text-[10px] uppercase">● Safe</span>
      )}
    </div>
    <div className="text-2xl font-bold text-slate-800 mt-2">
      {value} <span className="text-sm font-normal text-slate-500">{unit}</span>
    </div>
    <div className="w-full bg-slate-100 h-1 mt-2 rounded-full overflow-hidden">
      <div className={cn("h-1 rounded-full",
        status === 'warning' ? "bg-amber-500 w-[42%]" : "bg-emerald-500 w-[80%]"
      )}></div>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const [data, setData] = useState(generateChartData());

  useEffect(() => {
    // Simulate real-time updates every 5 mins
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1)];
        newData.push({
          time: dayjs().format('HH:mm'),
          salinity: +(Math.random() * 4 + 1).toFixed(1),
          temp: +(Math.random() * 8 + 25).toFixed(1),
          moisture: +(Math.random() * 20 + 60).toFixed(0),
        });
        return newData;
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentData = data[data.length - 1];

  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      {currentData.salinity > 3.5 && (
        <div className="card bg-red-50/50 border-red-200 text-red-800 px-6 py-4 flex items-start gap-4 animate-in slide-in-from-top flex-col md:flex-row">
          <div className="bg-red-100 p-2 rounded-full hidden md:block">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-red-900 text-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 md:hidden" />
              Cảnh báo xâm nhập mặn Cấp 2
            </h4>
            <p className="mt-1 text-red-700 font-medium text-sm">Độ mặn tại trạm T1 đo được {currentData.salinity} ppt. Đã tự động đóng cống ngăn mặn số 1 & 2. Khuyến cáo ngưng lấy nước tưới.</p>
          </div>
          <button className="bg-white text-red-600 font-bold px-4 py-2 rounded-lg border border-red-200 hover:bg-red-50 whitespace-nowrap shadow-sm text-sm">
            Xem chi tiết
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Nhiệt độ" value={currentData.temp} unit="°C" icon={ThermometerSun} trend="up" trendValue="+1.2°C" />
        <StatCard title="Độ ẩm đất" value={currentData.moisture} unit="%" icon={Droplets} trend="down" trendValue="-5%" status={currentData.moisture < 65 ? 'warning' : 'ok'} />
        <StatCard title="Xâm nhập mặn" value={currentData.salinity} unit="ppt" icon={Activity} trend="up" trendValue="+0.8 ppt" status={currentData.salinity > 3.5 ? 'warning' : 'ok'} />
        <StatCard title="Tốc độ gió" value="12" unit="km/h" icon={Wind} trend="down" trendValue="-2 km/h" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">Biểu đồ xâm nhập mặn (24h)</h3>
            </div>
            <div className="flex gap-2 text-[10px]">
              <button className="px-2 py-1 border rounded bg-white hover:bg-slate-50 transition-colors">Xuất PDF</button>
              <button className="px-2 py-1 border rounded bg-white hover:bg-slate-50 transition-colors">Tải Excel</button>
            </div>
          </div>
          <div className="flex-1 relative p-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSalinity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} minTickGap={30} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}
                />
                <Area type="monotone" name="Độ mặn (ppt)" dataKey="salinity" stroke="#1E3A8A" strokeWidth={2} fillOpacity={1} fill="url(#colorSalinity)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card ai-panel p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <h3 className="font-bold text-slate-800">Trợ lý AI Gemini</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-slate-50 p-3 rounded-lg border border-blue-100">
              <p className="text-xs text-slate-600 italic">"Dựa trên dữ liệu từ trạm T1, dự báo độ mặn sẽ tăng và đạt đỉnh {+(currentData.salinity + 0.5).toFixed(1)} ppt vào lúc {dayjs().add(4, 'hour').format('HH:00')}."</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs font-bold text-blue-800 uppercase tracking-tighter">Khuyến nghị:</p>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2"><span>✅</span> Đóng V1, V2 trước {dayjs().add(2, 'hour').format('HH:00')}.</li>
                <li className="flex items-start gap-2"><span>✅</span> Nên tạm ngưng bơm nước vào ruộng hồ.</li>
                <li className="flex items-start gap-2"><span>✅</span> Tránh bón phân NPK.</li>
              </ul>
            </div>
            
            <button className="mt-4 w-full main-gradient text-white py-3 rounded-xl text-xs font-bold shadow-lg shadow-blue-200 hover:opacity-90 transition-opacity">
              PHÂN TÍCH CHUYÊN SÂU
            </button>
          </div>
        </div>
      </div>
      
      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
            <tr className="h-10">
              <th className="px-6">Mã Thiết Bị</th>
              <th className="px-6">Loại Cảm Biến</th>
              <th className="px-6">Trạng Thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr className="h-12 hover:bg-slate-50 transition-colors">
              <td className="px-6 font-medium text-slate-700">IOT-SN-001</td>
              <td className="px-6 text-slate-500">Cảm biến Mặn & Nhiệt</td>
              <td className="px-6"><span className="stat-badge bg-emerald-100 text-emerald-700">Ổn định</span></td>
            </tr>
            <tr className="h-12 hover:bg-slate-50 transition-colors">
              <td className="px-6 font-medium text-slate-700">RBT-PT-02</td>
              <td className="px-6 text-slate-500">Robot Tuần Tra</td>
              <td className="px-6"><span className="stat-badge bg-blue-100 text-blue-700">Đang chạy</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
