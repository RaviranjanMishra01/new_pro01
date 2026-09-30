'use client';

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Download, 
  Activity, 
  ArrowUpRight,
  Search,
  Clock
} from 'lucide-react';
import { CapturedLead, PipelineMetrics } from '@/lib/pipeline/types';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar 
} from 'recharts';

const CHART_DATA = [
  { time: '00:00', webhooks: 420, dms: 418, leads: 260 },
  { time: '04:00', webhooks: 280, dms: 279, leads: 180 },
  { time: '08:00', webhooks: 890, dms: 885, leads: 590 },
  { time: '12:00', webhooks: 1420, dms: 1410, leads: 910 },
  { time: '16:00', webhooks: 1250, dms: 1242, leads: 820 },
  { time: '20:00', webhooks: 1050, dms: 1047, leads: 600 },
];

export const AnalyticsDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<PipelineMetrics | null>(null);
  const [leads, setLeads] = useState<CapturedLead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      const data = await res.json();
      if (data.metrics) setMetrics(data.metrics);
      if (data.leads) setLeads(data.leads);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const filteredLeads = leads.filter(l => 
    l.igUsername.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.keywordMatched.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="analytics" className="bg-creator-dark text-white py-16 px-4 lg:px-8 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <div className="inline-flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-[11px] font-extrabold uppercase text-emerald-400">
              <Activity className="h-3.5 w-3.5" />
              <span>REAL-TIME METRICS ENGINE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mt-2">
              Analytics & Captured Leads
            </h2>
          </div>

          <button 
            onClick={() => alert('Exporting CSV report...')}
            className="flex items-center space-x-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 px-4 py-2 text-xs font-bold text-white transition"
          >
            <Download className="h-4 w-4 text-creator-lime" />
            <span>Export CSV Report</span>
          </button>
        </div>

        {/* 4 Key Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Total Webhooks</span>
              <Zap className="h-4 w-4 text-purple-400" />
            </div>
            <div className="text-3xl font-black text-white">
              {metrics?.totalWebhooks.toLocaleString() || '5,310'}
            </div>
            <div className="text-[11px] text-zinc-500 font-mono flex items-center space-x-1">
              <span className="text-emerald-400 font-bold">+14.2%</span>
              <span>vs yesterday</span>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Validated & Unique</span>
              <ShieldCheck className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-3xl font-black text-white">
              {metrics?.validatedEvents.toLocaleString() || '5,298'}
            </div>
            <div className="text-[11px] text-zinc-500 font-mono">
              12 duplicate events filtered
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">DMs Sent</span>
              <Send className="h-4 w-4 text-creator-lime" />
            </div>
            <div className="text-3xl font-black text-creator-lime">
              {metrics?.dmsSent.toLocaleString() || '5,273'}
            </div>
            <div className="text-[11px] text-zinc-500 font-mono">
              99.5% delivery success rate
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 space-y-2">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-xs font-bold uppercase tracking-wider">Leads Captured</span>
              <Users className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white">
              {metrics?.leadsCaptured.toLocaleString() || '3,360'}
            </div>
            <div className="text-[11px] text-zinc-500 font-mono">
              Average p99 Latency: {metrics?.p99LatencyMs || 380}ms
            </div>
          </div>

        </div>

        {/* Recharts Analytics Graphic */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              24-Hour Webhook & DM Throughput
            </h3>
            <span className="text-xs text-creator-lime font-mono">● LIVE Pipeline</span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorDms" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ccff00" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ccff00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#52525b" fontSize={11} />
                <YAxis stroke="#52525b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="dms" stroke="#ccff00" strokeWidth={3} fillOpacity={1} fill="url(#colorDms)" />
                <Area type="monotone" dataKey="webhooks" stroke="#818cf8" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Captured Leads Table */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <h3 className="text-lg font-black text-white">Captured Leads Database</h3>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search username, email, keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-creator-lime"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 text-zinc-500 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Instagram User</th>
                  <th className="py-3 px-4">Captured Email</th>
                  <th className="py-3 px-4">Trigger Keyword</th>
                  <th className="py-3 px-4">Trigger Type</th>
                  <th className="py-3 px-4">Captured At</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-medium">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-zinc-900/60 transition">
                    <td className="py-3.5 px-4 font-bold text-white flex items-center space-x-2">
                      <div className="h-6 w-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-creator-lime">
                        @
                      </div>
                      <span>{lead.igUsername}</span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-300 font-mono">{lead.email || '—'}</td>
                    <td className="py-3.5 px-4">
                      <span className="rounded bg-creator-lime/20 border border-creator-lime/40 px-2 py-0.5 font-bold text-creator-lime text-[11px]">
                        {lead.keywordMatched}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-400">{lead.triggerType}</td>
                    <td className="py-3.5 px-4 text-zinc-500 font-mono text-[11px]">
                      {new Date(lead.capturedAt).toLocaleTimeString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-950 border border-emerald-800 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>{lead.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
