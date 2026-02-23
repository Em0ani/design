import { MOCK_DOMAINS, Domain } from "@/services/mockData";
import { useState } from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";
import { Search, Shield, AlertTriangle, CheckCircle, ExternalLink, Globe, Server, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export function Investigation() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<Domain | null>(MOCK_DOMAINS[0]);

  const filteredDomains = MOCK_DOMAINS.filter(d => 
    d.etld1.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5);

  const radarData = selectedDomain ? [
    { subject: 'Entropy', A: selectedDomain.entropy / 5, fullMark: 1 },
    { subject: 'NX Ratio', A: selectedDomain.nx_ratio, fullMark: 1 },
    { subject: 'Burstiness', A: selectedDomain.burstiness, fullMark: 1 },
    { subject: 'Score', A: selectedDomain.triage_score, fullMark: 1 },
    { subject: 'Volume', A: Math.min(selectedDomain.weekly_connections / 50000, 1), fullMark: 1 },
  ] : [];

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Domain Investigation</h1>
        <p className="text-slate-400 mt-2">Deep Dive Forensics & Explainability</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-500" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-4 border border-slate-700 rounded-xl leading-5 bg-slate-900 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 sm:text-sm transition-colors shadow-sm"
          placeholder="Search domain (e.g., google.com)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <div className="absolute z-10 mt-2 w-full bg-slate-900 border border-slate-700 rounded-xl shadow-lg max-h-60 overflow-auto">
            {filteredDomains.map(domain => (
              <div 
                key={domain.id}
                className="px-4 py-3 hover:bg-slate-800 cursor-pointer flex items-center justify-between"
                onClick={() => {
                  setSelectedDomain(domain);
                  setSearchTerm("");
                }}
              >
                <span className="text-slate-200 font-mono">{domain.etld1}</span>
                <span className={cn("text-xs px-2 py-0.5 rounded border", {
                  'text-rose-400 border-rose-400/20': domain.triage_score > 0.7,
                  'text-emerald-400 border-emerald-400/20': domain.triage_score <= 0.4,
                })}>
                  {domain.triage_score.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedDomain ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
          {/* Left Column: Identity & Risk */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
              <div className={cn("absolute top-0 right-0 p-3 rounded-bl-xl", {
                'bg-rose-500/20 text-rose-400': selectedDomain.risk_level === 'High',
                'bg-orange-500/20 text-orange-400': selectedDomain.risk_level === 'Medium',
                'bg-emerald-500/20 text-emerald-400': selectedDomain.risk_level === 'Low',
              })}>
                <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-sm">
                  {selectedDomain.risk_level === 'High' && <AlertTriangle className="w-4 h-4" />}
                  {selectedDomain.risk_level === 'Low' && <CheckCircle className="w-4 h-4" />}
                  {selectedDomain.risk_level} Risk
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white font-mono mb-1 break-all">{selectedDomain.etld1}</h2>
              <div className="text-slate-500 text-sm mb-6">First seen: {new Date(selectedDomain.first_seen).toLocaleDateString()}</div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">Triage Score</span>
                  <span className="text-xl font-bold text-white font-mono">{selectedDomain.triage_score.toFixed(3)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">Predicted Category</span>
                  <span className="text-white font-medium">{selectedDomain.predicted_category}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
                  <span className="text-slate-400 text-sm">Tranco Rank</span>
                  <span className="text-white font-medium">{selectedDomain.tranco_rank ? `#${selectedDomain.tranco_rank}` : 'Unranked'}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800">
                <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">External Intelligence</h3>
                <div className="flex gap-3">
                  <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    <Globe className="w-4 h-4" /> Whois
                  </button>
                  <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" /> VirusTotal
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm h-64">
              <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Feature Radar</h3>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 1]} tick={false} axisLine={false} />
                  <Radar
                    name="Domain"
                    dataKey="A"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="#10b981"
                    fillOpacity={0.3}
                  />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Middle Column: Behavioral Metrics */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-white mb-6">Explainability & Feature Contribution</h3>
              <div className="space-y-4">
                {/* Mock Feature Contribution */}
                {[
                  { name: 'High Entropy (Randomness)', value: selectedDomain.entropy / 5, impact: 'high' },
                  { name: 'Low Tranco Rank (Obscurity)', value: selectedDomain.tranco_rank ? 0.1 : 0.9, impact: 'medium' },
                  { name: 'High Burstiness (Traffic Spikes)', value: selectedDomain.burstiness, impact: 'medium' },
                  { name: 'NXDOMAIN Ratio', value: selectedDomain.nx_ratio, impact: 'low' },
                ].map((feature, i) => (
                  <div key={i} className="relative">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300 font-medium">{feature.name}</span>
                      <span className={cn("text-xs uppercase font-bold", {
                        'text-rose-400': feature.impact === 'high',
                        'text-orange-400': feature.impact === 'medium',
                        'text-blue-400': feature.impact === 'low',
                      })}>{feature.impact} Impact</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full", {
                          'bg-rose-500': feature.impact === 'high',
                          'bg-orange-500': feature.impact === 'medium',
                          'bg-blue-500': feature.impact === 'low',
                        })}
                        style={{ width: `${feature.value * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm h-80">
              <h3 className="text-lg font-semibold text-white mb-6">Weekly Activity Timeline</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[
                  { day: 'Mon', reqs: selectedDomain.weekly_connections * 0.1 },
                  { day: 'Tue', reqs: selectedDomain.weekly_connections * 0.15 },
                  { day: 'Wed', reqs: selectedDomain.weekly_connections * 0.2 },
                  { day: 'Thu', reqs: selectedDomain.weekly_connections * 0.12 },
                  { day: 'Fri', reqs: selectedDomain.weekly_connections * 0.18 },
                  { day: 'Sat', reqs: selectedDomain.weekly_connections * 0.05 },
                  { day: 'Sun', reqs: selectedDomain.weekly_connections * 0.2 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" tick={{fontSize: 12}} />
                  <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  />
                  <Line type="step" dataKey="reqs" stroke="#3b82f6" strokeWidth={2} dot={{r: 4}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-slate-500">
          Select a domain to investigate
        </div>
      )}
    </div>
  );
}
