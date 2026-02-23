import { MOCK_DOMAINS, Domain } from "@/services/mockData";
import { useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from "recharts";
import { Shield, AlertTriangle, CheckCircle, Activity, Server, Info, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export function Classification() {
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(MOCK_DOMAINS[0]);

  const categoryData = MOCK_DOMAINS.reduce((acc, domain) => {
    const cat = domain.predicted_category;
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryData).map(([name, value]) => ({ name, value }));
  const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'];

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'Phishing': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'Malware': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Benign': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Spam': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'C2': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white tracking-tight">Domain Classification</h1>
        <p className="text-slate-400 mt-2">ML Model Analysis & Category Distribution</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Left Column: Charts & List */}
        <div className="lg:col-span-2 flex flex-col gap-6 overflow-y-auto pr-2">
          {/* Charts Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm h-80">
              <h3 className="text-lg font-semibold text-white mb-4">Class Distribution</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#334155', opacity: 0.2}}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm h-80">
              <h3 className="text-lg font-semibold text-white mb-4">Model Confidence</h3>
              <div className="flex items-center justify-center h-full pb-8">
                 <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'High Confidence (>0.9)', value: 65 },
                        { name: 'Medium Confidence (0.7-0.9)', value: 25 },
                        { name: 'Low Confidence (<0.7)', value: 10 },
                      ]}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      <Cell fill="#10b981" />
                      <Cell fill="#f59e0b" />
                      <Cell fill="#ef4444" />
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Domain List */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-sm flex-1 flex flex-col min-h-[400px]">
            <div className="p-6 border-b border-slate-800">
              <h3 className="text-lg font-semibold text-white">Recent Classifications</h3>
            </div>
            <div className="overflow-auto flex-1">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-950/50 text-slate-400 sticky top-0">
                  <tr>
                    <th className="px-6 py-3 font-medium">Domain</th>
                    <th className="px-6 py-3 font-medium">Category</th>
                    <th className="px-6 py-3 font-medium">Confidence</th>
                    <th className="px-6 py-3 font-medium">First Seen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {MOCK_DOMAINS.slice(0, 20).map((domain) => (
                    <tr 
                      key={domain.id} 
                      onClick={() => setSelectedDomain(domain)}
                      className={cn(
                        "hover:bg-slate-800/50 cursor-pointer transition-colors",
                        selectedDomain?.id === domain.id ? "bg-slate-800/80" : ""
                      )}
                    >
                      <td className="px-6 py-3 font-mono text-slate-300">{domain.etld1}</td>
                      <td className="px-6 py-3">
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium border", getCategoryColor(domain.predicted_category))}>
                          {domain.predicted_category}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-slate-400">
                        {(domain.triage_score * 100).toFixed(1)}%
                      </td>
                      <td className="px-6 py-3 text-slate-500">
                        {new Date(domain.first_seen).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Insight Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-sm flex flex-col overflow-hidden">
          {selectedDomain ? (
            <>
              <div className="p-6 border-b border-slate-800 bg-slate-950/30">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white font-mono break-all">{selectedDomain.etld1}</h2>
                    <div className="flex items-center gap-2 mt-2">
                       <span className={cn("px-2 py-0.5 rounded text-xs font-medium border", getCategoryColor(selectedDomain.predicted_category))}>
                        {selectedDomain.predicted_category}
                      </span>
                      <span className="text-slate-500 text-xs flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        {selectedDomain.tranco_bucket}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">{(selectedDomain.triage_score * 100).toFixed(0)}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider">Score</div>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-8 overflow-y-auto flex-1">
                {/* Probability Distribution */}
                <div>
                  <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Class Probabilities</h4>
                  <div className="space-y-3">
                    {Object.entries(selectedDomain.probs).map(([cat, prob]) => (
                      <div key={cat}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="capitalize text-slate-300">{cat}</span>
                          <span className="text-slate-400">{((prob as number) * 100).toFixed(1)}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", {
                              'bg-rose-500': cat === 'phishing',
                              'bg-orange-500': cat === 'malware',
                              'bg-yellow-500': cat === 'spam',
                              'bg-emerald-500': cat === 'benign',
                              'bg-purple-500': cat === 'c2',
                            })}
                            style={{ width: `${(prob as number) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Key Features</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <div className="text-xs text-slate-500 mb-1">Entropy</div>
                      <div className="text-lg font-mono text-white">{selectedDomain.entropy.toFixed(2)}</div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <div className="text-xs text-slate-500 mb-1">NX Ratio</div>
                      <div className="text-lg font-mono text-white">{selectedDomain.nx_ratio.toFixed(2)}</div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <div className="text-xs text-slate-500 mb-1">Burstiness</div>
                      <div className="text-lg font-mono text-white">{selectedDomain.burstiness.toFixed(2)}</div>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <div className="text-xs text-slate-500 mb-1">Weekly Conns</div>
                      <div className="text-lg font-mono text-white">{selectedDomain.weekly_connections.toLocaleString()}</div>
                    </div>
                  </div>
                </div>

                {/* Tranco Info */}
                <div>
                  <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Tranco Rank</h4>
                  <div className="flex items-center gap-4 bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                    <div className="p-3 bg-slate-800 rounded-full">
                      <Globe className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-white font-medium">
                        {selectedDomain.tranco_rank ? `#${selectedDomain.tranco_rank.toLocaleString()}` : 'Unranked'}
                      </div>
                      <div className="text-sm text-slate-500">Global Popularity</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-500">
              Select a domain to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
