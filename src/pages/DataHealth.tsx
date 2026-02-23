import { MetricCard } from "@/components/MetricCard";
import { MOCK_WEEKLY_STATS } from "@/services/mockData";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { Database, Server, AlertTriangle, FileText, CheckCircle, Activity } from "lucide-react";

export function DataHealth() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Data Health</h1>
        <p className="text-slate-400 mt-2">Pipeline Monitoring & Data Quality</p>
      </div>

      {/* Operational Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Records" 
          value="1.2M" 
          icon={Database}
          change="+50k this week"
          changeType="positive"
        />
        <MetricCard 
          title="Ingestion Rate" 
          value="850/s" 
          icon={Activity}
          change="-2% vs avg"
          changeType="neutral"
        />
        <MetricCard 
          title="Missing Values" 
          value="0.04%" 
          icon={AlertTriangle}
          change="Within limits"
          changeType="positive"
        />
        <MetricCard 
          title="Pipeline Status" 
          value="Healthy" 
          icon={CheckCircle}
          change="Uptime 99.9%"
          changeType="positive"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ingestion Volume */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-white mb-6">Weekly Ingestion Volume</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_WEEKLY_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.2}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="connection_volume" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Processing Latency */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-white mb-6">Processing Latency (ms)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_WEEKLY_STATS.map(s => ({...s, latency: Math.random() * 50 + 100}))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{fontSize: 12}} />
                <YAxis stroke="#94a3b8" tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Line type="monotone" dataKey="latency" stroke="#f59e0b" strokeWidth={2} dot={{r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Data Quality Report */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white">Feature Quality Report</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/50 text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Feature Name</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Fill Rate</th>
                <th className="px-6 py-3 font-medium">Distribution</th>
                <th className="px-6 py-3 font-medium">Drift Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                { name: 'etld1', type: 'String', fill: '100%', dist: 'Uniform', drift: 'Stable' },
                { name: 'triage_score', type: 'Float', fill: '100%', dist: 'Bimodal', drift: 'Stable' },
                { name: 'tranco_rank', type: 'Integer', fill: '58%', dist: 'Power Law', drift: 'Stable' },
                { name: 'entropy', type: 'Float', fill: '99.9%', dist: 'Normal', drift: 'Warning' },
                { name: 'nx_ratio', type: 'Float', fill: '100%', dist: 'Skewed', drift: 'Stable' },
                { name: 'burstiness', type: 'Float', fill: '98.5%', dist: 'Normal', drift: 'Stable' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-3 font-mono text-slate-300">{row.name}</td>
                  <td className="px-6 py-3 text-slate-400">{row.type}</td>
                  <td className="px-6 py-3 text-emerald-400">{row.fill}</td>
                  <td className="px-6 py-3 text-slate-400">{row.dist}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                      row.drift === 'Stable' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                    }`}>
                      {row.drift}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
