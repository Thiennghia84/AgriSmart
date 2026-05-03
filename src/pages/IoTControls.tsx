import React, { useState } from 'react';
import { Power, Activity, Thermometer, Droplets, Droplet, Wind, Battery, Settings2, ShieldCheck, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';
import Swal from 'sweetalert2';

export const IoTControls: React.FC = () => {
  const [devices, setDevices] = useState([
    { id: 'Cộng ngăn mặn T1', type: 'gate', status: true, detail: 'Đang mở (50%)' },
    { id: 'Hệ thống bơm X1', type: 'pump', status: false, detail: 'Tạm dừng' },
    { id: 'Robot Tuần tra R1', type: 'robot', status: true, detail: 'Đang tuần tra (Pin 82%)' }
  ]);

  const toggleDevice = (index: number) => {
    const newDevices = [...devices];
    newDevices[index].status = !newDevices[index].status;
    newDevices[index].detail = newDevices[index].status ? 'Đang hoạt động' : 'Tạm dừng';
    setDevices(newDevices);
    
    Swal.fire({
      title: 'Đã gửi lệnh điều khiển',
      text: `Thiết bị ${newDevices[index].id} đã chuyển sang trạng thái ${newDevices[index].status ? 'BẬT' : 'TẮT'}.`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Điều khiển Trạm Nông nghiệp</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Quản lý thiết bị IoT & Tự động hóa</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold px-3 py-1.5 rounded-lg bg-green-100 text-green-700">
          <ShieldCheck className="w-5 h-5" />
          Hệ thống ổn định
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Device Cards */}
        {devices.map((device, idx) => (
          <div key={idx} className="card p-6 flex flex-col justify-between group">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-10 h-10 flex items-center justify-center rounded-xl transition-colors",
                  device.status ? "main-gradient text-white" : "bg-slate-100 text-slate-500"
                )}>
                  {device.type === 'gate' ? <Settings2 className="w-6 h-6" /> : 
                   device.type === 'pump' ? <Droplets className="w-6 h-6" /> : 
                   <Activity className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{device.id}</h3>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{device.detail}</p>
                </div>
              </div>
              
              {/* Toggle Switch */}
              <button 
                onClick={() => toggleDevice(idx)}
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative focus:outline-none flex-shrink-0",
                  device.status ? "bg-primary-500" : "bg-slate-300"
                )}
              >
                <span className={cn(
                  "absolute top-1 bg-white w-4 h-4 rounded-full transition-transform shadow-sm",
                  device.status ? "left-7 bg-white" : "left-1"
                )}></span>
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-auto">
              <button className="py-2 flex items-center justify-center gap-2 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">
                <Settings2 className="w-4 h-4" />
                Cấu hình
              </button>
              <button className="py-2 flex items-center justify-center gap-2 text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">
                <MapPin className="w-4 h-4" />
                Vị trí
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Luật tự động hóa đang chạy (Automations)</h3>
          <button className="text-xs font-bold text-[#28A745] hover:opacity-80">TẠO QUY TẮC MỚI +</button>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50">
            <div>
              <p className="font-bold text-slate-800 text-sm">Chống xâm nhập mặn khẩn cấp</p>
              <p className="text-sm text-slate-500 mt-1">Nếu <span className="font-semibold text-slate-700">Độ mặn &gt; 3.0 ppt</span> thì đóng V1, V2 và bật cảnh báo cảnh báo SMS.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-green-600 bg-green-100 px-2.5 py-1 rounded-md">Đang chạy</span>
              <button className="p-2 hover:bg-slate-200 text-slate-400 rounded-lg transition-colors"><Settings2 className="w-5 h-5"/></button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50">
            <div>
              <p className="font-bold text-slate-800 text-sm">Tưới tiêu tự động (Lịch trình)</p>
              <p className="text-sm text-slate-500 mt-1">Vào lúc <span className="font-semibold text-slate-700">06:00 mỗi ngày</span>, bật hệ thống tưới giọt trong 30 phút.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-600 bg-slate-200 px-2.5 py-1 rounded-md">Tạm ngưng</span>
              <button className="p-2 hover:bg-slate-200 text-slate-400 rounded-lg transition-colors"><Settings2 className="w-5 h-5"/></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
