import { MOCK_DOMAINS, Domain } from "@/services/mockData";
import { useState, useMemo } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  ScatterChart, Scatter, ZAxis
} from "recharts";
import { Filter, AlertOctagon, Zap, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function Triage() {
  const [scoreThreshold, setScoreThreshold] = useState(0.5);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showNewOnly, setShowNewOnly] = useState(false);

  const filteredDomains = useMemo(() => {
    return MOCK_DOMAINS.filter(d => {
      if (d.triage_score < scoreThreshold) return false;
      if (selectedCategory !== "All" && d.predicted_category !== selectedCategory) return false;
      if (showNewOnly && !d.is_new_domain) return false;
      return true;
    });
  }, [scoreThreshold, selectedCategory, showNewOnly]);

  // Histogram data for scores
  const scoreDistribution = useMemo(() => {
    const bins = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
    const data = bins.slice(0, -1).map((bin, i) => {
      const count = MOCK_DOMAINS.filter(d => d.triage_score >= bin && d.triage_score < bins[i+1]).length;
      return { range: `${bin}-${bins[i+1]}`, count, bin };
    });
    return data;
  }, []);

  const topSuspicious = useMemo(() => {
    return [...filteredDomains]
      .sort((a, b) => b.triage_score - a.triage_score)
      .slice(0, 10);
  }, [filteredDomains]);

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Security Triage</h1>
        <p className="text-slate-400 mt-2">Anomaly Detection & Threat Prioritization</p>
      </div>

      {/* Filters & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm lg:col-span-3 flex flex-wrap gap-6 items-end">
          <div className="space-y-2 min-w-[200px]">
            <label className="text-xs font-medium text-slate-400 uppercase">Score Threshold: {scoreThreshold}</label>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={scoreThreshold}
              onChange={(e) => setScoreThreshold(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
          
          <div className="space-y-2 min-w-[150px]">
            <label className="text-xs font-medium text-slate-400 uppercase">Category</label>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5"
            >
              <option value="All">All Categories</option>
              <option value="Phishing">Phishing</option>
              <option value="Malware">Malware</option>
              <option value="C2">C2</option>
              <option value="Spam">Spam</option>
              <option value="Benign">Benign</option>
            </select>
          </div>

          <div className="flex items-center space-x-3 pb-3">
            <input 
              id="new-only" 
              type="checkbox" 
              checked={showNewOnly}
              onChange={(e) => setShowNewOnly(e.target.checked)}
              className="w-4 h-4 text-emerald-600 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500 focus:ring-2"
            />
            <label htmlFor="new-only" className="text-sm font-medium text-slate-300">New Domains Only</label>
          </div>

          <div className="ml-auto flex items-center gap-2 text-slate-400 text-sm">
            <Filter className="w-4 h-4" />
            <span>Showing {filteredDomains.length} domains</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-slate-400 text-xs uppercase font-medium">High Risk</div>
            <div className="text-2xl font-bold text-rose-400">
              {filteredDomains.filter(d => d.risk_level === 'High').length}
            </div>
          </div>
          <div className="p-3 bg-rose-500/10 rounded-lg">
            <AlertOctagon className="w-6 h-6 text-rose-500" />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-64 shrink-0">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">Anomaly Score Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="range" stroke="#94a3b8" tick={{fontSize: 10}} />
              <YAxis stroke="#94a3b8" tick={{fontSize: 10}} />
              <Tooltip 
                cursor={{fill: '#334155', opacity: 0.2}}
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
              />
              <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]}>
                {scoreDistribution.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={entry.bin >= scoreThreshold ? '#ef4444' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">Top Suspicious Domains</h3>
          <div className="space-y-3 overflow-y-auto h-full pr-2 pb-8">
            {topSuspicious.map((domain, i) => (
              <div key={domain.id} className="flex items-center justify-between p-2 hover:bg-slate-800 rounded transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-slate-500 font-mono text-xs w-4">{i + 1}</span>
                  <span className="text-slate-200 font-mono text-sm">{domain.etld1}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn("text-xs px-2 py-0.5 rounded border", {
                    'text-rose-400 border-rose-400/20 bg-rose-400/10': domain.predicted_category === 'Phishing',
                    'text-orange-400 border-orange-400/20 bg-orange-400/10': domain.predicted_category === 'Malware',
                    'text-purple-400 border-purple-400/20 bg-purple-400/10': domain.predicted_category === 'C2',
                    'text-slate-400 border-slate-400/20 bg-slate-400/10': domain.predicted_category === 'Benign',
                  })}>{domain.predicted_category}</span>
                  <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-500" 
                      style={{ width: `${domain.triage_score * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-sm flex-1 overflow-hidden flex flex-col min-h-[300px]">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/50 text-slate-400 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 font-medium">Domain</th>
                <th className="px-6 py-3 font-medium">Score</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Tranco</th>
                <th className="px-6 py-3 font-medium">Entropy</th>
                <th className="px-6 py-3 font-medium">NX Ratio</th>
                <th className="px-6 py-3 font-medium">Burstiness</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredDomains.map((domain) => (
                <tr key={domain.id} className="hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-3 font-mono text-slate-300 group-hover:text-white">{domain.etld1}</td>
                  <td className="px-6 py-3">
                    <span className={cn("font-bold", {
                      'text-rose-400': domain.triage_score > 0.7,
                      'text-orange-400': domain.triage_score > 0.4 && domain.triage_score <= 0.7,
                      'text-emerald-400': domain.triage_score <= 0.4,
                    })}>
                      {domain.triage_score.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    {domain.is_new_domain && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        NEW
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-slate-300">{domain.predicted_category}</td>
                  <td className="px-6 py-3 text-slate-400">{domain.tranco_bucket}</td>
                  <td className="px-6 py-3 text-slate-400 font-mono">{domain.entropy.toFixed(2)}</td>
                  <td className="px-6 py-3 text-slate-400 font-mono">{domain.nx_ratio.toFixed(2)}</td>
                  <td className="px-6 py-3 text-slate-400 font-mono">{domain.burstiness.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
