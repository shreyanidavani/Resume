import React, { useState } from 'react';
import { audio } from '../utils/audio';
import { Sparkles, LayoutDashboard, Search, Eye, Filter, Plus, ShieldCheck, Heart, Trash2, Edit, CreditCard, Layers, Cpu, Play, CheckCircle, RefreshCw, Power } from 'lucide-react';

const Projects = () => {
  const [activeProject, setActiveProject] = useState('recipe');

  // --- 1. RECIPE APP STATE ---
  const [recipes, setRecipes] = useState([
    { id: 1, title: 'Italian Pasta Carbonara', category: 'Dinner', likes: 142, creator: 'Chef Maria' },
    { id: 2, title: 'Avocado Toast Deluxe', category: 'Breakfast', likes: 98, creator: 'David K.' },
    { id: 3, title: 'Berry Smoothie Bowl', category: 'Breakfast', likes: 76, creator: 'Sara L.' },
    { id: 4, title: 'Grilled Teriyaki Salmon', category: 'Lunch', likes: 215, creator: 'Chef Maria' }
  ]);
  const [recipeCategory, setRecipeCategory] = useState('All');
  const [recipeSearch, setRecipeSearch] = useState('');
  const [recipeAlert, setRecipeAlert] = useState('');

  // --- 2. JAVA BANKING ENGINE STATE ---
  const [bankBalance, setBankBalance] = useState(12500);
  const [amountInput, setAmountInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [pinVerified, setPinVerified] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'DEPOSIT', amount: 5000, time: '10:30 AM', status: 'SUCCESS' },
    { id: 2, type: 'WITHDRAWAL', amount: 1200, time: '11:15 AM', status: 'SUCCESS' }
  ]);
  const [bankMsg, setBankMsg] = useState('');

  // --- 3. DATA STRUCTURE VISUALIZER STATE ---
  const [dsMode, setDsMode] = useState('Stack'); // Stack or Queue
  const [dsItems, setDsItems] = useState([10, 20, 30]);
  const [dsInput, setDsInput] = useState('');
  const [dsLog, setDsLog] = useState(['Initialized Stack with [10, 20, 30]']);

  // --- 4. SMART AGRI IOT STATE ---
  const [pumpOn, setPumpOn] = useState(false);
  const [moisture, setMoisture] = useState(42); // percentage
  const [temperature, setTemperature] = useState(28); // Celsius
  const [agriLogs, setAgriLogs] = useState(['Sensors online: Telemetry active']);

  // --- Recipe Handlers ---
  const handleLikeRecipe = (id) => {
    audio.playClick();
    setRecipes(recipes.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r));
    triggerRecipeAlert('Recipe Liked!');
  };
  const handleDeleteRecipe = (id) => {
    audio.playClick();
    setRecipes(recipes.filter(r => r.id !== id));
    triggerRecipeAlert('Recipe Deleted!');
  };
  const handleAddRecipe = () => {
    audio.playClick();
    const newRecipe = {
      id: Date.now(),
      title: 'New Recipe ' + (recipes.length + 1),
      category: recipeCategory === 'All' ? 'Dinner' : recipeCategory,
      likes: 1,
      creator: 'Shreya.N'
    };
    setRecipes([newRecipe, ...recipes]);
    triggerRecipeAlert('New Recipe Added!');
  };
  const triggerRecipeAlert = (msg) => {
    setRecipeAlert(msg);
    setTimeout(() => setRecipeAlert(''), 2000);
  };
  const filteredRecipes = recipes.filter(r => {
    const matchesTab = recipeCategory === 'All' || r.category === recipeCategory;
    const matchesSearch = r.title.toLowerCase().includes(recipeSearch.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // --- Banking Handlers ---
  const handleVerifyPin = (e) => {
    e.preventDefault();
    audio.playClick();
    if (pinInput === '1234' || pinInput.length >= 4) {
      setPinVerified(true);
      setBankMsg('PIN VERIFIED SUCCESSFULLY');
    } else {
      setBankMsg('INVALID PIN! TRY 1234');
    }
  };
  const handleDeposit = () => {
    audio.playClick();
    const val = Number(amountInput);
    if (!val || val <= 0) return;
    const newBal = bankBalance + val;
    setBankBalance(newBal);
    setTransactions([{ id: Date.now(), type: 'DEPOSIT', amount: val, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'SUCCESS' }, ...transactions]);
    setAmountInput('');
    setBankMsg(`DEPOSITED ₹${val}`);
  };
  const handleWithdraw = () => {
    audio.playClick();
    const val = Number(amountInput);
    if (!val || val <= 0) return;
    if (val > bankBalance) {
      setBankMsg('INSUFFICIENT FUNDS!');
      return;
    }
    const newBal = bankBalance - val;
    setBankBalance(newBal);
    setTransactions([{ id: Date.now(), type: 'WITHDRAWAL', amount: val, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), status: 'SUCCESS' }, ...transactions]);
    setAmountInput('');
    setBankMsg(`WITHDREW ₹${val}`);
  };

  // --- DS Visualizer Handlers ---
  const handlePush = () => {
    audio.playClick();
    const val = dsInput ? Number(dsInput) : Math.floor(Math.random() * 90) + 10;
    if (dsItems.length >= 7) {
      setDsLog(prev => ['OVERFLOW WARNING: Maximum capacity reached!', ...prev]);
      return;
    }
    setDsItems(prev => dsMode === 'Stack' ? [...prev, val] : [...prev, val]);
    setDsLog(prev => [`[${dsMode}] Pushed value ${val}`, ...prev]);
    setDsInput('');
  };
  const handlePop = () => {
    audio.playClick();
    if (dsItems.length === 0) {
      setDsLog(prev => ['UNDERFLOW WARNING: Memory empty!', ...prev]);
      return;
    }
    let removed;
    if (dsMode === 'Stack') {
      removed = dsItems[dsItems.length - 1];
      setDsItems(dsItems.slice(0, -1));
    } else {
      removed = dsItems[0];
      setDsItems(dsItems.slice(1));
    }
    setDsLog(prev => [`[${dsMode}] Popped/Dequeued value ${removed}`, ...prev]);
  };

  // --- Smart Agri Handlers ---
  const togglePump = () => {
    audio.playClick();
    const next = !pumpOn;
    setPumpOn(next);
    if (next) {
      setMoisture(prev => Math.min(100, prev + 25));
      setAgriLogs(prev => ['[RELAY] Irrigation Pump STARTED -> Soil moisture increasing', ...prev]);
    } else {
      setAgriLogs(prev => ['[RELAY] Irrigation Pump STOPPED', ...prev]);
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-cyber-dark font-outfit">
      {/* Background glow backdrops */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-electric/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-[90%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-12 text-left">
          <div className="text-cyber-pink font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_04: INTERACTIVE SYSTEM SHOWCASE
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            PROJECTS <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-pink to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Project Selector Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 font-space">
          {[
            { id: 'recipe', label: '1. Recipe Management System', tag: 'Full Stack', icon: <LayoutDashboard size={14} /> },
            { id: 'banking', label: '2. Java Banking & ATM Engine', tag: 'Java / OOP', icon: <CreditCard size={14} /> },
            { id: 'ds', label: '3. Data Structure Visualizer', tag: 'Algorithms', icon: <Layers size={14} /> },
            { id: 'agri', label: '4. Smart Irrigation IoT AI', tag: 'IoT / Analytics', icon: <Cpu size={14} /> }
          ].map(proj => (
            <button
              key={proj.id}
              onClick={() => {
                audio.playClick();
                setActiveProject(proj.id);
              }}
              onMouseEnter={() => audio.playHover()}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs md:text-sm font-semibold transition-all duration-300 ${
                activeProject === proj.id
                  ? 'bg-cyber-pink/20 border-cyber-pink text-white shadow-[0_0_20px_rgba(255,0,122,0.3)]'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {proj.icon}
              <span>{proj.label}</span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-gray-300 ml-1">{proj.tag}</span>
            </button>
          ))}
        </div>

        {/* --- PROJECT 1: RECIPE MANAGEMENT --- */}
        {activeProject === 'recipe' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
            <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-white/5 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink text-[10px] font-mono tracking-widest uppercase">
                  <Sparkles size={12} /> FEATURED PROJECT
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white font-orbitron tracking-wider">RECIPE MANAGEMENT</h3>
                  <h4 className="text-sm font-space text-cyber-cyan tracking-wider mt-1">Full-Stack Architecture & CRUD Dashboard</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A modern food-tech application featuring secure authentication, recipe search filtering, and live CRUD management. Built with responsive components tailored for high performance.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                  {['Java', 'React.js', 'Tailwind CSS', 'MySQL', 'Node.js'].map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white/5 border border-white/5 rounded text-gray-300">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-cyber-pink/30 shadow-[0_0_25px_rgba(255,0,122,0.05)] relative flex flex-col min-h-[440px]">
              <div className="bg-cyber-cardDark border-b border-white/5 p-4 flex items-center justify-between font-mono text-xs text-white select-none">
                <div className="flex items-center gap-2">
                  <LayoutDashboard size={16} className="text-cyber-pink" />
                  <span className="font-orbitron font-bold">FOODIES.SYS v1.2.0</span>
                </div>
                <span className="text-green-400 text-[10px] flex items-center gap-1"><ShieldCheck size={12} /> AUTH: VERIFIED</span>
              </div>

              <div className="flex-1 bg-cyber-dark/80 p-5 space-y-4 font-outfit">
                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="relative flex-1">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search recipes..."
                      value={recipeSearch}
                      onChange={(e) => setRecipeSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-1.5 bg-white/5 border border-white/5 rounded text-xs text-white focus:outline-none focus:border-cyber-pink font-space"
                    />
                  </div>
                  <div className="flex gap-1.5">
                    {['All', 'Breakfast', 'Lunch', 'Dinner'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setRecipeCategory(cat)}
                        className={`px-3 py-1 rounded text-[10px] font-mono font-semibold transition-all ${
                          recipeCategory === cat ? 'bg-cyber-pink/20 border border-cyber-pink text-cyber-pink' : 'bg-white/5 text-gray-400'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <button onClick={handleAddRecipe} className="px-3 py-1.5 bg-cyber-pink text-white rounded text-[10px] font-mono font-bold flex items-center gap-1 hover:shadow-[0_0_10px_#ff007a]">
                    <Plus size={12} /> ADD
                  </button>
                </div>

                {recipeAlert && (
                  <div className="py-1 px-3 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan rounded text-[10px] font-mono text-center animate-pulse">
                    SYSTEM_STATUS: {recipeAlert.toUpperCase()}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[260px] overflow-y-auto">
                  {filteredRecipes.map(r => (
                    <div key={r.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-lg flex flex-col justify-between gap-2 hover:border-white/15">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8px] font-mono text-gray-500 uppercase">{r.category}</span>
                          <h4 className="text-xs font-bold text-white mt-0.5">{r.title}</h4>
                        </div>
                        <button onClick={() => handleLikeRecipe(r.id)} className="flex items-center gap-1 text-[9px] text-gray-400 hover:text-cyber-pink font-mono">
                          <Heart size={10} className="fill-current text-cyber-pink" /> {r.likes}
                        </button>
                      </div>
                      <div className="flex justify-between items-center border-t border-white/5 pt-2 text-[8px] font-mono">
                        <span className="text-cyber-cyan">By {r.creator}</span>
                        <button onClick={() => handleDeleteRecipe(r.id)} className="text-gray-500 hover:text-cyber-pink">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- PROJECT 2: JAVA BANKING ENGINE --- */}
        {activeProject === 'banking' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
            <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-white/5 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-[10px] font-mono tracking-widest uppercase">
                  <CreditCard size={12} /> OOP ARCHITECTURE
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white font-orbitron tracking-wider">JAVA BANKING ENGINE</h3>
                  <h4 className="text-sm font-space text-cyber-purple tracking-wider mt-1">Transaction Security & Account Operations</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Object-Oriented Java banking engine handling encapsulated account objects, secure PIN verification, real-time balance calculations, and audit transaction logging.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                  {['Java OOP', 'Encapsulation', 'Exception Handling', 'Data Security'].map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-white/5 border border-white/5 rounded text-gray-300">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-cyber-cyan/30 bg-cyber-cardDark p-6 flex flex-col justify-between space-y-4">
              {!pinVerified ? (
                <form onSubmit={handleVerifyPin} className="flex flex-col items-center justify-center space-y-4 py-12">
                  <CreditCard size={40} className="text-cyber-cyan animate-pulse" />
                  <h4 className="font-orbitron font-bold text-white text-lg">ENTER ATM SECURITY PIN</h4>
                  <p className="text-xs text-gray-400 font-mono">Use PIN: 1234 to authenticate</p>
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="••••"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    className="w-32 text-center text-xl font-mono tracking-widest py-2 bg-black border border-cyber-cyan/40 rounded text-cyber-cyan focus:outline-none"
                  />
                  <button type="submit" className="px-6 py-2 bg-cyber-cyan text-black font-orbitron font-bold rounded hover:shadow-[0_0_15px_#00f0ff] text-xs">
                    AUTHENTICATE PIN
                  </button>
                  {bankMsg && <p className="text-xs font-mono text-red-400">{bankMsg}</p>}
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex justify-between items-center bg-black/60 p-4 rounded-xl border border-cyber-cyan/30">
                    <div>
                      <span className="text-[10px] font-mono text-gray-400">TOTAL ACCOUNT BALANCE</span>
                      <h4 className="text-3xl font-black font-orbitron text-cyber-cyan">₹{bankBalance.toLocaleString()}</h4>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded bg-green-500/20 text-green-400 border border-green-500/40">ACCOUNT ACTIVE</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-gray-300">ENTER AMOUNT (₹)</label>
                      <input
                        type="number"
                        placeholder="e.g. 2000"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-full px-3 py-2 bg-black border border-white/10 rounded text-white font-mono text-xs focus:outline-none focus:border-cyber-cyan"
                      />
                    </div>
                    <div className="flex gap-2 items-end">
                      <button onClick={handleDeposit} className="flex-1 py-2 bg-cyber-cyan text-black font-bold text-xs rounded hover:shadow-[0_0_10px_#00f0ff]">DEPOSIT</button>
                      <button onClick={handleWithdraw} className="flex-1 py-2 bg-cyber-purple text-white font-bold text-xs rounded hover:shadow-[0_0_10px_#bd00ff]">WITHDRAW</button>
                    </div>
                  </div>

                  {bankMsg && <div className="text-xs font-mono text-center text-cyber-cyan py-1 bg-cyber-cyan/10 rounded">{bankMsg}</div>}

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-gray-400 block">// TRANSACTION AUDIT LOG</span>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-[11px]">
                      {transactions.map(t => (
                        <div key={t.id} className="p-2 bg-white/5 rounded flex justify-between items-center">
                          <span className={t.type === 'DEPOSIT' ? 'text-green-400' : 'text-cyber-pink'}>{t.type}</span>
                          <span className="text-white font-bold">₹{t.amount}</span>
                          <span className="text-gray-500 text-[9px]">{t.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- PROJECT 3: DATA STRUCTURE VISUALIZER --- */}
        {activeProject === 'ds' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
            <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-white/5 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple text-[10px] font-mono tracking-widest uppercase">
                  <Layers size={12} /> ALGORITHM VISUALIZER
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white font-orbitron tracking-wider">DS MEMORY ENGINE</h3>
                  <h4 className="text-sm font-space text-cyber-cyan tracking-wider mt-1">Stack (LIFO) & Queue (FIFO) Simulator</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Interactive memory buffer simulator visualizing dynamic node allocations, pointer index updates, stack frames, and overflow/underflow boundaries.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-cyber-purple/30 bg-cyber-cardDark p-6 flex flex-col justify-between space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <button onClick={() => setDsMode('Stack')} className={`px-4 py-1.5 rounded text-xs font-mono font-bold transition-all ${dsMode === 'Stack' ? 'bg-cyber-purple text-white' : 'bg-white/5 text-gray-400'}`}>
                    STACK (LIFO)
                  </button>
                  <button onClick={() => setDsMode('Queue')} className={`px-4 py-1.5 rounded text-xs font-mono font-bold transition-all ${dsMode === 'Queue' ? 'bg-cyber-cyan text-black' : 'bg-white/5 text-gray-400'}`}>
                    QUEUE (FIFO)
                  </button>
                </div>
                <span className="text-xs font-mono text-gray-400">NODES: {dsItems.length} / 7</span>
              </div>

              {/* Memory Node Visualizer */}
              <div className="h-40 bg-black/60 rounded-xl border border-white/10 p-4 flex items-center justify-center gap-3 overflow-x-auto">
                {dsItems.length > 0 ? (
                  dsItems.map((val, idx) => (
                    <div key={idx} className="w-14 h-14 rounded-xl bg-gradient-to-tr from-cyber-purple to-cyber-cyan text-white font-orbitron font-extrabold flex flex-col items-center justify-center shadow-[0_0_15px_rgba(189,0,255,0.4)] animate-fade-in shrink-0">
                      <span className="text-sm">{val}</span>
                      <span className="text-[8px] font-mono opacity-70">[{idx}]</span>
                    </div>
                  ))
                ) : (
                  <span className="text-xs font-mono text-gray-600">// MEMORY BUFFER EMPTY</span>
                )}
              </div>

              {/* Controls */}
              <div className="flex gap-3 items-center">
                <input
                  type="number"
                  placeholder="Val"
                  value={dsInput}
                  onChange={(e) => setDsInput(e.target.value)}
                  className="w-24 px-3 py-2 bg-black border border-white/10 rounded text-white text-xs font-mono focus:outline-none"
                />
                <button onClick={handlePush} className="px-5 py-2 bg-cyber-cyan text-black font-bold text-xs rounded hover:shadow-[0_0_10px_#00f0ff]">
                  PUSH / ENQUEUE
                </button>
                <button onClick={handlePop} className="px-5 py-2 bg-cyber-pink text-white font-bold text-xs rounded hover:shadow-[0_0_10px_#ff007a]">
                  POP / DEQUEUE
                </button>
              </div>

              {/* Execution Console Logs */}
              <div className="space-y-1 max-h-28 overflow-y-auto font-mono text-[10px] text-gray-400 border-t border-white/10 pt-2">
                {dsLog.map((l, idx) => (
                  <div key={idx} className={l.includes('WARNING') ? 'text-red-400' : 'text-cyber-cyan'}>{l}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- PROJECT 4: SMART AGRI IOT --- */}
        {activeProject === 'agri' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch animate-fade-in">
            <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-white/5 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-green-500/10 border border-green-500/30 text-green-400 text-[10px] font-mono tracking-widest uppercase">
                  <Cpu size={12} /> TELEMETRY & IOT
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-white font-orbitron tracking-wider">SMART IRRIGATION AI</h3>
                  <h4 className="text-sm font-space text-green-400 tracking-wider mt-1">Sensor Analytics & Automated Relay Control</h4>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  IoT telemetry dashboard simulating moisture sensor inputs, soil temperature metrics, and real-time automated relay pump toggling for agriculture optimization.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-green-500/30 bg-cyber-cardDark p-6 flex flex-col justify-between space-y-6">
              <div className="grid grid-cols-2 gap-4 text-center font-mono">
                <div className="p-4 rounded-xl bg-black/60 border border-green-500/30">
                  <span className="text-[10px] text-gray-400 block">SOIL MOISTURE</span>
                  <div className="text-3xl font-black text-green-400 font-orbitron mt-1">{moisture}%</div>
                </div>
                <div className="p-4 rounded-xl bg-black/60 border border-amber-500/30">
                  <span className="text-[10px] text-gray-400 block">TEMPERATURE</span>
                  <div className="text-3xl font-black text-amber-400 font-orbitron mt-1">{temperature}°C</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-white text-sm">WATER PUMP RELAY</h5>
                  <span className="text-xs font-mono text-gray-400">STATUS: {pumpOn ? 'PUMPING WATER' : 'STANDBY'}</span>
                </div>
                <button onClick={togglePump} className={`px-6 py-2.5 rounded font-orbitron font-bold text-xs transition-all flex items-center gap-2 ${pumpOn ? 'bg-green-500 text-black shadow-[0_0_15px_#22c55e]' : 'bg-white/10 text-white'}`}>
                  <Power size={14} /> {pumpOn ? 'STOP PUMP' : 'START PUMP'}
                </button>
              </div>

              <div className="space-y-1 font-mono text-[10px] text-gray-400 max-h-24 overflow-y-auto">
                <span className="text-green-400">// REAL-TIME SENSOR FEED</span>
                {agriLogs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
