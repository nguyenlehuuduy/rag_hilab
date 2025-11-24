
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Search, Send, FileText, MoreVertical, MessageSquare, Folder, UploadCloud, Bell, ChevronDown, ChevronRight, Users, Box, FolderOpen } from 'lucide-react';

export const ChatInterfaceMockup = () => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden font-sans animate-fade-in-up">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">HI</div>
          <div>
            <h3 className="font-bold text-gray-900 text-sm">HICHAT Team</h3>
            <p className="text-xs text-green-500 flex items-center gap-1">● Online</p>
          </div>
        </div>
        <div className="flex gap-2">
           <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400"><Search size={18}/></button>
           <button className="p-2 hover:bg-gray-50 rounded-full text-gray-400"><MoreVertical size={18}/></button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="h-[400px] bg-gray-50 p-6 overflow-y-auto space-y-6">
        
        {/* User Message */}
        <div className="flex justify-end">
            <div className="bg-hilab-red text-white p-4 rounded-2xl rounded-tr-sm max-w-[80%] shadow-md">
                <p className="text-sm">Quy trình xin nghỉ phép và quy định làm thêm giờ như thế nào?</p>
                <div className="text-[10px] text-red-200 mt-1 text-right">10:42 AM</div>
            </div>
        </div>

        {/* AI Response */}
        <div className="flex justify-start items-start gap-3">
            <div className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center p-1 shadow-sm">
                <img src="https://www.svgrepo.com/show/306500/google-assistant.svg" alt="AI" className="w-full h-full opacity-80" />
            </div>
            <div className="bg-white border border-gray-200 p-5 rounded-2xl rounded-tl-sm max-w-[90%] shadow-sm">
                <div className="space-y-3 text-sm text-gray-700">
                    <p>Dựa trên tài liệu <span className="font-semibold text-hilab-red">Chính sách nhân sự 2024</span>:</p>
                    
                    <div>
                        <strong className="block text-gray-900 mb-1">1. Quy trình nghỉ phép:</strong>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600">
                            <li>Nhân viên tạo yêu cầu trên hệ thống HRM trước ít nhất 2 ngày.</li>
                            <li>Được Manager phê duyệt.</li>
                            <li>Trong trường hợp khẩn cấp, cần thông báo qua điện thoại trước 8:00 AM.</li>
                        </ul>
                    </div>

                    <div>
                        <strong className="block text-gray-900 mb-1">2. Quy định làm thêm giờ (OT):</strong>
                        <p className="text-gray-600">OT được tính hệ số 1.5 vào ngày thường và 2.0 vào cuối tuần. Tối đa không quá 40h/tháng.</p>
                    </div>
                </div>

                {/* Citation */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                    <div className="p-2 bg-red-50 rounded text-red-600">
                        <FileText size={16} />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-900">Sổ tay nhân viên_v2.pdf</div>
                        <div className="text-[10px] text-gray-500">Trang 15-18 • Độ chính xác 98%</div>
                    </div>
                </div>
                <div className="text-[10px] text-gray-400 mt-2">10:42 AM</div>
            </div>
        </div>

      </div>

      {/* Input Area */}
      <div className="bg-white p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-red-100 transition-all">
            <input 
                type="text" 
                placeholder="Đặt câu hỏi về tài liệu..." 
                className="flex-1 bg-transparent border-none outline-none text-sm px-2 text-gray-700"
            />
            <button className="bg-hilab-red text-white p-2 rounded-lg hover:bg-red-700 transition-colors shadow-sm">
                <Send size={18} />
            </button>
        </div>
        <div className="text-center mt-2">
            <p className="text-[10px] text-gray-400">AI có thể mắc lỗi. Vui lòng kiểm tra thông tin quan trọng.</p>
        </div>
      </div>
    </div>
  );
};

export const DashboardMockup = () => {
    return (
        <div className="w-full max-w-4xl mx-auto bg-gray-50 rounded-xl border border-gray-200 shadow-xl overflow-hidden flex flex-col md:flex-row h-[500px]">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-white border-r border-gray-200 flex flex-col">
                <div className="p-5 border-b border-gray-100">
                    <div className="font-bold text-gray-800 flex items-center gap-2">
                        <div className="w-6 h-6 bg-hilab-red rounded text-white flex items-center justify-center text-xs">H</div>
                        RAG System
                    </div>
                </div>
                <div className="p-4 space-y-1">
                    <div className="px-3 py-2 bg-red-50 text-hilab-red rounded-lg text-sm font-medium flex items-center gap-2 cursor-pointer">
                        <Folder size={16} /> Departments
                    </div>
                    <div className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center gap-2 cursor-pointer">
                        <MessageSquare size={16} /> Chat History
                    </div>
                    <div className="px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center gap-2 cursor-pointer">
                        <UploadCloud size={16} /> Uploads
                    </div>
                </div>
                <div className="mt-auto p-4 border-t border-gray-100">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                        <div>
                            <div className="text-xs font-bold text-gray-900">Admin User</div>
                            <div className="text-[10px] text-gray-500">System Admin</div>
                        </div>
                     </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Topbar */}
                <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
                    <h2 className="font-bold text-gray-800">My Departments</h2>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Bell size={20} className="text-gray-400" />
                            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        <button className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
                            Settings <ChevronDown size={14}/>
                        </button>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="p-6 overflow-y-auto bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                    <MessageSquare size={20} />
                                </div>
                                <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-full">ADMIN</span>
                            </div>
                            <h3 className="font-bold text-gray-900">HICHAT Team</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-4">Team phát triển sản phẩm HICHAT</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                <span className="text-[10px] text-gray-400">12 Collections</span>
                                <button className="text-xs font-bold text-purple-600 hover:underline">View Details →</button>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                    <Folder size={20} />
                                </div>
                                <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-full">MANAGER</span>
                            </div>
                            <h3 className="font-bold text-gray-900">Sales Team</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-4">Bộ phận kinh doanh & thị trường</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                <span className="text-[10px] text-gray-400">8 Collections</span>
                                <button className="text-xs font-bold text-blue-600 hover:underline">View Details →</button>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-pink-100 text-pink-600 rounded-lg">
                                    <Folder size={20} />
                                </div>
                                <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-full">USER</span>
                            </div>
                            <h3 className="font-bold text-gray-900">HR Team</h3>
                            <p className="text-xs text-gray-500 mt-1 mb-4">Bộ phận quản lý nhân sự</p>
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                <span className="text-[10px] text-gray-400">5 Collections</span>
                                <button className="text-xs font-bold text-pink-600 hover:underline">View Details →</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export const HierarchyExplorer = () => {
    return (
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden font-sans w-full max-w-md mx-auto">
            <div className="bg-gray-50 border-b border-gray-200 p-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="ml-4 text-xs font-medium text-gray-500 bg-white px-3 py-1 rounded border border-gray-200 flex-1 text-center">
                    Hilab RAG / HR Team / Policies
                </div>
            </div>
            
            <div className="p-4">
                {/* Level 1: Dept */}
                <div className="mb-2">
                    <div className="flex items-center gap-2 p-2 bg-red-50 text-hilab-red rounded-lg font-bold text-sm border border-red-100 cursor-pointer">
                        <ChevronDown size={16} />
                        <Users size={16} />
                        HR Department
                    </div>
                    
                    {/* Level 2: Collection */}
                    <div className="pl-6 pt-2 space-y-2 border-l-2 border-gray-100 ml-4">
                        <div className="flex items-center gap-2 p-2 bg-blue-50 text-blue-700 rounded-lg font-medium text-sm border border-blue-100 shadow-sm">
                            <ChevronDown size={14} />
                            <FolderOpen size={16} />
                            Chính sách & Quy định
                        </div>

                        {/* Level 3: Files */}
                        <div className="pl-6 pt-1 space-y-2 border-l-2 border-gray-100 ml-4">
                            <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600 cursor-pointer">
                                <FileText size={14} className="text-gray-400" />
                                <span>Quy_trinh_tuyen_dung_2024.pdf</span>
                                <span className="ml-auto text-[10px] text-gray-400">2.4 MB</span>
                            </div>
                             <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg text-sm text-green-700 font-medium border border-green-100 cursor-pointer">
                                <FileText size={14} className="text-green-600" />
                                <span>So_tay_nhan_vien.docx</span>
                                <span className="ml-auto text-[10px] text-green-600">Active</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg text-sm text-gray-600 cursor-pointer">
                                <FileText size={14} className="text-gray-400" />
                                <span>Bao_hiem_xa_hoi.pdf</span>
                                <span className="ml-auto text-[10px] text-gray-400">1.1 MB</span>
                            </div>
                        </div>

                        {/* Other Collections */}
                        <div className="flex items-center gap-2 p-2 hover:bg-gray-50 text-gray-500 rounded-lg font-medium text-sm cursor-pointer opacity-60">
                            <ChevronRight size={14} />
                            <Folder size={16} />
                            Hồ sơ nhân viên
                        </div>
                    </div>
                </div>

                {/* Other Departments */}
                <div className="mt-2 pt-2 border-t border-gray-100">
                     <div className="flex items-center gap-2 p-2 hover:bg-gray-50 text-gray-500 rounded-lg font-medium text-sm opacity-60">
                        <ChevronRight size={16} />
                        <Users size={16} />
                        Sales Team
                    </div>
                </div>
            </div>
        </div>
    )
}
