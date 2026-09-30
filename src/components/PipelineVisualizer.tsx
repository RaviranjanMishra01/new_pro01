'use client';

import React, { useState } from 'react';
import { 
  Instagram, 
  Webhook, 
  ShieldCheck, 
  Database, 
  Layers, 
  Cpu, 
  Workflow, 
  Target, 
  Send, 
  Share2, 
  BarChart3, 
  Play, 
  CheckCircle2, 
  Clock, 
  Hash, 
  Terminal,
  Zap,
  RefreshCw
} from 'lucide-react';
import { PipelineStage, SimulationStepResult } from '@/lib/pipeline/types';

const STAGES: Array<{ id: PipelineStage; label: string; icon: any; color: string; desc: string }> = [
  { id: 'INSTAGRAM_EVENT', label: 'Instagram', icon: Instagram, color: 'text-pink-500', desc: 'User activity event' },
  { id: 'WEBHOOK_RECEIVED', label: 'Webhook', icon: Webhook, color: 'text-purple-400', desc: 'HTTPS ingress API' },
  { id: 'VALIDATION_IDEMPOTENCY', label: 'Validation + Idempotency', icon: ShieldCheck, color: 'text-blue-400', desc: 'SHA-256 HMAC check' },
  { id: 'MONGO_STORED', label: 'MongoDB Event', icon: Database, color: 'text-emerald-500', desc: 'Raw event store' },
  { id: 'REDIS_BULLMQ_QUEUED', label: 'Redis / BullMQ', icon: Layers, color: 'text-red-500', desc: 'High-throughput queue' },
  { id: 'WORKER_DISPATCH', label: 'Worker', icon: Cpu, color: 'text-amber-400', desc: 'Concurrent job processor' },
  { id: 'AUTOMATION_ENGINE', label: 'Automation Engine', icon: Workflow, color: 'text-indigo-400', desc: 'Rule evaluator' },
  { id: 'TRIGGER_MATCHED', label: 'Trigger Matcher', icon: Target, color: 'text-cyan-400', desc: 'Keyword matcher' },
  { id: 'ACTIONS_EXECUTION', label: 'Actions', icon: Send, color: 'text-lime-400', desc: 'DM payload builder' },
  { id: 'INSTAGRAM_API_DISPATCH', label: 'Instagram API', icon: Share2, color: 'text-rose-500', desc: 'Graph API dispatch' },
  { id: 'ANALYTICS_RECORDED', label: 'Analytics', icon: BarChart3, color: 'text-yellow-400', desc: 'Metrics & lead logger' },
];

export const PipelineVisualizer: React.FC = () => {
  const [triggerType, setTriggerType] = useState<'REEL_COMMENT' | 'POST_COMMENT' | 'STORY_REPLY' | 'DIRECT_MESSAGE'>('REEL_COMMENT');
  const [username, setUsername] = useState<string>('emma.k');
  const [text, setText] = useState<string>('LINK');
  
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(-1);
  const [simulationResults, setSimulationResults] = useState<SimulationStepResult[]>([]);
  const [selectedLog, setSelectedLog] = useState<SimulationStepResult | null>(null);

  const runSimulation = async () => {
    setIsRunning(true);
    setActiveStageIndex(0);
    setSimulationResults([]);
    setSelectedLog(null);

    try {
      const res = await fetch('/api/pipeline/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ triggerType, username, text })
      });
      const data = await res.json();

      if (data.steps) {
        // Animate node progression step-by-step
        for (let i = 0; i < data.steps.length; i++) {
          setActiveStageIndex(i);
          setSimulationResults(prev => [...prev, data.steps[i]]);
          setSelectedLog(data.steps[i]);
          await new Promise(r => setTimeout(r, 220));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <section id="pipeline" className="bg-creator-dark text-white py-16 px-4 lg:px-8 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800/80 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-[11px] font-extrabold uppercase text-creator-lime">
              <Zap className="h-3.5 w-3.5 fill-creator-lime" />
              <span>ARCHITECTURE ENGINE SPECIFICATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Event Pipeline Visualizer
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
              Simulate an incoming Instagram webhook event through all 11 stages of the event processing pipeline.
            </p>
          </div>

          {/* Controls Panel */}
          <div className="flex flex-wrap items-center gap-3 bg-zinc-900/90 p-3 rounded-2xl border border-zinc-800">
            <select
              value={triggerType}
              onChange={(e: any) => setTriggerType(e.target.value)}
              className="bg-zinc-800 text-xs text-white font-bold rounded-xl px-3 py-2 border border-zinc-700 focus:outline-none"
            >
              <option value="REEL_COMMENT">Reel Comment</option>
              <option value="POST_COMMENT">Post Comment</option>
              <option value="STORY_REPLY">Story Reply</option>
              <option value="DIRECT_MESSAGE">Direct Message</option>
            </select>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-24 bg-zinc-800 text-xs text-white font-bold rounded-xl px-3 py-2 border border-zinc-700 focus:outline-none"
            />

            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Keyword"
              className="w-24 bg-zinc-800 text-xs text-white font-bold rounded-xl px-3 py-2 border border-zinc-700 focus:outline-none"
            />

            <button
              onClick={runSimulation}
              disabled={isRunning}
              className="flex items-center space-x-2 rounded-xl bg-creator-lime px-5 py-2 text-xs font-black text-black hover:bg-creator-limeHover transition shadow-lg active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-black" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-black text-black" />
                  <span>Run Pipeline</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Pipeline Nodes Workflow Diagram */}
        <div className="relative rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 lg:p-8 overflow-x-auto shadow-2xl">
          
          <div className="min-w-[1000px] flex items-center justify-between gap-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCompleted = idx <= activeStageIndex;
              const isCurrent = idx === activeStageIndex;
              const stepResult = simulationResults.find(s => s.stage === stage.id);

              return (
                <React.Fragment key={stage.id}>
                  {/* Node Card */}
                  <div
                    onClick={() => stepResult && setSelectedLog(stepResult)}
                    className={`relative flex flex-col items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer w-[100px] h-[130px] text-center ${
                      isCurrent
                        ? 'border-creator-lime bg-zinc-900 shadow-[0_0_20px_rgba(204,255,0,0.3)] scale-105 z-10'
                        : isCompleted
                        ? 'border-emerald-500/50 bg-zinc-900/60'
                        : 'border-zinc-800/80 bg-zinc-900/20 opacity-60'
                    }`}
                  >
                    {/* Top Status Light */}
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[9px] font-extrabold text-zinc-500">
                        0{idx + 1}
                      </span>
                      <div
                        className={`h-2 w-2 rounded-full ${
                          isCurrent
                            ? 'bg-creator-lime animate-ping'
                            : isCompleted
                            ? 'bg-emerald-500'
                            : 'bg-zinc-700'
                        }`}
                      />
                    </div>

                    {/* Node Icon */}
                    <div className={`p-2 rounded-xl bg-zinc-800/80 ${stage.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>

                    {/* Label */}
                    <span className="text-[10px] font-bold text-white leading-tight line-clamp-2">
                      {stage.label}
                    </span>

                    {/* Execution Latency Badge */}
                    {stepResult && (
                      <span className="text-[9px] font-mono font-semibold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                        {stepResult.executionTimeMs}ms
                      </span>
                    )}
                  </div>

                  {/* Flow Arrow / Connector Line */}
                  {idx < STAGES.length - 1 && (
                    <div className="flex-1 h-[2px] bg-zinc-800 relative min-w-[16px]">
                      <div
                        className={`h-full bg-gradient-to-r from-creator-lime to-emerald-400 transition-all duration-300 ${
                          idx < activeStageIndex ? 'w-full' : 'w-0'
                        }`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

        </div>

        {/* Selected Node Execution Output Console */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center space-x-2">
              <Terminal className="h-4 w-4 text-creator-lime" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Stage Payload Inspector & Logs
              </span>
            </div>
            {selectedLog && (
              <span className="text-xs font-mono text-zinc-400">
                Stage: <strong className="text-creator-lime">{selectedLog.name}</strong>
              </span>
            )}
          </div>

          {selectedLog ? (
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="flex items-center space-x-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-white font-bold">{selectedLog.log.title}</span>
                </span>
                <span className="text-[11px] text-zinc-500">{selectedLog.log.timestamp}</span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 text-zinc-300 text-xs border border-zinc-800">
                {selectedLog.log.details}
              </div>

              {selectedLog.log.data && (
                <div className="p-3 rounded-xl bg-black text-creator-lime text-[11px] font-mono border border-zinc-800 overflow-x-auto">
                  <pre>{JSON.stringify(selectedLog.log.data, null, 2)}</pre>
                </div>
              )}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-zinc-500 font-mono">
              Click on any node in the pipeline above or click "Run Pipeline" to view real-time stage payloads.
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
