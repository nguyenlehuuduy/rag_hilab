
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Database, Shield, Search, Zap, 
  Factory, Users, FileText, Bot, 
  ArrowRight, CheckCircle, FolderOpen, Layers, HardDrive
} from 'lucide-react';
import { ChatInterfaceMockup, HierarchyExplorer } from './components/Visuals';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-hilab-red selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-gray-100' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-hilab-red rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">H</div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-gray-900 leading-tight">Hilab Technology</span>
              <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">RAG System</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <button onClick={() => scrollTo('features')} className="hover:text-hilab-red transition-colors">Tính năng</button>
            <button onClick={() => scrollTo('manufacturing')} className="hover:text-hilab-red transition-colors">Ứng dụng SX</button>
            <button onClick={() => scrollTo('architecture')} className="hover:text-hilab-red transition-colors">Cấu trúc</button>
            <button onClick={() => scrollTo('roles')} className="hover:text-hilab-red transition-colors">Phân quyền</button>
            <button className="px-6 py-2.5 bg-hilab-red text-white rounded-lg hover:bg-red-700 transition-all shadow-md hover:shadow-lg font-semibold flex items-center gap-2">
              Liên hệ Demo <ArrowRight size={16} />
            </button>
          </div>

          <button className="md:hidden text-gray-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col gap-6 text-lg font-medium text-gray-800"
          >
            <button onClick={() => scrollTo('features')} className="text-left border-b pb-4">Tính năng</button>
            <button onClick={() => scrollTo('manufacturing')} className="text-left border-b pb-4">Ứng dụng Sản xuất</button>
            <button onClick={() => scrollTo('architecture')} className="text-left border-b pb-4">Cấu trúc dữ liệu</button>
            <button onClick={() => scrollTo('roles')} className="text-left border-b pb-4">Phân quyền</button>
            <button className="bg-hilab-red text-white py-4 rounded-xl font-bold mt-4">Liên hệ Demo</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
          {/* Background Decor */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-red-50 to-transparent pointer-events-none -z-10" />
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl -z-10 opacity-60" />

          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-hilab-red text-xs font-bold tracking-widest uppercase rounded-full border border-red-200">
                <Zap size={12} className="fill-current" />
                Retrieval-Augmented Generation
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.15]">
                Biến tài liệu doanh nghiệp thành <span className="text-hilab-red">Trợ lý AI thông minh</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
                Hệ thống RAG nội bộ giúp nhân viên tìm kiếm thông tin nhanh chóng từ hàng nghìn tài liệu PDF, Word, Excel. Không ảo giác, chính xác 100% dựa trên dữ liệu của bạn.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-hilab-red text-white rounded-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-xl font-bold text-lg flex items-center justify-center gap-2">
                  Trải nghiệm ngay
                </button>
                <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-bold text-lg flex items-center justify-center gap-2">
                  Xem tài liệu
                </button>
              </div>
              <div className="pt-8 flex items-center gap-6 text-sm text-gray-500 font-medium">
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Bảo mật tuyệt đối</div>
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Đa ngôn ngữ</div>
                <div className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Triển khai nhanh</div>
              </div>
            </div>
            
            <div className="relative">
               <ChatInterfaceMockup />
               {/* Decorative floating elements */}
               <motion.div 
                 animate={{ y: [0, -10, 0] }} 
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="absolute -top-10 -right-4 bg-white p-4 rounded-lg shadow-xl border border-gray-100 hidden md:block"
               >
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><FileText size={20} /></div>
                   <div>
                     <div className="text-xs text-gray-500">Đã tải lên</div>
                     <div className="font-bold text-gray-900">Quy trình ISO.pdf</div>
                   </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </section>

        {/* What is RAG? */}
        <section id="features" className="py-20 bg-gray-50 border-y border-gray-100">
           <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Hệ thống này hoạt động như thế nào?</h2>
              <p className="text-lg text-gray-600 mb-12">
                Công nghệ <strong>RAG (Retrieval-Augmented Generation)</strong> cho phép AI "đọc hiểu" tài liệu nội bộ của doanh nghiệp. Khi người dùng đặt câu hỏi, hệ thống sẽ:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { step: "1", title: "Tìm kiếm", desc: "Tìm các đoạn văn bản liên quan nhất trong kho dữ liệu của phòng ban.", icon: Search },
                  { step: "2", title: "Trích xuất", desc: "Lọc nhiễu và lấy ra thông tin trọng tâm cần thiết.", icon: Database },
                  { step: "3", title: "Tổng hợp", desc: "AI tạo câu trả lời tự nhiên dựa trên thông tin tìm được.", icon: Bot },
                  { step: "4", title: "Trích nguồn", desc: "Đính kèm link đến tài liệu gốc để đối chiếu.", icon: FileText },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative group hover:-translate-y-1 transition-transform duration-300">
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-hilab-red text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                       {item.step}
                     </div>
                     <div className="mt-4 w-12 h-12 bg-red-50 text-hilab-red rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-hilab-red group-hover:text-white transition-colors">
                       <item.icon size={24} />
                     </div>
                     <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                     <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* Manufacturing Use Cases */}
        <section id="manufacturing" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/2">
                <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 font-bold text-xs rounded-full uppercase tracking-wider mb-4">
                  Dành cho Sản xuất
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Tối ưu hóa vận hành nhà máy với Trợ lý AI
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Trong môi trường sản xuất, thời gian chết (downtime) là tiền bạc. Hilab RAG giúp kỹ sư và công nhân truy cập thông tin kỹ thuật tức thì mà không cần lật tìm hàng trăm trang tài liệu giấy.
                </p>
                
                <div className="space-y-6">
                  {[
                    { title: "Bảo trì & Sửa chữa", desc: "Hỏi: 'Mã lỗi E-505 máy CNC xử lý thế nào?' -> Nhận ngay quy trình sửa lỗi từ manual của nhà sản xuất." },
                    { title: "Quy trình chuẩn (SOP)", desc: "Truy cập nhanh các quy định an toàn, quy trình vận hành máy mới cho nhân viên tập sự." },
                    { title: "Bàn giao ca & Báo cáo", desc: "Tổng hợp thông tin từ các báo cáo ca trước để nắm bắt tình hình sản xuất nhanh chóng." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <Factory size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                        <p className="text-gray-600 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:w-1/2 bg-gray-100 rounded-2xl p-8 border border-gray-200 shadow-inner">
                {/* Chat Simulation for Mfg */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gray-50 p-4 border-b flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="ml-2 text-xs text-gray-400">Technical Support AI</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-tr-none text-sm max-w-[80%]">
                        Quy trình kiểm tra an toàn đầu ca máy ép nhựa là gì?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl rounded-tl-none text-sm max-w-[90%] shadow-sm">
                        <p className="mb-2 font-semibold text-hilab-red">Dựa trên tài liệu "SOP_Safety_2024.pdf":</p>
                        <ul className="list-disc pl-4 space-y-1 mb-3">
                           <li>Kiểm tra cảm biến quang (Safety Curtain) xem có hoạt động không.</li>
                           <li>Đảm bảo nhiệt độ khuôn đạt 180°C trước khi vận hành.</li>
                           <li>Kiểm tra mức dầu thủy lực.</li>
                        </ul>
                        <button className="text-xs flex items-center gap-1 text-blue-600 hover:underline bg-white px-2 py-1 rounded border">
                           <FileText size={10} /> Xem trang 45 - SOP An Toàn
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Architecture - Redesigned */}
        <section id="architecture" className="py-24 bg-gray-50 relative overflow-hidden">
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"></div>
          
          <div className="container mx-auto px-6 md:px-12 relative z-10">
             <div className="text-center mb-16 max-w-3xl mx-auto">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cấu trúc dữ liệu phân tầng thông minh</h2>
               <p className="text-lg text-gray-600">
                 Hệ thống được thiết kế theo mô hình "Phễu thông tin", giúp tổ chức dữ liệu chặt chẽ và đảm bảo tính bảo mật tuyệt đối giữa các bộ phận.
               </p>
             </div>

             <div className="flex flex-col lg:flex-row gap-12 items-center">
               
               {/* Left Side: The Concept Flow */}
               <div className="w-full lg:w-1/2 space-y-4">
                 {/* Level 1 */}
                 <div className="relative pl-8 border-l-2 border-dashed border-red-200 pb-8 last:pb-0 last:border-0">
                    <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-hilab-red text-white flex items-center justify-center border-4 border-white shadow-md z-10">
                      <Users size={18} />
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-default">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-hilab-red transition-colors">1. Department (Phòng ban)</h3>
                        <span className="text-xs font-bold bg-red-50 text-hilab-red px-2 py-1 rounded">Cấp cao nhất</span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        Mỗi phòng ban là một "kho dữ liệu" đóng kín. Ví dụ: HR, Sales, Vận hành. Dữ liệu phòng này hoàn toàn tách biệt với phòng kia.
                      </p>
                    </div>
                 </div>

                 {/* Level 2 */}
                 <div className="relative pl-8 border-l-2 border-dashed border-blue-200 pb-8 last:pb-0 last:border-0">
                    <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center border-4 border-white shadow-md z-10">
                      <FolderOpen size={18} />
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-default">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">2. Collection (Nhóm tài liệu)</h3>
                        <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded">Cấp trung gian</span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        Quản lý tạo các nhóm chủ đề trong phòng ban. Ví dụ: "Quy trình tuyển dụng", "Báo cáo Q3", "Tài liệu kỹ thuật".
                      </p>
                    </div>
                 </div>

                 {/* Level 3 */}
                 <div className="relative pl-8">
                    <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center border-4 border-white shadow-md z-10">
                      <FileText size={18} />
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-default">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">3. Files (Tài liệu gốc)</h3>
                        <span className="text-xs font-bold bg-green-50 text-green-600 px-2 py-1 rounded">Dữ liệu nguồn</span>
                      </div>
                      <p className="text-gray-500 text-sm">
                        Nơi chứa file thực tế (PDF, Docx, Excel). Hệ thống tự động trích xuất nội dung và index để AI có thể đọc được.
                      </p>
                    </div>
                 </div>
               </div>

               {/* Right Side: Visual Representation */}
               <div className="w-full lg:w-1/2">
                 <div className="relative">
                    {/* Background decoration blob */}
                    <div className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-red-100/50 to-blue-100/50 rounded-full blur-3xl -z-10"></div>
                    
                    <HierarchyExplorer />
                    
                    {/* Floating Label */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-gray-100 max-w-xs hidden md:block animate-bounce-slow">
                       <div className="flex items-start gap-3">
                         <div className="bg-green-100 p-2 rounded-lg text-green-600">
                           <HardDrive size={20} />
                         </div>
                         <div>
                           <p className="text-sm font-bold text-gray-900">Dữ liệu được cô lập</p>
                           <p className="text-xs text-gray-500">User phòng Marketing không thể truy cập Collection của phòng HR.</p>
                         </div>
                       </div>
                    </div>
                 </div>
               </div>

             </div>
          </div>
        </section>

        {/* Roles & Security */}
        <section id="roles" className="py-24 bg-gray-900 text-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
               <Shield size={48} className="mx-auto text-hilab-red mb-6" />
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Bảo mật & Phân quyền chặt chẽ</h2>
               <p className="text-gray-400 max-w-2xl mx-auto">Đảm bảo đúng người, đúng việc, đúng dữ liệu. Không ai có thể xem dữ liệu ngoài phạm vi cho phép.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 relative overflow-hidden group hover:border-red-500/50 transition-colors">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-bl-full group-hover:bg-red-500/20 transition-colors"></div>
                  <h3 className="text-xl font-bold mb-1 text-white">Admin</h3>
                  <div className="text-xs text-red-400 uppercase font-bold tracking-wider mb-6">Quản trị hệ thống</div>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex gap-2"><CheckCircle size={16} className="text-red-500 shrink-0" /> Tạo, sửa, xóa phòng ban</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-red-500 shrink-0" /> Quản lý User & Collection toàn hệ thống</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-red-500 shrink-0" /> Giám sát toàn bộ hoạt động</li>
                  </ul>
               </div>

               <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 relative overflow-hidden group hover:border-blue-500/50 transition-colors">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-bl-full group-hover:bg-blue-500/20 transition-colors"></div>
                  <h3 className="text-xl font-bold mb-1 text-white">Manager</h3>
                  <div className="text-xs text-blue-400 uppercase font-bold tracking-wider mb-6">Quản lý phòng ban</div>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex gap-2"><CheckCircle size={16} className="text-blue-500 shrink-0" /> Quản lý dữ liệu phòng ban phụ trách</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-blue-500 shrink-0" /> Upload tài liệu vào Collection</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-blue-500 shrink-0" /> Truy vấn toàn bộ dữ liệu phòng ban</li>
                  </ul>
               </div>

               <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 relative overflow-hidden group hover:border-green-500/50 transition-colors">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-bl-full group-hover:bg-green-500/20 transition-colors"></div>
                  <h3 className="text-xl font-bold mb-1 text-white">User</h3>
                  <div className="text-xs text-green-400 uppercase font-bold tracking-wider mb-6">Nhân viên</div>
                  <ul className="space-y-3 text-sm text-gray-300">
                    <li className="flex gap-2"><CheckCircle size={16} className="text-green-500 shrink-0" /> Truy vấn dữ liệu trong phòng ban</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-green-500 shrink-0" /> Upload file (nếu được cấp quyền)</li>
                    <li className="flex gap-2"><CheckCircle size={16} className="text-green-500 shrink-0" /> Xem câu trả lời trích xuất</li>
                  </ul>
               </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-white border-t border-gray-100">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">Sẵn sàng tối ưu hóa tri thức doanh nghiệp?</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Liên hệ với Hilab Technology ngay hôm nay để được demo trực tiếp hệ thống RAG System với dữ liệu mẫu của bạn.
            </p>
            <button className="px-10 py-5 bg-hilab-red text-white text-lg font-bold rounded-xl hover:bg-red-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              Liên hệ tư vấn miễn phí
            </button>
          </div>
        </section>

      </main>

      <footer className="bg-gray-50 border-t border-gray-200 py-12 text-sm text-gray-600">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-hilab-red rounded text-white font-bold flex items-center justify-center">H</div>
              <span className="font-bold text-gray-900 text-lg">Hilab Technology</span>
            </div>
            <p className="max-w-xs mb-4">Chuyên cung cấp các giải pháp AI và Phần mềm cho doanh nghiệp sản xuất và dịch vụ.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Sản phẩm</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-hilab-red">RAG System</a></li>
              <li><a href="#" className="hover:text-hilab-red">AI Consultant</a></li>
              <li><a href="#" className="hover:text-hilab-red">Smart Factory</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Liên hệ</h4>
            <ul className="space-y-2">
              <li>Hà Nội, Việt Nam</li>
              <li>contact@hilab.vn</li>
              <li>(+84) 987 654 321</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-200 text-center text-gray-500">
          © 2024 Hilab Technology JSC. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
