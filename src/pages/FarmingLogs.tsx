import React, { useState } from 'react';
import { Plus, Search, Filter, Trash2, Edit, Calendar, X } from 'lucide-react';
import { useAppContext, FarmingLog, Category, Status } from '../context/AppContext';
import dayjs from 'dayjs';
import { cn } from '../lib/utils';
import Swal from 'sweetalert2';

export const FarmingLogs: React.FC = () => {
  const { logs, addLog, deleteLog } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || log.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string) => {
    Swal.fire({
      title: 'Bạn chắc chắn muốn xóa?',
      text: "Dữ liệu sẽ không thể khôi phục!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Đồng ý xóa',
      cancelButtonText: 'Hủy'
    }).then((result) => {
      if (result.isConfirmed) {
        deleteLog(id);
        Swal.fire('Đã xóa!', 'Nhật ký đã được xóa.', 'success');
      }
    });
  };

  const statusColors = {
    'Hoàn thành': 'bg-green-100 text-green-700',
    'Đang xử lý': 'bg-blue-100 text-blue-700',
    'Kế hoạch': 'bg-slate-200 text-slate-700',
    'Hủy': 'bg-red-100 text-red-700'
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Sổ điện tử Canh tác</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">Truy xuất nguồn gốc & Quản lý hoạt động</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Thêm Nhật ký
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row gap-4 bg-slate-50/50">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm công việc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-slate-200 rounded-lg px-4 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
            >
              <option value="all">Tất cả danh mục</option>
              <option value="Gieo hạt">Gieo hạt</option>
              <option value="Bón phân">Bón phân</option>
              <option value="Phòng dịch">Phòng dịch</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-100">
              <tr className="h-10">
                <th className="px-6">Thời gian</th>
                <th className="px-6">Công việc</th>
                <th className="px-6">Hạng mục</th>
                <th className="px-6">Trạng thái</th>
                <th className="px-6 w-24">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length > 0 ? filteredLogs.map((log) => (
                <tr key={log.id} className="h-12 hover:bg-slate-50/50 transition-colors text-sm text-slate-700">
                  <td className="px-6">
                    <div className="flex items-center gap-2 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {dayjs(log.updatedAt).format('DD/MM/YYYY')}
                    </div>
                  </td>
                  <td className="px-6">
                    <p className="font-bold text-slate-800">{log.title}</p>
                  </td>
                  <td className="px-6">
                    <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase">
                      {log.category}
                    </span>
                  </td>
                  <td className="px-6">
                    <span className={cn("px-2.5 py-1 rounded-md text-[10px] font-bold uppercase stat-badge", statusColors[log.status])}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6">
                    <div className="flex gap-2 text-slate-400">
                      <button className="p-1.5 hover:bg-slate-200 hover:text-blue-600 rounded-md transition-colors"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(log.id)} className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500 font-medium">Không tìm thấy dữ liệu.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <CreateLogModal onClose={() => setIsModalOpen(false)} onSubmit={(data) => { addLog(data); setIsModalOpen(false); }} />
      )}
    </div>
  );
};

const CreateLogModal: React.FC<{ onClose: () => void, onSubmit: (data: any) => void }> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '', category: 'Gieo hạt', status: 'Kế hoạch', priority: 'Trung bình', description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return Swal.fire('Lỗi', 'Vui lòng nhập tên công việc', 'error');
    onSubmit(formData);
    Swal.fire({ title: 'Thành công', icon: 'success', timer: 1500, showConfirmButton: false });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-lg text-slate-800">Thêm Nhật ký mới</h3>
          <button type="button" onClick={onClose}><X className="w-5 h-5 text-slate-400 hover:text-slate-600" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Tên công việc</label>
            <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500" 
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Hạng mục</label>
              <select className="w-full px-4 py-2 border rounded-lg" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option>Gieo hạt</option><option>Làm đất</option><option>Tưới tiêu</option><option>Bón phân</option><option>Phòng dịch</option><option>Thu hoạch</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Trạng thái</label>
              <select className="w-full px-4 py-2 border rounded-lg" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option>Kế hoạch</option><option>Đang xử lý</option><option>Hoàn thành</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Mô tả/Ghi chú</label>
            <textarea className="w-full px-4 py-2 border rounded-lg h-24" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-5 py-2 text-slate-600 hover:bg-slate-100 font-medium rounded-lg text-sm transition-colors">Hủy</button>
            <button type="submit" className="px-5 py-2 main-gradient hover:opacity-90 text-white font-bold rounded-lg text-sm transition-opacity shadow-sm">Lưu lại</button>
          </div>
        </form>
      </div>
    </div>
  );
};
