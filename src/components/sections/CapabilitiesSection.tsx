"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Play, RotateCcw, Terminal } from "lucide-react";
import { capabilityLanes, type CapabilityLane } from "@/data/workflows";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";
import { useBtcUsdtFeed } from "@/hooks/useBtcUsdtFeed";

type NodeRunState = "idle" | "running" | "done";

export function CapabilitiesSection() {
  const market = useBtcUsdtFeed();
  const [activeLaneId, setActiveLaneId] = useState<CapabilityLane["id"]>(
    capabilityLanes[0].id
  );

  // Hydrate the Trading Systems simulation node with the real live BTC/USDT spot price
  const hydratedLanes = useMemo(() => {
    if (!market.price) return capabilityLanes;
    const spot = Number(market.price.toFixed(2));
    const notional = Number((0.425 * spot).toFixed(2));
    return capabilityLanes.map((lane) => {
      if (lane.id !== "trading-systems") return lane;
      return {
        ...lane,
        nodes: lane.nodes.map((node) =>
          node.id === "pricing"
            ? {
                ...node,
                logLine: `RATE_LOCK btc_usdt=${spot.toFixed(2)} · notional_usdt=${notional.toFixed(2)} · spread_bps=35`,
                payload: {
                  pair: "BTC/USDT",
                  live_spot_usdt: spot,
                  notional_usdt: notional,
                  spread_bps: 35,
                  feed: market.source,
                },
              }
            : node
        ),
      };
    });
  }, [market.price, market.source]);

  const activeLane =
    hydratedLanes.find((lane) => lane.id === activeLaneId) ??
    hydratedLanes[0];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    activeLane.nodes[0].id
  );
  const [nodeStates, setNodeStates] = useState<Record<string, NodeRunState>>(
    () =>
      Object.fromEntries(activeLane.nodes.map((n) => [n.id, "done" as const]))
  );
  const [logs, setLogs] = useState<string[]>(() =>
    activeLane.nodes.map((n) => `[${n.step}] ${n.logLine}`)
  );
  const [isRunning, setIsRunning] = useState(false);
  const [runCount, setRunCount] = useState(1);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const executeSimulation = useCallback(
    (lane: CapabilityLane) => {
      clearTimers();

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        setIsRunning(false);
        setNodeStates(
          Object.fromEntries(lane.nodes.map((n) => [n.id, "done" as const]))
        );
        setSelectedNodeId(lane.nodes[lane.nodes.length - 1].id);
        setLogs(lane.nodes.map((n) => `[${n.step}] ${n.logLine}`));
        setRunCount((prev) => prev + 1);
        return;
      }

      setIsRunning(true);
      setLogs([`[INIT] Dispatching ${lane.workflowTitle}`]);
      setNodeStates(
        Object.fromEntries(lane.nodes.map((n) => [n.id, "idle" as const]))
      );

      let elapsed = 120;

      lane.nodes.forEach((node, index) => {
        const startTimer = window.setTimeout(() => {
          setNodeStates((prev) => ({ ...prev, [node.id]: "running" }));
          setSelectedNodeId(node.id);
        }, elapsed);
        timersRef.current.push(startTimer);

        const stepDuration = Math.min(540, Math.max(260, node.latencyMs + 160));
        elapsed += stepDuration;

        const doneTimer = window.setTimeout(() => {
          setNodeStates((prev) => ({ ...prev, [node.id]: "done" }));
          setLogs((prev) => [...prev, `[${node.step}] ${node.logLine}`]);
          if (index === lane.nodes.length - 1) {
            setIsRunning(false);
            setRunCount((prev) => prev + 1);
          }
        }, elapsed);
        timersRef.current.push(doneTimer);

        elapsed += 90;
      });
    },
    [clearTimers]
  );

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleSelectLane = (lane: CapabilityLane) => {
    setActiveLaneId(lane.id);
    setSelectedNodeId(lane.nodes[0].id);
    executeSimulation(lane);
  };

  const inspectedNode =
    activeLane.nodes.find((n) => n.id === selectedNodeId) ??
    activeLane.nodes[0];

  const totalLatency = activeLane.nodes.reduce(
    (sum, n) => sum + n.latencyMs,
    0
  );

  return (
    <section
      id="capabilities"
      className="border-b border-hairline py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="01 // WHAT I DO · INTERACTIVE EXECUTION DESK"
            title="Three lanes. One execution standard."
            description="Select any lane below and run the live pipeline trace to inspect how I wire backend architecture, AI agents, and trading-grade reliability together."
            rightSlot={
              <div className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-3 py-2 font-mono text-[11px] text-ink-secondary">
                <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>INTERACTIVE SIMULATOR · CLICK NODES TO INSPECT</span>
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Rail: Three Interactive Lanes */}
          <div className="min-w-0 space-y-3 lg:col-span-5" role="tablist" aria-label="Capability Lanes">
            {hydratedLanes.map((lane) => {
              const isSelected = lane.id === activeLane.id;
              return (
                <button
                  key={lane.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectLane(lane)}
                  data-cursor="run"
                  className={`group relative w-full rounded-lg border p-5 text-left transition-all ${
                    isSelected
                      ? "border-accent bg-surface shadow-lg"
                      : "border-hairline bg-surface/50 hover:border-border-strong hover:bg-surface"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-lane-bar"
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-r bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-accent">
                      {lane.code}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {isSelected ? "ACTIVE" : "SELECT ▸"}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    {lane.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {lane.description}
                  </p>

                  {isSelected && (
                    <div className="mt-4 space-y-2 border-t border-hairline pt-3.5">
                      {lane.outcomes.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 text-xs text-ink"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {lane.stackTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-hairline bg-elevated px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Panel: Live Execution Pipeline Simulator (Signature Interaction) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-hairline bg-surface shadow-xl">
              {/* Simulator Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-elevated/70 px-4 py-3 sm:px-5">
                <div className="min-w-0 flex-1">
                  <p className="break-words font-mono text-xs font-semibold text-ink">
                    {activeLane.workflowTitle}
                  </p>
                  <p className="mt-0.5 break-words font-mono text-[11px] text-ink-muted">
                    {activeLane.workflowSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => executeSimulation(activeLane)}
                  disabled={isRunning}
                  data-cursor="run"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 font-mono text-xs font-bold tracking-wide text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {isRunning ? (
                    <>
                      <span className="h-2 w-2 animate-pulse rounded-full bg-accent-ink" />
                      <span>EXECUTING...</span>
                    </>
                  ) : runCount > 0 ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>RUN SIMULATION</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>RUN SIMULATION</span>
                    </>
                  )}
                </button>
              </div>

              {/* 4-Node Pipeline Graph */}
              <div className="border-b border-hairline p-4 sm:p-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {activeLane.nodes.map((node) => {
                    const state = nodeStates[node.id] ?? "idle";
                    const isInspected = inspectedNode.id === node.id;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`relative flex flex-col justify-between rounded-md border p-3 text-left font-mono transition-all ${
                          isInspected
                            ? "border-accent bg-elevated ring-1 ring-accent/40"
                            : state === "running"
                              ? "border-amber-signal bg-amber-soft"
                              : state === "done"
                                ? "border-hairline bg-canvas/80 hover:border-border-strong"
                                : "border-hairline/70 bg-canvas/40 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px]">
                          <span className="text-ink-muted">NODE {node.step}</span>
                          {state === "running" ? (
                            <span className="rounded bg-amber-signal/20 px-1.5 py-0.5 font-semibold text-amber-signal">
                              EXEC
                            </span>
                          ) : state === "done" ? (
                            <span className="inline-flex items-center gap-1 text-accent">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              OK
                            </span>
                          ) : (
                            <span className="text-ink-muted">WAIT</span>
                          )}
                        </div>

                        <div className="my-2.5">
                          <p className="text-xs font-bold text-ink">
                            {node.label}
                          </p>
                          <p className="mt-0.5 text-[10px] text-ink-secondary">
                            {node.service}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-hairline/80 pt-2 text-[10px] text-ink-muted">
                          <span>LATENCY</span>
                          <span className="font-semibold text-ink">
                            {node.latencyMs}ms
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Node Spec + Structured Payload Inspector */}
              <div className="grid flex-1 gap-4 border-b border-hairline p-4 sm:grid-cols-12 sm:p-5">
                <div className="flex min-w-0 flex-col justify-between sm:col-span-6">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                      INSPECTING NODE {inspectedNode.step} // {inspectedNode.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {inspectedNode.spec}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded border border-hairline bg-canvas/70 px-3 py-2 font-mono text-xs">
                    <span className="text-ink-muted">
                      {activeLane.summaryMetric.label}
                    </span>
                    <span className="font-semibold text-accent">
                      {activeLane.summaryMetric.value}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 overflow-hidden rounded-md border border-hairline bg-canvas p-3.5 font-mono text-[11px] sm:col-span-6">
                  <div className="mb-2 flex items-center justify-between border-b border-hairline pb-1.5 text-[10px] text-ink-muted">
                    <span>STRUCTURED PAYLOAD</span>
                    <span>JSON · {inspectedNode.latencyMs}ms</span>
                  </div>
                  <pre className="max-w-full overflow-x-auto whitespace-pre-wrap break-words leading-relaxed text-ink-secondary">
                    <code>
                      {JSON.stringify(inspectedNode.payload, null, 2)}
                    </code>
                  </pre>
                </div>
              </div>

              {/* Live Execution Trace Log */}
              <div className="min-w-0 bg-canvas/90 px-4 py-3.5 font-mono text-[11px] sm:px-5">
                <div className="mb-2 flex items-center justify-between gap-2 text-[10px] text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3 w-3 text-accent" aria-hidden="true" />
                    EXECUTION BLOTTER TRACE
                  </span>
                  <span>TOTAL: {totalLatency}ms</span>
                </div>
                <div className="max-h-28 space-y-1 overflow-y-auto">
                  {logs.map((line, index) => (
                    <p
                      key={`${line}-${index}`}
                      className="break-all text-ink-secondary sm:break-words"
                    >
                      <span className="mr-2 text-accent">▸</span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
