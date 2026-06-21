import React, { useState, useMemo } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from "recharts";
import { 
  LayoutDashboard, Package, ShoppingCart, Users, FileText, 
  MessageSquare, Settings, CreditCard, BadgePercent, Search, Bell, Trash2, Plus, CheckCircle, Clock,
  User, Shield, Key, Eye, HelpCircle, ToggleLeft, Globe, Sliders, List, Edit, Eye as ViewIcon, AlertCircle
} from "lucide-react";

// --- STYLING CONSTANTS ---
const S = {
  card: "bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300",
  th: "text-left pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50",
  td: "py-4 text-xs font-bold border-b border-slate-50 text-slate-600",
  badge: (s) => {
    const colors = {
      InStock: "bg-emerald-100 text-emerald-700", Low: "bg-amber-100 text-amber-700", Out: "bg-rose-100 text-rose-700",
      Delivered: "bg-emerald-500 text-white", Shipped: "bg-blue-500 text-white", Pending: "bg-amber-500 text-white",
      Resolved: "bg-emerald-100 text-emerald-700", VIP: "bg-purple-100 text-purple-700", Paid: "bg-emerald-100 text-emerald-700",
      Active: "bg-emerald-100 text-emerald-700", Inactive: "bg-slate-100 text-slate-600"
    };
    return `px-3 py-1 rounded-full text-[10px] font-black ${colors[s] || "bg-slate-100"}`;
  }
};

export default function SmartStockV7() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // --- SETTINGS SUB-TAB STATE ---
  const [settingsActiveSubTab, setSettingsActiveSubTab] = useState("Profile Settings");
  const [settingsSuccessMessage, setSettingsSuccessMessage] = useState("");

  // --- EMPLOYEE STATE & MODULE LOGIC ---
  const [employees, setEmployees] = useState([
    { employeeId: "EMP-001", fullName: "Horia Fatima", email: "horia@comsats.edu.pk", phone: "+92 301 1234567", department: "Computer Science", designation: "Lead Developer", salary: 180000, joiningDate: "2024-01-15", status: "Active" },
    { employeeId: "EMP-002", fullName: "Naveed Iqbal", email: "naveed@comsats.edu.pk", phone: "+92 302 7654321", department: "Operations", designation: "Inventory Manager", salary: 95000, joiningDate: "2024-06-10", status: "Active" },
    { employeeId: "EMP-003", fullName: "Hasham Ul Haq", email: "hasham@comsats.edu.pk", phone: "+92 303 9876543", department: "Customer Support", designation: "Support Supervisor", salary: 85000, joiningDate: "2025-02-01", status: "Active" },
    { employeeId: "EMP-004", fullName: "Ali Khan", email: "ali.khan@sahiwal.pk", phone: "+92 304 4567891", department: "Computer Science", designation: "AI Specialist", salary: 160000, joiningDate: "2025-08-20", status: "Active" },
    { employeeId: "EMP-005", fullName: "Ayesha Sana", email: "ayesha.s@smartstock.com", phone: "+92 305 3216549", department: "Finance", designation: "Accountant", salary: 110000, joiningDate: "2023-11-05", status: "Inactive" },
  ]);

  const [employeeSearch, setEmployeeSearch] = useState("");
  const [employeeDeptFilter, setEmployeeDeptFilter] = useState("All");
  const [employeeSortField, setEmployeeSortField] = useState("fullName");
  const [empCurrentPage, setEmpCurrentPage] = useState(1);
  const empItemsPerPage = 4;

  // Employee Form Modals
  const [isEmpModalOpen, setIsEmpModalOpen] = useState(false);
  const [empModalMode, setEmpModalMode] = useState("add"); // add, edit, view
  const [selectedEmp, setSelectedEmp] = useState(null);

  // Form Field States
  const [empForm, setEmpForm] = useState({
    fullName: "", email: "", phone: "", department: "Computer Science", designation: "", salary: "", joiningDate: "", status: "Active"
  });

  // --- 1. BULK INVENTORY (25 Unique Products/Images) ---
  const [products, setProducts] = useState([
    { id: 1, name: "Premium Milk 1L", price: 210, stock: 45, cat: "Dairy", status: "InStock", img: "https://images.unsplash.com/photo-1550583724-1255818c0533?w=400" },
    { id: 2, name: "Red Apples 1kg", price: 320, stock: 8, cat: "Fruits", status: "Low", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?w=400" },
    { id: 3, name: "Greek Yogurt", price: 450, stock: 0, cat: "Dairy", status: "Out", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400" },
    { id: 4, name: "Brown Bread", price: 180, stock: 20, cat: "Bakery", status: "InStock", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400" },
    { id: 5, name: "Olive Oil 1L", price: 2450, stock: 15, cat: "Pantry", status: "InStock", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400" },
    { id: 6, name: "Basmati Rice 5kg", price: 1850, stock: 5, cat: "Grains", status: "Low", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400" },
    { id: 7, name: "Swiss Chocolate", price: 550, stock: 30, cat: "Snacks", status: "InStock", img: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400" },
    { id: 8, name: "Green Tea Box", price: 890, stock: 12, cat: "Beverages", status: "InStock", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400" },
    { id: 9, name: "Organic Eggs (12)", price: 380, stock: 40, cat: "Dairy", status: "InStock", img: "https://images.unsplash.com/photo-1587486916763-eb91040824ec?w=400" },
    { id: 10, name: "Cheddar Cheese", price: 1200, stock: 2, cat: "Dairy", status: "Low", img: "https://images.unsplash.com/photo-1486297678162-ad2a19b0584d?w=400" },
    { id: 11, name: "Fresh Strawberries", price: 600, stock: 15, cat: "Fruits", status: "InStock", img: "https://images.unsplash.com/photo-1464960350463-98239d046924?w=400" },
    { id: 12, name: "Orange Juice", price: 400, stock: 25, cat: "Beverages", status: "InStock", img: "https://images.unsplash.com/photo-1621506289937-9ca14201af5d?w=400" },
    { id: 13, name: "Whole Chicken 1kg", price: 750, stock: 10, cat: "Meat", status: "InStock", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400" },
    { id: 14, name: "Detergent Powder", price: 950, stock: 50, cat: "Household", status: "InStock", img: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400" },
    { id: 15, name: "Peanut Butter", price: 800, stock: 18, cat: "Pantry", status: "InStock", img: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400" },
    { id: 16, name: "Pasta Fusilli", price: 350, stock: 30, cat: "Grains", status: "InStock", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400" },
    { id: 17, name: "Frozen Peas", price: 280, stock: 12, cat: "Frozen", status: "InStock", img: "https://images.unsplash.com/photo-1551028150-64b9f398f678?w=400" },
    { id: 18, name: "Mineral Water", price: 90, stock: 100, cat: "Beverages", status: "InStock", img: "https://images.unsplash.com/photo-1560023907-5f339617ea30?w=400" },
    { id: 19, name: "Potato Chips", price: 150, stock: 60, cat: "Snacks", status: "InStock", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400" },
    { id: 20, name: "Honey 500g", price: 1100, stock: 7, cat: "Pantry", status: "Low", img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400" },
    { id: 21, name: "Avocado 1pc", price: 300, stock: 4, cat: "Fruits", status: "Low", img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400" },
    { id: 22, name: "Shampoo 400ml", price: 1250, stock: 22, cat: "Personal Care", status: "InStock", img: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400" },
    { id: 23, name: "Toothpaste", price: 450, stock: 40, cat: "Personal Care", status: "InStock", img: "https://images.unsplash.com/photo-1559594864-4ef309b4893b?w=400" },
    { id: 24, name: "Floor Cleaner", price: 850, stock: 15, cat: "Household", status: "InStock", img: "https://images.unsplash.com/photo-1584622781564-1d9876a1df02?w=400" },
    { id: 25, name: "Black Coffee", price: 1400, stock: 10, cat: "Beverages", status: "InStock", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400" },
  ]);

  // --- 2. BULK ORDERS (22 Records) ---
  const [orders] = useState(Array.from({ length: 22 }).map((_, i) => ({
    id: `ORD-88${i + 1}`,
    customer: ["Kamran Malik", "Sana Ahmed", "Zainab Bibi", "Hamza Raza", "Mustafa Gilani"][i % 5],
    total: (Math.random() * 9000 + 400).toFixed(0),
    status: ["Pending", "Shipped", "Delivered"][i % 3],
    date: `2026-04-${(i % 28) + 1}`,
    items: Math.floor(Math.random() * 5) + 1
  })));

  // --- 3. BULK CUSTOMERS (20 Records) ---
  const customers = Array.from({ length: 20 }).map((_, i) => ({
    id: `CUST-99${i}`,
    name: ["Bilal", "Ayesha", "Umer", "Fatima", "Hassan", "Sara"][i % 6] + " " + (i + 1),
    email: `client${i}@sahiwal.pk`,
    spent: (Math.random() * 60000 + 5000).toFixed(0),
    orders: Math.floor(Math.random() * 15) + 2,
    type: i % 5 === 0 ? "VIP" : "Regular"
  }));

  // --- 4. BULK COMPLAINTS (10 Records) ---
  const complaints = Array.from({ length: 10 }).map((_, i) => ({
    id: `TKT-70${i}`,
    user: ["Hassan", "Sara", "Umer"][i % 3],
    issue: ["Damaged Bread", "Late Delivery", "Wrong Item Size", "Payment Error"][i % 4],
    status: i % 2 === 0 ? "Resolved" : "Pending",
    date: `${i+1} hour ago`
  }));

  // --- 5. BULK PAYMENTS (15 Records) ---
  const payments = Array.from({ length: 15 }).map((_, i) => ({
    id: `TXN-55${i}`,
    method: ["JazzCash", "EasyPaisa", "Bank Transfer", "COD"][i % 4],
    amount: (Math.random() * 15000 + 200).toFixed(0),
    status: "Paid",
    date: "April 04, 2026"
  }));

  // --- EMPLOYEE FILTERING / SORTING LOGIC ---
  const filteredEmployees = useMemo(() => {
    return employees
      .filter(emp => {
        const matchesSearch = emp.fullName.toLowerCase().includes(employeeSearch.toLowerCase()) ||
                              emp.email.toLowerCase().includes(employeeSearch.toLowerCase()) ||
                              emp.employeeId.toLowerCase().includes(employeeSearch.toLowerCase());
        const matchesDept = employeeDeptFilter === "All" || emp.department === employeeDeptFilter;
        return matchesSearch && matchesDept;
      })
      .sort((a, b) => {
        if (employeeSortField === "fullName") {
          return a.fullName.localeCompare(b.fullName);
        } else if (employeeSortField === "salary") {
          return b.salary - a.salary;
        } else {
          return a.employeeId.localeCompare(b.employeeId);
        }
      });
  }, [employees, employeeSearch, employeeDeptFilter, employeeSortField]);

  const paginatedEmployees = useMemo(() => {
    const startIndex = (empCurrentPage - 1) * empItemsPerPage;
    return filteredEmployees.slice(startIndex, startIndex + empItemsPerPage);
  }, [filteredEmployees, empCurrentPage]);

  const totalEmpPages = Math.ceil(filteredEmployees.length / empItemsPerPage) || 1;

  // --- SETTINGS FORM SUBMIT HANDLER ---
  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSettingsSuccessMessage("Settings updated successfully!");
    setTimeout(() => setSettingsSuccessMessage(""), 4000);
  };

  // --- EMPLOYEE MUTATION HANDLERS ---
  const handleOpenEmpModal = (mode, emp = null) => {
    setEmpModalMode(mode);
    if (emp) {
      setSelectedEmp(emp);
      setEmpForm({ ...emp });
    } else {
      setSelectedEmp(null);
      setEmpForm({
        fullName: "", email: "", phone: "", department: "Computer Science", designation: "", salary: "", joiningDate: "", status: "Active"
      });
    }
    setIsEmpModalOpen(true);
  };

  const handleSaveEmployee = (e) => {
    e.preventDefault();
    if (!empForm.fullName || !empForm.email || !empForm.designation) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    if (empModalMode === "add") {
      const nextIdNum = employees.length + 1;
      const newEmp = {
        ...empForm,
        employeeId: `EMP-00${nextIdNum}`,
        salary: Number(empForm.salary) || 0
      };
      setEmployees([...employees, newEmp]);
    } else if (empModalMode === "edit") {
      setEmployees(employees.map(emp => emp.employeeId === selectedEmp.employeeId ? { ...empForm, salary: Number(empForm.salary) || 0 } : emp));
    }
    setIsEmpModalOpen(false);
  };

  const handleDeleteEmployee = (empId) => {
    if (window.confirm(`Are you sure you want to remove employee ${empId}?`)) {
      setEmployees(employees.filter(emp => emp.employeeId !== empId));
    }
  };

  const addToCart = (p) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === p.id);
      if (exists) return prev.map(item => item.id === p.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  // Fallback image processor configuration
  const handleImgFallback = (e) => {
    e.currentTarget.src = "https://via.placeholder.com/400x300?text=No+Image";
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col fixed h-full z-30 shadow-sm">
        <div className="p-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-[1.2rem] flex items-center justify-center text-white font-black shadow-lg shadow-indigo-100">S7</div>
          <span className="text-2xl font-black tracking-tighter uppercase">SMART<span className="text-indigo-600">STOCK</span></span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          {[
            { id: 'Dashboard', icon: <LayoutDashboard size={20}/> },
            { id: 'Inventory', icon: <Package size={20}/> },
            { id: 'Sales', icon: <BadgePercent size={20}/> },
            { id: 'Orders', icon: <ShoppingCart size={20}/> },
            { id: 'Payments', icon: <CreditCard size={20}/> },
            { id: 'Customers', icon: <Users size={20}/> },
            { id: 'Reports', icon: <FileText size={20}/> },
            { id: 'Complaints', icon: <MessageSquare size={20}/> },
            { id: 'Employees', icon: <Users size={20}/> },
            { id: 'Settings', icon: <Settings size={20}/> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] font-black text-[12px] tracking-wide transition-all ${activeTab === tab.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 scale-105' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              {tab.icon} {tab.id.toUpperCase()}
            </button>
          ))}
        </nav>

        <div className="p-6">
          <button onClick={() => setIsCartOpen(true)} className="w-full bg-emerald-500 text-white p-5 rounded-[2rem] font-black text-[11px] flex justify-between items-center shadow-lg hover:bg-emerald-600 transition-all uppercase">
            <span>Open Cart</span>
            <span className="bg-white/20 px-3 py-1 rounded-full">{cart.length}</span>
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT ELEMENT --- */}
      <main className="ml-72 flex-1 p-10 min-w-0">
        
        {/* NAVBAR */}
        <header className="flex justify-between items-center mb-10 gap-4">
          <div className="relative w-[450px]">
            <input type="text" placeholder="Search anything in SmartStock..." className="w-full bg-white border border-slate-100 rounded-[2rem] py-4 px-14 text-xs font-bold focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-sm transition-all" onChange={(e) => setSearchQuery(e.target.value)} />
            <Search className="w-5 h-5 absolute left-6 top-4 text-slate-300" />
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <div className="p-3 bg-white rounded-2xl border border-slate-100 relative cursor-pointer hover:bg-slate-50 transition-colors"><Bell size={20} className="text-slate-400"/><div className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></div></div>
            <div className="flex items-center gap-4 pl-6 border-l border-slate-200">
               <div className="text-right"><p className="text-sm font-black">Haseeb</p><p className="text-[10px] text-indigo-600 font-black uppercase">Super Admin</p></div>
               <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-sm">H</div>
            </div>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          {/* 1. DASHBOARD */}
          {activeTab === "Dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[{l: "Gross Revenue", v: "PKR 1.48M", c: "indigo"}, {l: "Total Orders", v: "2,481", c: "emerald"}, {l: "Active Users", v: "1,102", c: "blue"}, {l: "Stock Alert", v: "14 Items", c: "rose"}].map(x => (
                  <div key={x.l} className={S.card}>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{x.l}</p>
                    <h2 className="text-3xl font-black mt-2 tracking-tighter">{x.v}</h2>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full w-fit">+18.4% Week</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className={`${S.card} lg:col-span-2`}>
                   <h3 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-widest">Revenue Analytics</h3>
                   <div className="h-80 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[{n:'Apr 01', s:4000}, {n:'Apr 02', s:7000}, {n:'Apr 03', s:5500}, {n:'Apr 04', s:9000}]}>
                          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient></defs>
                          <XAxis dataKey="n" axisLine={false} tickLine={false} fontSize={10} tick={{fill: '#94a3b8', fontWeight: 'bold'}} />
                          <YAxis axisLine={false} tickLine={false} fontSize={10} tick={{fill: '#94a3b8', fontWeight: 'bold'}} />
                          <Tooltip />
                          <Area type="monotone" dataKey="s" stroke="#6366f1" strokeWidth={5} fill="url(#g)" />
                        </AreaChart>
                     </ResponsiveContainer>
                   </div>
                </div>
                <div className={S.card}>
                   <h3 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-widest">Recent Activity</h3>
                   <div className="space-y-6">
                      {complaints.slice(0, 5).map(c => (
                        <div key={c.id} className="flex gap-4 items-start">
                           <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0"><Clock size={16} className="text-slate-400"/></div>
                           <div><p className="text-[11px] font-black uppercase text-slate-700">{c.user} raised ticket</p><p className="text-[10px] text-slate-400 font-semibold">{c.issue}</p></div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. INVENTORY */}
          {activeTab === "Inventory" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <h2 className="text-2xl font-black uppercase tracking-tight">Inventory Ledger <span className="text-indigo-400 ml-2">({products.length})</span></h2>
                <button onClick={() => setProducts([{id: Date.now(), name: "New Arrival Spec", price: 250, stock: 15, cat: "Misc", status: "InStock", img: ""}, ...products])} className="bg-indigo-600 text-white px-8 py-4 rounded-[2rem] font-black text-xs shadow-xl shadow-indigo-100 flex items-center gap-2 hover:bg-indigo-700 transition-all hover:scale-105 uppercase self-start">
                  <Plus size={18}/> ADD NEW PRODUCT
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                  <div key={p.id} className={`${S.card} group relative overflow-hidden flex flex-col justify-between`}>
                    <div>
                      <div className="h-44 -mx-6 -mt-6 mb-6 overflow-hidden bg-slate-100 border-b border-slate-50 relative">
                        <img src={p.img} onError={handleImgFallback} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={p.name} />
                      </div>
                      <button onClick={() => deleteProduct(p.id)} className="absolute top-4 right-4 bg-white p-3 rounded-2xl text-rose-500 opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:bg-rose-500 hover:text-white"><Trash2 size={16}/></button>
                      <div className="flex justify-between items-start mb-2 gap-2"><h4 className="font-black text-sm text-slate-800 line-clamp-1">{p.name}</h4><span className={S.badge(p.status)}>{p.status}</span></div>
                      <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-6">{p.cat} • {p.stock} STOCK</p>
                    </div>
                    <div className="flex justify-between items-center mt-auto pt-2 border-t border-slate-50"><span className="text-lg font-black text-slate-900">PKR {p.price}</span><button onClick={() => addToCart(p)} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-[10px] font-black hover:bg-indigo-600 transition-all uppercase tracking-wider">Add to Cart</button></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. SALES */}
          {activeTab === "Sales" && (
             <div className="space-y-8">
                <div className={S.card}>
                   <h3 className="text-xs font-black text-slate-400 uppercase mb-8 tracking-widest">Monthly Growth Statistics</h3>
                   <div className="h-96 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[{n:'Jan', v:45000}, {n:'Feb', v:52000}, {n:'Mar', v:48000}, {n:'Apr', v:61000}]}>
                           <XAxis dataKey="n" fontSize={11} axisLine={false} tickLine={false} tick={{fontWeight: '900', fill: '#64748b'}} />
                           <Tooltip cursor={{fill: '#f8fafc'}} />
                           <Bar dataKey="v" fill="#6366f1" radius={[12, 12, 0, 0]} barSize={50} />
                        </BarChart>
                     </ResponsiveContainer>
                   </div>
                </div>
             </div>
          )}

          {/* 4. ORDERS */}
          {activeTab === "Orders" && (
            <div className={`${S.card} overflow-x-auto`}>
               <table className="w-full min-w-[600px]">
                 <thead><tr><th className={S.th}>Order ID</th><th className={S.th}>Customer</th><th className={S.th}>Items</th><th className={S.th}>Date</th><th className={S.th}>Total</th><th className={S.th}>Status</th></tr></thead>
                 <tbody>{orders.map(o => (
                    <tr key={o.id} className="hover:bg-slate-50/80 transition-all"><td className={`${S.td} text-indigo-600 font-black`}>{o.id}</td><td className={`${S.td} uppercase tracking-tighter text-slate-700`}>{o.customer}</td><td className={S.td}>{o.items} Pcs</td><td className={S.td}>{o.date}</td><td className={`${S.td} text-slate-900 font-extrabold`}>PKR {o.total}</td><td className={S.td}><span className={S.badge(o.status)}>{o.status}</span></td></tr>
                 ))}</tbody>
               </table>
            </div>
          )}

          {/* 5. PAYMENTS */}
          {activeTab === "Payments" && (
            <div className="space-y-8">
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                  {['JazzCash', 'EasyPaisa', 'Bank Transfer'].map(m => (
                    <div key={m} className={`${S.card} border-b-4 border-b-indigo-500`}>
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-2">{m} Total</p>
                       <h3 className="text-2xl font-black tracking-tighter text-slate-800">PKR 142,500</h3>
                    </div>
                  ))}
               </div>
               <div className={`${S.card} overflow-x-auto`}>
                  <table className="w-full min-w-[500px]">
                    <thead><tr><th className={S.th}>Txn ID</th><th className={S.th}>Method</th><th className={S.th}>Amount</th><th className={S.th}>Status</th><th className={S.th}>Date</th></tr></thead>
                    <tbody>{payments.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/50"><td className={S.td}>{p.id}</td><td className={`${S.td} font-black uppercase text-indigo-600`}>{p.method}</td><td className={`${S.td} text-slate-900 font-extrabold`}>PKR {p.amount}</td><td className={S.td}><span className={S.badge(p.status)}>{p.status}</span></td><td className={S.td}>{p.date}</td></tr>
                    ))}</tbody>
                  </table>
               </div>
            </div>
          )}

          {/* 6. CUSTOMERS */}
          {activeTab === "Customers" && (
            <div className={`${S.card} overflow-x-auto`}>
               <table className="w-full min-w-[600px]">
                 <thead><tr><th className={S.th}>Customer</th><th className={S.th}>Email</th><th className={S.th}>Total Spent</th><th className={S.th}>Orders</th><th className={S.th}>Tier</th></tr></thead>
                 <tbody>{customers.map(c => (
                    <tr key={c.id} className="hover:bg-slate-50/50"><td className={`${S.td} uppercase tracking-tighter text-slate-800`}>{c.name}</td><td className={S.td}>{c.email}</td><td className={`${S.td} text-slate-900 font-black`}>PKR {c.spent}</td><td className={S.td}>{c.orders}</td><td className={S.td}><span className={S.badge(c.type)}>{c.type}</span></td></tr>
                 ))}</tbody>
               </table>
            </div>
          )}

          {/* 7. REPORTS */}
          {activeTab === "Reports" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className={S.card}><h3 className="text-xs font-black text-slate-400 uppercase mb-8">Inventory Aging</h3>
                 <div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={[{n:'W1', v:20}, {n:'W2', v:40}, {n:'W3', v:30}, {n:'W4', v:70}]}><XAxis dataKey="n" tick={{fill: '#94a3b8', fontWeight: 'bold'}} fontSize={10}/><Tooltip/><Line type="monotone" dataKey="v" stroke="#6366f1" strokeWidth={4} dot={{r: 6, fill: '#6366f1'}}/></LineChart></ResponsiveContainer></div>
               </div>
               <div className={S.card}><h3 className="text-xs font-black text-slate-400 uppercase mb-8">Stock Distribution</h3>
                 <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{n:'Dairy', v:400}, {n:'Meat', v:150}, {n:'Pantry', v:300}]}><XAxis dataKey="n" tick={{fill: '#94a3b8', fontWeight: 'bold'}} fontSize={10}/><Tooltip/><Bar dataKey="v" fill="#10b981" radius={[8, 8, 0, 0]}/></BarChart></ResponsiveContainer></div>
               </div>
            </div>
          )}

          {/* 8. COMPLAINTS */}
          {activeTab === "Complaints" && (
            <div className="space-y-4">
               {complaints.map(c => (
                 <div key={c.id} className={`${S.card} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}>
                    <div className="flex items-center gap-6">
                       <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-slate-400 shrink-0">{c.id.split('-')[1]}</div>
                       <div><h4 className="text-xs font-black uppercase text-indigo-600">{c.user} - {c.issue}</h4><p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Raised: {c.date}</p></div>
                    </div>
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end"><span className={S.badge(c.status)}>{c.status}</span><button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase hover:bg-indigo-600 transition-all">View Ticket</button></div>
                 </div>
               ))}
            </div>
          )}

          {/* 9. NEW EMPLOYEE MANAGEMENT MODULE */}
          {activeTab === "Employees" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-slate-800">Employee Register</h2>
                  <p className="text-xs text-slate-400 font-bold">Manage workforce profiles, roles, departments, and scaling criteria.</p>
                </div>
                <button onClick={() => handleOpenEmpModal("add")} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-[1.5rem] font-black text-xs shadow-md transition-all flex items-center gap-2 uppercase tracking-wider self-start sm:self-auto">
                  <Plus size={16} /> Add New Employee
                </button>
              </div>

              {/* Filtering Controls Widget */}
              <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-4">
                <div className="relative w-full md:w-72">
                  <input type="text" placeholder="Search by ID, name, email..." value={employeeSearch} onChange={(e) => { setEmployeeSearch(e.target.value); setEmpCurrentPage(1); }} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-300" />
                </div>
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto md:ml-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Dept:</span>
                    <select value={employeeDeptFilter} onChange={(e) => { setEmployeeDeptFilter(e.target.value); setEmpCurrentPage(1); }} className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs font-black text-slate-600 focus:outline-none">
                      <option value="All">All Departments</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Operations">Operations</option>
                      <option value="Customer Support">Customer Support</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Sort:</span>
                    <select value={employeeSortField} onChange={(e) => setEmployeeSortField(e.target.value)} className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs font-black text-slate-600 focus:outline-none">
                      <option value="fullName">Name (A-Z)</option>
                      <option value="employeeId">Employee ID</option>
                      <option value="salary">Salary (Highest)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Master Employees Data Grid Container */}
              <div className={`${S.card} overflow-x-auto`}>
                {paginatedEmployees.length === 0 ? (
                  <div className="text-center py-16">
                    <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-400 font-black text-xs uppercase tracking-widest">No matching workforce records uncovered</p>
                  </div>
                ) : (
                  <table className="w-full min-w-[800px]">
                    <thead>
                      <tr>
                        <th className={S.th}>ID</th>
                        <th className={S.th}>Full Name</th>
                        <th className={S.th}>Contact Profile</th>
                        <th className={S.th}>Department & Role</th>
                        <th className={S.th}>Salary (PKR)</th>
                        <th className={S.th}>Joining Date</th>
                        <th className={S.th}>Status</th>
                        <th className="text-right pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedEmployees.map((emp) => (
                        <tr key={emp.employeeId} className="hover:bg-slate-50/60 transition-colors">
                          <td className={`${S.td} text-indigo-600 font-extrabold`}>{emp.employeeId}</td>
                          <td className={`${S.td} text-slate-800 text-[13px]`}>{emp.fullName}</td>
                          <td className={S.td}>
                            <div className="font-semibold text-slate-600">{emp.email}</div>
                            <div className="text-[10px] text-slate-400 font-medium">{emp.phone}</div>
                          </td>
                          <td className={S.td}>
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-bold mr-1">{emp.department}</span>
                            <div className="text-slate-500 font-medium mt-0.5">{emp.designation}</div>
                          </td>
                          <td className={`${S.td} text-slate-900 font-black`}>{emp.salary.toLocaleString()}</td>
                          <td className={S.td}>{emp.joiningDate}</td>
                          <td className={S.td}><span className={S.badge(emp.status)}>{emp.status}</span></td>
                          <td className="py-4 text-right border-b border-slate-50 whitespace-nowrap">
                            <div className="flex justify-end gap-1.5">
                              <button onClick={() => handleOpenEmpModal("view", emp)} title="View Detail" className="p-1.5 bg-slate-50 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors"><ViewIcon size={14} /></button>
                              <button onClick={() => handleOpenEmpModal("edit", emp)} title="Edit Configuration" className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg transition-colors"><Edit size={14} /></button>
                              <button onClick={() => handleDeleteEmployee(emp.employeeId)} title="Remove Profile" className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"><Trash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Micro Pagination Layer */}
              {filteredEmployees.length > 0 && (
                <div className="flex justify-between items-center bg-white border border-slate-100 px-6 py-4 rounded-2xl">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Showing {paginatedEmployees.length} of {filteredEmployees.length} Profiles</p>
                  <div className="flex gap-2">
                    <button disabled={empCurrentPage === 1} onClick={() => setEmpCurrentPage(p => p - 1)} className="px-3 py-1.5 bg-slate-100 text-slate-600 font-bold text-xs rounded-lg disabled:opacity-50 hover:bg-slate-200 transition-colors">Prev</button>
                    <div className="flex items-center text-xs font-black text-slate-700 px-2">Page {empCurrentPage} / {totalEmpPages}</div>
                    <button disabled={empCurrentPage === totalEmpPages} onClick={() => setEmpCurrentPage(p => p + 1)} className="px-3 py-1.5 bg-slate-100 text-slate-600 font-bold text-xs rounded-lg disabled:opacity-50 hover:bg-slate-200 transition-colors">Next</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 10. ENTERPRISE REDESIGNED SETTINGS MODULE */}
          {activeTab === "Settings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-slate-800">System Preferences Hub</h2>
                <p className="text-xs text-slate-400 font-bold">Configure corporate defaults, account validation protocols, and localization presets.</p>
              </div>

              {settingsSuccessMessage && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs font-black flex items-center gap-2 animate-in fade-in">
                  <CheckCircle size={16} className="text-emerald-600" /> {settingsSuccessMessage}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                {/* Left Side Tab Bar */}
                <div className="bg-white rounded-3xl border border-slate-100 p-4 space-y-1 shadow-sm">
                  {[
                    { name: "Profile Settings", icon: <User size={15} /> },
                    { name: "Account Settings", icon: <Sliders size={15} /> },
                    { name: "Change Password", icon: <Key size={15} /> },
                    { name: "Notification Settings", icon: <Bell size={15} /> },
                    { name: "Privacy Settings", icon: <Eye size={15} /> },
                    { name: "Security Settings", icon: <Shield size={15} /> },
                    { name: "Theme Settings", icon: <ToggleLeft size={15} /> },
                    { name: "Language Settings", icon: <Globe size={15} /> },
                    { name: "System Preferences", icon: <HelpCircle size={15} /> },
                    { name: "Activity Logs", icon: <List size={15} /> }
                  ].map(sub => (
                    <button
                      key={sub.name}
                      onClick={() => setSettingsActiveSubTab(sub.name)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-black text-[11px] uppercase tracking-wider text-left transition-colors ${settingsActiveSubTab === sub.name ? 'bg-indigo-50 text-indigo-700' : 'text-slate-400 hover:bg-slate-50/70 hover:text-slate-600'}`}
                    >
                      {sub.icon} {sub.name}
                    </button>
                  ))}
                </div>

                {/* Right Side Settings Dashboard Card viewport */}
                <div className={`${S.card} lg:col-span-3 min-h-[460px]`}>
                  <h3 className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-6 pb-2 border-b border-slate-50">{settingsActiveSubTab} Overview</h3>
                  
                  <form onSubmit={handleSaveSettings} className="space-y-5">
                    
                    {settingsActiveSubTab === "Profile Settings" && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">First Name</label><input type="text" defaultValue="Haseeb" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                          <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Last Name</label><input type="text" defaultValue="Admin" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                        </div>
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Public Biography</label><textarea rows="3" defaultValue="Super Admin Controller at SmartStock Corporate Hub Sahiwal Campus Framework Center." className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
                      </div>
                    )}

                    {settingsActiveSubTab === "Account Settings" && (
                      <div className="space-y-4">
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Primary Contact Email</label><input type="email" defaultValue="haseeb@sahiwal.pk" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none" /></div>
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Corporate Headquarters Domain</label><input type="text" defaultValue="FreshMart Sahiwal Hub" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none" /></div>
                      </div>
                    )}

                    {settingsActiveSubTab === "Change Password" && (
                      <div className="space-y-4">
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Current Account Password</label><input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none" /></div>
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">New High Entropy Password</label><input type="password" placeholder="Min 12 Chars" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold focus:outline-none" /></div>
                      </div>
                    )}

                    {settingsActiveSubTab === "Notification Settings" && (
                      <div className="space-y-3">
                        {["Email Stockout Alerts", "SMS Daily Revenue Reports", "Web push Complaint Pings"].map((notif, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3.5 bg-slate-50 rounded-xl">
                            <span className="text-[10px] font-black uppercase text-slate-600">{notif}</span>
                            <input type="checkbox" defaultChecked={idx !== 2} className="w-4 h-4 text-indigo-600 accent-indigo-600 cursor-pointer" />
                          </div>
                        ))}
                      </div>
                    )}

                    {settingsActiveSubTab === "Privacy Settings" && (
                      <div className="space-y-3">
                        {["Share Performance Metrics anonymously", "Permit search engines index reports", "Retain logs over 180 days"].map((priv, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3.5 bg-slate-50 rounded-xl">
                            <span className="text-[10px] font-black uppercase text-slate-600">{priv}</span>
                            <input type="checkbox" defaultChecked={idx === 0} className="w-4 h-4 text-indigo-600 accent-indigo-600 cursor-pointer" />
                          </div>
                        ))}
                      </div>
                    )}

                    {settingsActiveSubTab === "Security Settings" && (
                      <div className="space-y-4">
                        <div className="p-3.5 bg-slate-50 rounded-xl flex justify-between items-center">
                          <div>
                            <div className="text-[10px] font-black uppercase text-slate-700">Two-Factor Authentication (2FA)</div>
                            <div className="text-[9px] text-slate-400 font-bold uppercase mt-0.5">Adds structural defense to administrative logins.</div>
                          </div>
                          <button type="button" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[9px] font-black uppercase">Enable</button>
                        </div>
                        <div className="space-y-1.5"><label className="text-[10px] font-black text-slate-400 uppercase">Allowed API Access Tokens</label><input type="text" readOnly value="st_live_992182ff88126bca2026_secured" className="w-full bg-slate-100 select-all border border-slate-200 rounded-xl p-3 text-xs font-mono text-slate-500" /></div>
                      </div>
                    )}

                    {settingsActiveSubTab === "Theme Settings" && (
                      <div className="space-y-3">
                        <p className="text-[10px] text-slate-400 font-black uppercase">UI Theme Selection Presets</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="border-2 border-indigo-500 p-4 rounded-xl cursor-pointer bg-white flex justify-between items-center"><span className="text-xs font-black">Light Corporate View</span><div className="w-3.5 h-3.5 rounded-full bg-indigo-600"></div></div>
                          <div className="border border-slate-100 p-4 rounded-xl cursor-pointer bg-slate-950 text-white flex justify-between items-center opacity-70"><span className="text-xs font-black">Dark Elite Matrix</span><div className="w-3.5 h-3.5 rounded-full bg-slate-800"></div></div>
                        </div>
                      </div>
                    )}

                    {settingsActiveSubTab === "Language Settings" && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase">Primary Translation Pack</label>
                        <select className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold text-slate-700 focus:outline-none">
                          <option>English (United States Corporate Standard)</option>
                          <option>Urdu (Pakistan Region Patch)</option>
                        </select>
                      </div>
                    )}

                    {settingsActiveSubTab === "System Preferences" && (
                      <div className="space-y-3">
                        {["Dark UI Mode Toggle", "Cloud Automated Backups", "Auto Receipt Printer Hook"].map((s, i) => (
                           <div key={s} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                             <span className="text-[10px] font-black uppercase text-slate-500">{s}</span>
                             <div className={`w-10 h-5 rounded-full relative cursor-pointer ${i > 0 ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                               <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 ${i > 0 ? 'right-1' : 'left-1'}`}></div>
                             </div>
                           </div>
                        ))}
                      </div>
                    )}

                    {settingsActiveSubTab === "Activity Logs" && (
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr>
                              <th className={S.th}>Timestamp</th>
                              <th className={S.th}>Action</th>
                              <th className={S.th}>Operator IP</th>
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { t: "2026-06-21 14:02", a: "Admin login authorized", ip: "192.168.10.12" },
                              { t: "2026-06-21 12:45", a: "Inventory Premium Milk modified", ip: "192.168.10.15" },
                              { t: "2026-06-20 09:15", a: "Checkout ORD-8821 compiled", ip: "182.176.40.89" }
                            ].map((log, lidx) => (
                              <tr key={lidx}>
                                <td className={`${S.td} text-[11px] font-mono`}>{log.t}</td>
                                <td className={`${S.td} text-slate-800`}>{log.a}</td>
                                <td className={S.td}>{log.ip}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {settingsActiveSubTab !== "Activity Logs" && (
                      <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-[1.5rem] font-black text-xs shadow-lg uppercase tracking-widest mt-4 transition-transform active:scale-98">
                        Save {settingsActiveSubTab} Profile
                      </button>
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* --- CART DRAWER OVERLAY --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="w-[480px] bg-white h-full z-10 shadow-2xl p-10 flex flex-col animate-in slide-in-from-right duration-500">
            <div className="flex justify-between items-center mb-10"><h2 className="text-3xl font-black uppercase tracking-tight">Your Cart</h2><button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-indigo-600"><CheckCircle size={24}/></button></div>
            <div className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex gap-5 border-b border-slate-50 pb-6 animate-in slide-in-from-bottom-2">
                  <img src={item.img} onError={handleImgFallback} className="w-20 h-20 rounded-2xl object-cover shadow-sm bg-slate-50" alt="" />
                  <div className="flex-1"><h4 className="text-xs font-black uppercase tracking-tight text-slate-800">{item.name}</h4><p className="text-indigo-600 font-black text-sm mt-1">PKR {item.price}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <button onClick={() => setCart(prev => prev.map(i => i.id === item.id ? {...i, qty: Math.max(1, i.qty-1)} : i))} className="w-8 h-8 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center justify-center font-black transition-colors">-</button>
                      <span className="font-black text-xs">{item.qty}</span>
                      <button onClick={() => addToCart(item)} className="w-8 h-8 bg-slate-50 hover:bg-slate-100 rounded-lg flex items-center justify-center font-black transition-colors">+</button>
                      <button onClick={() => setCart(cart.filter(i => i.id !== item.id))} className="ml-auto text-rose-500 font-black text-[10px] uppercase tracking-widest hover:underline">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length === 0 && <p className="text-center py-24 text-slate-300 italic font-black uppercase text-[11px] tracking-widest">Cart is empty</p>}
            </div>
            <div className="pt-10 border-t border-slate-100 space-y-6">
              <div className="flex justify-between items-center"><span className="text-xs font-black text-slate-400 uppercase tracking-widest">Subtotal</span><span className="text-3xl font-black tracking-tighter text-slate-900">PKR {cartTotal.toLocaleString()}</span></div>
              <button onClick={() => { alert("Success! Order placed."); setCart([]); setIsCartOpen(false); }} className="w-full bg-indigo-600 text-white py-6 rounded-[2.5rem] font-black text-xs shadow-2xl uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all">Confirm Checkout</button>
            </div>
          </div>
        </div>
      )}

      {/* --- WORKFORCE CRUD DIALOG MODAL --- */}
      {isEmpModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsEmpModalOpen(false)} />
          <div className="bg-white rounded-[2rem] w-full max-w-xl p-8 z-10 shadow-2xl max-h-[90vh] overflow-y-auto relative animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight mb-6">{empModalMode.toUpperCase()} EMPLOYEE RECORD</h3>
            
            <form onSubmit={handleSaveEmployee} className="space-y-4">
              <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Full Name *</label><input type="text" required disabled={empModalMode === "view"} value={empForm.fullName} onChange={(e) => setEmpForm({...empForm, fullName: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Email Address *</label><input type="email" required disabled={empModalMode === "view"} value={empForm.email} onChange={(e) => setEmpForm({...empForm, email: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
                <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Phone Number</label><input type="text" disabled={empModalMode === "view"} value={empForm.phone} onChange={(e) => setEmpForm({...empForm, phone: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase">Department</label>
                  <select disabled={empModalMode === "view"} value={empForm.department} onChange={(e) => setEmpForm({...empForm, department: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70">
                    <option value="Computer Science">Computer Science</option>
                    <option value="Operations">Operations</option>
                    <option value="Customer Support">Customer Support</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Designation *</label><input type="text" required disabled={empModalMode === "view"} value={empForm.designation} onChange={(e) => setEmpForm({...empForm, designation: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Salary (PKR)</label><input type="number" disabled={empModalMode === "view"} value={empForm.salary} onChange={(e) => setEmpForm({...empForm, salary: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
                <div className="space-y-1"><label className="text-[10px] font-black text-slate-400 uppercase">Joining Date</label><input type="date" disabled={empModalMode === "view"} value={empForm.joiningDate} onChange={(e) => setEmpForm({...empForm, joiningDate: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70" /></div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase">Operational Status</label>
                <select disabled={empModalMode === "view"} value={empForm.status} onChange={(e) => setEmpForm({...empForm, status: e.target.value})} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs font-bold disabled:opacity-70">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setIsEmpModalOpen(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase">Cancel</button>
                {empModalMode !== "view" && (
                  <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase shadow-md">Save Record</button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}