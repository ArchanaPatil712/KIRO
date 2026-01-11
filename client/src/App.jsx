import { useState } from 'react';

function App() {
  const [privacy, setPrivacy] = useState('standard');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 500)); 
    try {
      const res = await fetch('http://localhost:3000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ privacy })
      });
      const data = await res.json();
      setResults(data.results);
    } catch (error) {
      alert("Error: Is your backend running? (node server.js)");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-6 md:p-12 flex flex-col items-center">
      
      {/* HEADER SECTION - Dark Text for Contrast against Green */}
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="text-5xl font-extrabold text-slate-900 drop-shadow-sm mb-4">
          AI Decision Matrix
        </h1>
        <p className="text-lg text-slate-800 font-medium max-w-2xl mx-auto opacity-90">
          Don't guess. Use logic to compare <span className="text-blue-900 font-bold underline decoration-blue-500/50">Privacy</span> vs. <span className="text-blue-900 font-bold underline decoration-blue-500/50">Cost</span>.
        </p>
      </div>

      {/* INPUT CARD - High Opacity White for "Pop" */}
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-xl border border-white/50 p-8 rounded-3xl shadow-2xl mb-12 animate-fade-in">
        <div className="flex flex-col md:flex-row items-end gap-6">
          <div className="flex-1 w-full">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
              Select Data Sensitivity
            </label>
            <div className="relative">
              <select 
                value={privacy} 
                onChange={(e) => setPrivacy(e.target.value)}
                className="w-full p-4 pl-5 text-lg border-2 border-transparent focus:border-blue-500 rounded-xl bg-slate-100 text-slate-800 focus:ring-0 transition-all cursor-pointer appearance-none font-bold shadow-inner hover:bg-slate-200"
              >
                <option value="standard">Standard (Public Data OK)</option>
                <option value="strict">Strict (Confidential / HIPAA)</option>
              </select>
            </div>
          </div>
          
          <button 
            onClick={handleCompare}
            disabled={loading}
            className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-10 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all text-lg border border-blue-400/30"
          >
            {loading ? 'Processing...' : 'Analyze Trade-offs'}
          </button>
        </div>
      </div>

      {/* RESULTS SECTION */}
      <div className="w-full max-w-4xl space-y-6">
        {results && results.map((model, index) => (
          <div 
            key={model.id} 
            className={`
              relative overflow-hidden rounded-2xl p-6 transition-all duration-300 animate-fade-in
              ${index === 0 
                ? 'bg-white border-4 border-green-400 shadow-2xl transform scale-105 z-10' 
                : 'bg-white/80 border border-white/40 hover:bg-white hover:scale-[1.01]'
              }
            `}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Top Recommendation Badge */}
            {index === 0 && (
              <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-sm uppercase tracking-wider">
                Top Recommendation
              </div>
            )}

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{model.name}</h3>
                  {index === 0 && <span className="text-3xl filter drop-shadow-md">🏆</span>}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {model.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200 shadow-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Score Circle */}
              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Fit Score</div>
                </div>
                <div className={`
                  flex items-center justify-center w-16 h-16 rounded-full border-[5px] text-xl font-black shadow-inner
                  ${index === 0 ? 'border-green-500 text-green-600 bg-white' : 'border-slate-300 text-slate-400 bg-slate-50'}
                `}>
                  {model.score}%
                </div>
              </div>
            </div>

            {/* Explanation Area */}
            <div className="space-y-2">
               {model.reasons.length > 0 ? (
                 model.reasons.map((r, i) => (
                   <div key={i} className={`
                     flex items-center gap-3 p-3 rounded-lg text-sm font-bold shadow-sm
                     ${r.includes('CRITICAL') ? 'bg-red-50 text-red-700 border border-red-100' :
                       r.includes('PERFECT') ? 'bg-green-50 text-green-800 border border-green-200' :
                       'bg-blue-50 text-blue-800 border border-blue-200'}
                   `}>
                     <span className="text-lg">
                       {r.includes('CRITICAL') ? '⚠️' : r.includes('PERFECT') ? '✅' : 'ℹ️'}
                     </span>
                     {r}
                   </div>
                 ))
               ) : (
                 <div className="p-3 rounded-lg bg-slate-50 text-slate-400 text-sm font-medium border border-slate-200 italic">
                   Standard compatibility.
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;