"use client";
import React, { useState } from 'react';
import { create } from 'zustand';
import { 
  LayoutDashboard, 
  PlusCircle, 
  ListTodo, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  ArrowLeft,
  ClipboardList,
  Sparkles,
  CalendarDays
} from 'lucide-react';

// --- 1. ZUSTAND STORE (Global State) ---
const useTodoStore = create((set) => ({
  todos: [
    { id: 1, title: "Learn Next.js", completed: true },
    { id: 2, title: "Master Zustand", completed: false },
    { id: 3, title: "Build a UI Library", completed: false },
  ],
  
  addTodo: (title) => set((state) => ({
    todos: [...state.todos, { id: Date.now(), title, completed: false }]
  })),

  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  })),

  deleteTodo: (id) => set((state) => ({
    todos: state.todos.filter((todo) => todo.id !== id)
  })),
}));

// --- 2. PAGE COMPONENTS ---

// PAGE 1: DASHBOARD
const Dashboard = ({ navigate }) => {
  const { todos } = useTodoStore();
  
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div className="space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 font-medium">Welcome back, here is your overview.</p>
        </div>
        <div className="hidden md:flex items-center text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full">
          <CalendarDays size={18} className="mr-2" />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
        </div>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Tasks" 
          count={total} 
          icon={<ClipboardList size={28} className="text-white" />} 
          gradient="bg-gradient-to-br from-indigo-500 to-purple-600"
          shadow="shadow-indigo-200"
        />
        <StatCard 
          title="Completed" 
          count={completed} 
          icon={<CheckCircle2 size={28} className="text-white" />} 
          gradient="bg-gradient-to-br from-emerald-400 to-teal-500"
          shadow="shadow-emerald-200"
        />
        <StatCard 
          title="Pending" 
          count={pending} 
          icon={<Circle size={28} className="text-white" />} 
          gradient="bg-gradient-to-br from-amber-400 to-orange-500"
          shadow="shadow-orange-200"
        />
      </div>

      {/* Navigation Section */}
      <div>
        <h3 className="text-lg font-bold text-slate-700 mb-4 uppercase tracking-wider text-xs">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NavCard 
            onClick={() => navigate('add')}
            title="Add Todo"
            desc="Create new tasks and get organized."
            icon={<PlusCircle size={32} />}
            colorClass="text-indigo-600 bg-indigo-50 group-hover:bg-indigo-600 group-hover:text-white"
          />
          <NavCard 
            onClick={() => navigate('manage')}
            title="Manage Todos"
            desc="Track progress and clean up your list."
            icon={<ListTodo size={32} />}
            colorClass="text-purple-600 bg-purple-50 group-hover:bg-purple-600 group-hover:text-white"
          />
        </div>
      </div>
    </div>
  );
};

// PAGE 2: ADD TODO
const AddTodoPage = ({ navigate }) => {
  const [text, setText] = useState('');
  const { addTodo } = useTodoStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
    // Using a simple timeout to show feedback before navigating (optional UI enhancement)
    const btn = document.getElementById('submit-btn');
    if(btn) {
       btn.innerText = "Added!";
       setTimeout(() => {
         navigate('dashboard'); // Redirecting back to dashboard for better flow
       }, 500);
    }
  };

  return (
    <div className="max-w-xl mx-auto animate-in slide-in-from-right duration-500">
      <button onClick={() => navigate('dashboard')} className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition font-medium group">
        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Dashboard
      </button>

      <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
        {/* Decorational background circle */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <Sparkles size={24} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">New Task</h2>
          </div>
          <p className="text-slate-500 mb-8 ml-1">What's on your mind today?</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Task Title</label>
              <input
                autoFocus
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g., Design new landing page..."
                className="w-full px-6 py-4 text-lg bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 outline-none transition-all placeholder:text-slate-400"
              />
            </div>
            <button 
              id="submit-btn"
              type="submit" 
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg rounded-2xl shadow-lg shadow-indigo-200 transform transition active:scale-[0.98] flex justify-center items-center gap-3"
            >
              <PlusCircle size={22} /> Create Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// PAGE 3: MANAGE TODOS
const ManageTodosPage = ({ navigate }) => {
  const { todos, toggleTodo, deleteTodo } = useTodoStore();

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right duration-500">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate('dashboard')} className="flex items-center text-slate-500 hover:text-indigo-600 transition font-medium group">
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Dashboard
        </button>
        <span className="bg-white shadow-sm border border-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          {todos.length} Active Tasks
        </span>
      </div>

      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800">Manage Tasks</h2>
        <p className="text-slate-500">Stay on top of your priorities.</p>
      </div>
      
      {todos.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <ClipboardList size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700">All caught up!</h3>
          <p className="text-slate-500 mb-6">You have no tasks on your list.</p>
          <button onClick={() => navigate('add')} className="text-indigo-600 font-bold hover:text-indigo-700 hover:underline">Create a new task</button>
        </div>
      ) : (
        <div className="space-y-3">
            {todos.map((todo) => (
              <div 
                key={todo.id} 
                className="group flex items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200"
              >
                <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleTodo(todo.id)}>
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                    ${todo.completed ? 'bg-emerald-100 text-emerald-600 scale-110' : 'bg-slate-100 text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-500'}
                  `}>
                    {todo.completed ? <CheckCircle2 size={20} className="stroke-[3]" /> : <Circle size={20} />}
                  </div>
                  <span className={`text-lg font-medium transition-all duration-300 ${todo.completed ? 'text-slate-400 line-through decoration-slate-300 decoration-2' : 'text-slate-700'}`}>
                    {todo.title}
                  </span>
                </div>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteTodo(todo.id); }}
                  className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                  aria-label="Delete task"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

// --- HELPER COMPONENTS ---

const StatCard = ({ title, count, icon, gradient, shadow }) => (
  <div className={`relative overflow-hidden ${gradient} p-6 rounded-3xl shadow-xl ${shadow} text-white transform hover:scale-[1.02] transition-transform duration-300`}>
    {/* Background Shapes */}
    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-20 rounded-full blur-2xl"></div>
    <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-20 h-20 bg-black opacity-10 rounded-full blur-2xl"></div>
    
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="font-medium text-white/80 text-sm uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-4xl font-black">{count}</h3>
      </div>
      <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner border border-white/30">
        {icon}
      </div>
    </div>
  </div>
);

const NavCard = ({ title, desc, icon, onClick, colorClass }) => (
  <button 
    onClick={onClick}
    className="group relative w-full p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 text-left overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <ArrowLeft className="rotate-180 text-slate-300" />
    </div>
    
    <div className="flex items-start gap-6">
      <div className={`p-4 rounded-2xl transition-colors duration-300 ${colorClass}`}>
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition-colors">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  </button>
);

// --- MAIN LAYOUT ---
export default function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-50/50 selection:bg-indigo-100 selection:text-indigo-700 font-sans text-slate-900 flex justify-center">
      {/* Dynamic Background Pattern */}
      <div className="fixed inset-0 z-[-1] opacity-40">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-50 to-transparent"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="w-full max-w-4xl p-6 md:p-12">
        {page === 'dashboard' && <Dashboard navigate={setPage} />}
        {page === 'add' && <AddTodoPage navigate={setPage} />}
        {page === 'manage' && <ManageTodosPage navigate={setPage} />}
      </div>
    </div>
  );
}