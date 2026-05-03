import React, { useState } from 'react';
import { X, Key, Save, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Swal from 'sweetalert2';

export const SettingsModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { settings, updateSettings } = useAppContext();
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [aiModel, setAiModel] = useState(settings.aiModel);
  const [showKey, setShowKey] = useState(false);

  const handleSave = () => {
    updateSettings({ apiKey, aiModel });
    Swal.fire({
      title: 'Thành công!',
      text: 'Đã lưu cấu hình hệ thống.',
      icon: 'success',
      confirmButtonColor: '#28a745'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary-500" />
            Cài đặt hệ thống
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Google Gemini API Key</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Key className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="block w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow bg-slate-50 text-slate-800"
                placeholder="Nhập API key của bạn..."
              />
              <button 
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                {showKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <div className="flex items-start gap-2 mt-2 text-xs text-slate-500 bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
              <AlertCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              <p>API Key được lưu trữ cục bộ trên trình duyệt (LocalStorage), không gửi về máy chủ. Bạn có thể lấy Key miễn phí tại <a href="https://aistudio.google.com/api-keys" target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline">Google AI Studio</a>.</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">Mô hình AI</label>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash', desc: 'Nhanh, hiệu quả (Mặc định)' },
                { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro', desc: 'Chất lượng cao, thông minh' },
                { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', desc: 'Ổn định, dự phòng' }
              ].map(model => (
                <div 
                  key={model.id}
                  onClick={() => setAiModel(model.id)}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    aiModel === model.id ? 'border-primary-500 bg-primary-50' : 'border-slate-200 hover:border-primary-200'
                  }`}
                >
                  <div>
                    <p className="font-bold text-sm text-slate-800">{model.name}</p>
                    <p className="text-xs text-slate-500">{model.desc}</p>
                  </div>
                  {aiModel === model.id && <div className="w-4 h-4 rounded-full bg-primary-500 shadow-[0_0_0_4px_rgba(34,197,94,0.2)]" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-5 py-2 font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors text-sm"
          >
            Hủy
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2 font-bold main-gradient text-white rounded-lg transition-opacity hover:opacity-90 shadow-sm text-sm"
          >
            <Save className="w-4 h-4" />
            Lưu cài đặt
          </button>
        </div>
      </div>
    </div>
  );
};

// Also we need to import Settings from lucide-react in the component itself
import { Settings } from 'lucide-react';
