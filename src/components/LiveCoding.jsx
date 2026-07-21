import React, { useState, useEffect } from 'react';
import { audio } from '../utils/audio';
import { Play, RotateCcw, Terminal, AlertCircle } from 'lucide-react';

const LiveCoding = () => {
  const [activeTab, setActiveTab] = useState('Java');
  const [output, setOutput] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [typedCode, setTypedCode] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  const snippets = {
    Java: `// Binary Search Algorithm in Java
public class BinarySearch {
    public static int search(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
    JavaScript: `// React Web Hook State Engine
import React, { useState, useEffect } from 'react';

export function SmartCounter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log("Component mounted");
    return () => console.log("Unmounted");
  }, []);
  
  return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>;
}`,
    SQL: `-- MySQL Query: Recipe categories aggregation
SELECT category, COUNT(id) AS total_recipes, AVG(likes) AS average_likes
FROM recipe_records
WHERE creator = 'Shreya.N'
GROUP BY category
ORDER BY total_recipes DESC;`
  };

  // Autotyping simulator when tab changes
  useEffect(() => {
    setCharIndex(0);
    setTypedCode('');
    setOutput([]);
  }, [activeTab]);

  useEffect(() => {
    const code = snippets[activeTab];
    if (charIndex < code.length) {
      const timer = setTimeout(() => {
        setTypedCode(prev => prev + code[charIndex]);
        setCharIndex(prev => prev + 1);
      }, 5); // Rapid auto-type speed
      return () => clearTimeout(timer);
    }
  }, [charIndex, activeTab]);

  const handleTabChange = (tabName) => {
    if (isRunning) return;
    audio.playClick();
    setActiveTab(tabName);
  };

  const handleExecute = () => {
    if (isRunning) return;
    audio.playClick();
    setIsRunning(true);
    setOutput(['[info] Initializing compiler sandbox...', '[info] Resolving environment nodes...']);

    // Program execution sequence logs
    setTimeout(() => {
      setOutput(prev => [...prev, '[info] Target snippet parsed successfully.']);
      setTimeout(() => {
        if (activeTab === 'Java') {
          setOutput(prev => [
            ...prev,
            '[build] Compiling BinarySearch.java...',
            '[run] Executing binary search on target array [12, 24, 35, 47, 58, 69, 80], target = 47...',
            '[result] SUCCESS: Target found at Index 3.'
          ]);
        } else if (activeTab === 'JavaScript') {
          setOutput(prev => [
            ...prev,
            '[build] Bundling React code components...',
            '[run] Mounting Counter Component in sandbox DOM...',
            '[result] Counter Mounted. Current state: {count: 0}. click() triggered -> state: {count: 1}.'
          ]);
        } else {
          setOutput(prev => [
            ...prev,
            '[build] Connecting database connection pool (MySQL)...',
            '[run] Querying recipes table...',
            '[result] Returned 3 rows: Breakfast(2, avg_likes=87), Lunch(1, avg_likes=215), Dinner(1, avg_likes=142).'
          ]);
        }
        setIsRunning(false);
      }, 1000);
    }, 800);
  };

  const handleReset = () => {
    audio.playClick();
    setOutput([]);
    setCharIndex(0);
    setTypedCode('');
  };

  return (
    <section id="terminal" className="py-24 relative overflow-hidden bg-cyber-dark font-outfit">
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-cyber-purple/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-[90%] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-left">
          <div className="text-cyber-cyan font-mono text-xs tracking-widest uppercase mb-2">
            // MODULE_10: LIVE COMPILE SANDBOX
          </div>
          <h2 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-wider flex items-center gap-3">
            COMPILER <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">CONSOLE</span>
            <span className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-transparent hidden sm:inline-block" />
          </h2>
        </div>

        {/* Terminal Screen frame */}
        <div className="rounded-xl border border-cyber-cyan/30 shadow-[0_0_30px_rgba(0,240,255,0.06)] overflow-hidden bg-cyber-cardDark flex flex-col min-h-[460px]">
          
          {/* Header Bar */}
          <div className="bg-cyber-dark p-3 flex items-center justify-between border-b border-white/5 select-none font-mono">
            <div className="flex items-center gap-1.5">
              <Terminal size={14} className="text-cyber-cyan" />
              <span className="text-[10px] text-gray-400 tracking-wider">shreya@portfolio:~</span>
            </div>
            
            {/* Windows Window Controls */}
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
          </div>

          {/* Tab Selector buttons */}
          <div className="bg-cyber-dark/40 border-b border-white/5 flex flex-wrap gap-2 p-2 font-mono text-[10px]">
            {['Java', 'JavaScript', 'SQL'].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                onMouseEnter={() => audio.playHover()}
                disabled={isRunning}
                className={`px-4 py-1.5 rounded transition-colors ${
                  activeTab === tab
                    ? 'bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan'
                    : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {tab === 'Java' ? 'BinarySearch.java' : tab === 'JavaScript' ? 'SmartCounter.jsx' : 'RecipeSummary.sql'}
              </button>
            ))}
          </div>

          {/* Terminal Screen content */}
          <div className="flex-1 p-5 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            
            {/* Left: Code typing box */}
            <div className="p-3 bg-cyber-dark/80 border border-white/5 rounded-lg flex flex-col justify-between overflow-x-auto min-h-[200px]">
              <pre className="text-gray-300 leading-relaxed overflow-y-auto max-h-[300px] whitespace-pre-wrap">
                {typedCode}
                {charIndex < snippets[activeTab].length && (
                  <span className="w-1.5 h-3.5 bg-cyber-cyan ml-0.5 inline-block animate-pulse" />
                )}
              </pre>
            </div>

            {/* Right: Compiling Logs Output box */}
            <div className="p-3 bg-black border border-white/5 rounded-lg flex flex-col justify-between overflow-y-auto min-h-[200px]">
              <div className="space-y-2 overflow-y-auto max-h-[280px]">
                <div className="text-[10px] text-gray-500">// COMPILER SANDBOX LOGS</div>
                {output.map((line, idx) => (
                  <div 
                    key={idx} 
                    className={`leading-normal ${
                      line.includes('[result]') 
                        ? 'text-green-400 font-bold' 
                        : line.includes('[run]') 
                          ? 'text-cyber-cyan' 
                          : line.includes('[build]') 
                            ? 'text-cyber-purple' 
                            : 'text-gray-500'
                    }`}
                  >
                    {line}
                  </div>
                ))}
                {!isRunning && output.length === 0 && (
                  <div className="text-gray-600 flex items-center gap-1.5 py-4">
                    <AlertCircle size={14} /> Ready for compilation. Click "Execute Code"
                  </div>
                )}
              </div>

              {/* Action Buttons panel inside console */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5 mt-4">
                <button
                  onClick={handleExecute}
                  disabled={isRunning}
                  className="px-4 py-2 bg-cyber-cyan text-black rounded font-bold tracking-widest text-[9px] hover:shadow-[0_0_12px_#00f0ff] transition-all duration-300 flex items-center gap-1"
                >
                  <Play size={10} className="fill-current" /> EXECUTE CODE
                </button>
                <button
                  onClick={handleReset}
                  disabled={isRunning}
                  className="p-2 border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white rounded"
                  title="Reset Code Typing"
                >
                  <RotateCcw size={12} />
                </button>
              </div>

            </div>

          </div>

          {/* Terminal Console Footer status bar */}
          <div className="bg-cyber-dark border-t border-white/5 p-2 flex justify-between items-center text-[9px] font-mono text-gray-500">
            <span>STATUS: SANDBOX_READY</span>
            <span className="text-cyber-cyan font-bold">COMPILER: ON</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default LiveCoding;
