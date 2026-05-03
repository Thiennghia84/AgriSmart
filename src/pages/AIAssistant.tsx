import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { callGeminiAI } from '../lib/gemini';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

export const AIAssistant: React.FC = () => {
  const { settings, logs } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Chào bạn! Tôi là trợ lý AI Nông nghiệp Thông minh. Tôi có thể giúp bạn phân tích dữ liệu cảm biến, dự báo sâu bệnh, hoặc đưa ra lịch trình canh tác tối ưu. Bạn cần tôi giúp gì hôm nay?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    if (!settings.apiKey) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'user',
        content: input
      }, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '⚠️ Oops! Vui lòng nhập API Key trong phần "Cài đặt hệ thống" trước khi sử dụng AI.',
        isError: true
      }]);
      setInput('');
      return;
    }

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Build context from logs
      const logsContext = logs.map(l => `- [${l.category}] ${l.title} (${l.status}): ${l.description}`).join('\n');
      
      const prompt = `Bạn là một chuyên gia Nông nghiệp Thông minh, đưa ra lời khuyên canh tác cho nông dân vùng ven biển.
Dữ liệu nhật ký canh tác hiện tại của trang trại:
${logsContext}

Dữ liệu cảm biến mới nhất: Độ mặn 3.6 ppt, Nhiệt độ 31.2°C, Độ ẩm đất 65%.

Câu hỏi của nông dân: ${input}`;

      const aiResponseText = await callGeminiAI(prompt, settings.apiKey, settings.aiModel);
      
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: aiResponseText || 'Không thể tạo phản hồi.'
      }]);
    } catch (error: any) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Đã dừng do lỗi API: ${error.message}`,
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] md:h-[calc(100vh-150px)] max-w-4xl mx-auto card overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 main-gradient rounded-xl flex justify-center items-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Cố vấn Nông nghiệp AI</h3>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" /> Powered by Gemini
            </p>
          </div>
        </div>
        {!settings.apiKey && (
          <div className="text-xs font-bold text-red-600 bg-red-100 px-3 py-1.5 rounded-full flex items-center gap-1">
            <AlertCircle className="w-4 h-4" /> Thiếu API Key
          </div>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id} className={cn(
            "flex gap-4 max-w-[85%]",
            msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
          )}>
            <div className={cn(
              "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1",
              msg.role === 'user' ? "main-gradient text-white" : "bg-slate-100 text-slate-600"
            )}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <span className="text-xl">✨</span>}
            </div>
            <div className={cn(
              "px-5 py-3.5 rounded-2xl shadow-sm text-sm md:text-base markdown-body",
              msg.role === 'user' 
                ? "bg-slate-800 text-white rounded-tr-sm" 
                : msg.isError
                  ? "bg-red-50 text-red-600 border border-red-200 rounded-tl-sm font-semibold"
                  : "bg-white text-slate-800 border border-slate-100 rounded-tl-sm ai-panel"
            )}>
              {msg.role === 'user' ? (
                <p className="whitespace-pre-wrap">{msg.content}</p>
              ) : (
                <div>
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4 max-w-[85%] mr-auto">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center mt-1">
              <Bot className="w-5 h-5" />
            </div>
            <div className="px-5 py-3.5 rounded-2xl bg-white border border-slate-100 rounded-tl-sm flex items-center gap-2 text-slate-500 font-medium shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin text-primary-500" /> AI đang phân tích dữ liệu...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ví dụ: Lịch bón phân tối ưu cho lúa mùa này?"
            className="w-full pl-5 pr-14 py-3.5 bg-slate-100 border-transparent focus:bg-white border focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 rounded-xl transition-all outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 main-gradient hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-opacity flex justify-center items-center"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </form>
        <div className="mt-2 text-center">
          <p className="text-xs text-slate-400">AI có thể cung cấp thông tin không chính xác. Hãy kiểm tra lại lịch canh tác thực tế.</p>
        </div>
      </div>
    </div>
  );
};
