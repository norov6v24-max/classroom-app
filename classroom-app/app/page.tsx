"use client";

import React, { useState, useEffect } from 'react'; 
// 1. Edit (Харандаа) айконыг нэмж оруулав
import { Home, BookOpen, Users, CalendarCheck, MessageSquare, Plus, GraduationCap, ClipboardList, Clock, TrendingUp, X, Trash2, Edit } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qalmuicnzcnorgfdlvsu.supabase.co'; 
const supabaseKey = 'sb_publishable_8rgU4WB1xy83xPNZ5f5bgQ_kno40Xj5';
const supabase = createClient(supabaseUrl, supabaseKey);

export default function EduSystem() {
  const [activeTab, setActiveTab] = useState('learning');
  const [assignments, setAssignments] = useState<any[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('');
  
  // 2. Засварлаж буй даалгаврын ID-г хадгалах State
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchAssignments = async () => {
    const { data, error } = await supabase
      .from('assignments')
      .select('*')
      .order('id', { ascending: false }); 

    if (!error && data) {
      setAssignments(data);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  // 3. Шинэ даалгавар нэмэх товч дарах үед цонхыг хоосон нээх
  const handleOpenAddModal = () => {
    setEditingId(null);
    setNewTitle('');
    setNewSubject('');
    setIsModalOpen(true);
  };

  // 4. Засварлах товч дарах үед хуучин мэдээллийг цонхонд дуудаж нээх
  const handleEditClick = (item: any) => {
    setEditingId(item.id);
    setNewTitle(item.title);
    setNewSubject(item.subject);
    setIsModalOpen(true);
  };

  // 5. Хадгалах товчны функц (Нэмэх болон Засварлахыг хоёуланг нь хийнэ)
  const handleSaveAssignment = async (e: React.FormEvent) => {
    e.preventDefault(); 
    
    if (!newTitle || !newSubject) {
        alert("Даалгаврын нэр болон хичээлээ гүйцэд оруулна уу!");
        return;
    }

    if (editingId) {
      // Хэрэв ID байвал ЗАСВАРЛАХ (Update) үйлдэл хийнэ
      const { error } = await supabase
        .from('assignments')
        .update({ title: newTitle, subject: newSubject })
        .eq('id', editingId);

      if (error) {
        alert("Засварлахад алдаа гарлаа: " + error.message);
      } else {
        setIsModalOpen(false);
        fetchAssignments(); 
      }
    } else {
      // Хэрэв ID байхгүй бол ШИНЭЭР НЭМЭХ (Insert) үйлдэл хийнэ
      const { error } = await supabase
        .from('assignments')
        .insert([{ title: newTitle, subject: newSubject }]);

      if (error) {
        alert("Хадгалахад алдаа гарлаа: " + error.message);
      } else {
        setIsModalOpen(false);
        fetchAssignments(); 
      }
    }
  };

  const handleDeleteAssignment = async (id: number) => {
    const isConfirmed = window.confirm("Энэ даалгаврыг устгахдаа итгэлтэй байна уу?");
    if (!isConfirmed) return;

    const { error } = await supabase
      .from('assignments')
      .delete()
      .eq('id', id); 

    if (error) {
      alert("Устгахад алдаа гарлаа: " + error.message);
    } else {
      fetchAssignments();
    }
  };

  return (
    <div className="bg-slate-50 flex h-screen overflow-hidden text-slate-800 font-sans relative">
      
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col z-10">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-800">EduSystem</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-medium transition ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Home size={20} /> Дашбоард
          </button>
          <button onClick={() => setActiveTab('learning')} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-medium transition ${activeTab === 'learning' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <BookOpen size={20} /> Сургалтын төв
          </button>
          <button onClick={() => setActiveTab('students')} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-medium transition ${activeTab === 'students' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Users size={20} /> Сурагчид
          </button>
          <button onClick={() => setActiveTab('attendance')} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-medium transition ${activeTab === 'attendance' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <CalendarCheck size={20} /> Ирц бүртгэл
          </button>
          <button onClick={() => setActiveTab('feedback')} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left font-medium transition ${activeTab === 'feedback' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <MessageSquare size={20} /> Санал хүсэлт
          </button>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-8 relative z-0">
        
        {activeTab === 'learning' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <BookOpen className="text-blue-600" /> Сургалтын төв
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">Хичээл, даалгавар болон үнэлгээний удирдлага</p>
                </div>
                {/* ЭНД НЭМЭХ ЦОНХОО ДУУДДАГ БОЛГОВ */}
                <button onClick={handleOpenAddModal} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition shadow-lg shadow-blue-200">
                    <Plus size={20} className="mr-2" /> Шинэ даалгавар
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-indigo-50 rounded-xl text-indigo-600"><ClipboardList size={24} /></div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Идэвхтэй даалгавар</p>
                        <p className="text-2xl font-bold text-slate-800">{assignments.length}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-orange-50 rounded-xl text-orange-600"><Clock size={24} /></div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Шалгах шаардлагатай</p>
                        <p className="text-2xl font-bold text-slate-800">28</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-green-50 rounded-xl text-green-600"><TrendingUp size={24} /></div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Ангийн дундаж ахиц</p>
                        <p className="text-2xl font-bold text-slate-800">86%</p>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Бүртгэлтэй даалгаврууд</h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
                    {assignments.length === 0 ? (
                        <div className="p-6 text-center text-slate-500">
                            Одоогоор даалгавар бүртгэгдээгүй байна.
                        </div>
                    ) : (
                        assignments.map((item, index) => (
                            <div key={item.id || index} className="p-4 hover:bg-slate-50 transition flex justify-between items-center group">
                                <div>
                                    <p className="font-bold text-slate-800">{item.title}</p>
                                    <p className="text-sm text-slate-500">{item.subject}</p>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                                    {/* 6. ЗАСВАРЛАХ ТОВЧЛУУР */}
                                    <button 
                                        onClick={() => handleEditClick(item)}
                                        className="text-slate-400 hover:text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition"
                                        title="Засварлах"
                                    >
                                        <Edit size={20} />
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteAssignment(item.id)}
                                        className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                                        title="Устгах"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

          </div>
        )}

      </main>

      {/* МЭДЭЭЛЭЛ НЭМЭХ / ЗАСВАРЛАХ ЦОНХ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                <div className="flex justify-between items-center p-6 border-b border-slate-100">
                    <h2 className="text-xl font-bold text-slate-800">
                        {editingId ? 'Даалгавар засварлах' : 'Шинэ даалгавар нэмэх'}
                    </h2>
                    <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition">
                        <X size={24} />
                    </button>
                </div>
                
                <form onSubmit={handleSaveAssignment} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Даалгаврын нэр</label>
                        <input 
                            type="text" 
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                            placeholder="Жнь: Тэгшитгэл бодох"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Хичээл</label>
                        <input 
                            type="text" 
                            value={newSubject}
                            onChange={(e) => setNewSubject(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                            placeholder="Жнь: Математик"
                        />
                    </div>
                    <div className="pt-4 flex gap-3">
                        <button 
                            type="button" 
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition"
                        >
                            Цуцлах
                        </button>
                        <button 
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                        >
                            {editingId ? 'Хадгалах' : 'Нэмэх'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}

    </div>
  );
}