'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Sparkles, AlertCircle, ToggleLeft, ToggleRight } from 'lucide-react';
import { AutomationRule, TriggerType } from '@/lib/pipeline/types';

export const WorkflowBuilder: React.FC = () => {
  const [rules, setRules] = useState<AutomationRule[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [triggerType, setTriggerType] = useState<TriggerType>('REEL_COMMENT');
  const [keywords, setKeywords] = useState('');
  const [responseMessage, setResponseMessage] = useState('');
  const [buttonLabel, setButtonLabel] = useState('Shop Now →');
  const [buttonUrl, setButtonUrl] = useState('https://creatorflow.io/special');
  const [collectLead, setCollectLead] = useState(true);

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchRules = async () => {
    try {
      const res = await fetch('/api/automations');
      const data = await res.json();
      if (data.rules) setRules(data.rules);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const handleCreateRule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !keywords || !responseMessage) return;

    setSaving(true);
    try {
      const res = await fetch('/api/automations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          triggerType,
          keywords,
          responseMessage,
          buttonLabel,
          buttonUrl,
          collectLead
        })
      });

      const data = await res.json();
      if (data.rule) {
        setRules(prev => [data.rule, ...prev]);
        setSuccessMsg(`Automation "${name}" created successfully!`);
        setName('');
        setKeywords('');
        setResponseMessage('');
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="builder" className="bg-creator-dark text-white py-16 px-4 lg:px-8 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl space-y-12">
        
        {/* Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-[11px] font-extrabold uppercase text-blue-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AUTOMATION FLOW ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Workflow & Trigger Builder
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            Configure keyword triggers, automated DM replies, CTA button links, and lead email collection rules.
          </p>
        </div>

        {/* 2 Columns: Create New Form + Active Automation Rules List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Create Rule Form */}
          <div className="lg:col-span-5 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="text-lg font-black text-white flex items-center space-x-2">
                <Plus className="h-5 w-5 text-creator-lime" />
                <span>Create Automation Rule</span>
              </h3>
            </div>

            {successMsg && (
              <div className="flex items-center space-x-2 rounded-2xl bg-emerald-950/80 border border-emerald-800 p-3 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreateRule} className="space-y-4 text-xs font-medium">
              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Automation Name</label>
                <input
                  type="text"
                  placeholder="e.g. VIP Promo Link DM"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Trigger Type</label>
                  <select
                    value={triggerType}
                    onChange={(e: any) => setTriggerType(e.target.value)}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime"
                  >
                    <option value="REEL_COMMENT">Reel Comment</option>
                    <option value="POST_COMMENT">Post Comment</option>
                    <option value="STORY_REPLY">Story Reply</option>
                    <option value="DIRECT_MESSAGE">Direct Message</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Keywords (comma sep)</label>
                  <input
                    type="text"
                    placeholder="LINK, PROMO, DEAL"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Automated Response DM</label>
                <textarea
                  rows={3}
                  placeholder="Hey! Thanks for commenting 🙌 Here is your exclusive link:"
                  value={responseMessage}
                  onChange={(e) => setResponseMessage(e.target.value)}
                  className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">CTA Button Text</label>
                  <input
                    type="text"
                    placeholder="Shop Now →"
                    value={buttonLabel}
                    onChange={(e) => setButtonLabel(e.target.value)}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Button Destination URL</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={buttonUrl}
                    onChange={(e) => setButtonUrl(e.target.value)}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-white focus:outline-none focus:border-creator-lime"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                <span className="text-zinc-300 font-bold">Capture Lead Email Automatically?</span>
                <button
                  type="button"
                  onClick={() => setCollectLead(!collectLead)}
                  className="text-creator-lime"
                >
                  {collectLead ? (
                    <ToggleRight className="h-7 w-7 text-creator-lime fill-creator-lime" />
                  ) : (
                    <ToggleLeft className="h-7 w-7 text-zinc-600" />
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-2xl bg-creator-lime py-3 text-xs font-black text-black hover:bg-creator-limeHover transition shadow-md active:scale-95 cursor-pointer"
              >
                {saving ? 'Saving...' : 'Deploy Automation Rule →'}
              </button>
            </form>
          </div>

          {/* Active Automations List */}
          <div className="lg:col-span-7 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="text-lg font-black text-white">Active Automations ({rules.length})</h3>
              <span className="text-xs text-zinc-500 font-mono">Status: LIVE</span>
            </div>

            {loading ? (
              <div className="text-center py-10 text-xs text-zinc-500">Loading rules...</div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 space-y-3 hover:border-zinc-700 transition"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="h-2 w-2 rounded-full bg-creator-lime" />
                        <h4 className="font-extrabold text-sm text-white">{rule.name}</h4>
                        <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-zinc-400">
                          {rule.triggerType}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-xs font-mono text-zinc-400">
                        <span>{rule.stats.dmsSent} DMs</span>
                        <span>{rule.stats.leadsCaptured} Leads</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="text-zinc-500">Keywords:</span>
                      {rule.keywords.map((kw) => (
                        <span key={kw} className="rounded bg-creator-lime/20 border border-creator-lime/40 px-2 py-0.5 font-bold text-creator-lime text-[11px]">
                          {kw}
                        </span>
                      ))}
                    </div>

                    <div className="text-xs text-zinc-300 font-sans italic bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
                      "{rule.responseMessage}"
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
