/**
 * Signature Interaction: Live Execution Desk Simulator (#capabilities)
 * Interactive 3-lane workflow tracer with live step animations, inspectable
 * node specs, formatted JSON payloads, and live BTC/USDT spot injection.
 */

import { WORKFLOWS } from "../data.js";
import { getMarketState, subscribeMarket } from "./market.js";
import { escapeHtml, prefersReducedMotion } from "./utils.js";

export function initSimulator() {
  const laneContainer = document.getElementById("simLaneList");
  const titleEl = document.getElementById("simWorkflowTitle");
  const subEl = document.getElementById("simWorkflowSub");
  const runBtn = document.getElementById("simRunBtn");
  const nodesGrid = document.getElementById("simNodesGrid");
  const specLabelEl = document.getElementById("simSpecLabel");
  const specBodyEl = document.getElementById("simSpecBody");
  const metricLabelEl = document.getElementById("simMetricLabel");
  const metricValEl = document.getElementById("simMetricVal");
  const jsonLatencyEl = document.getElementById("simJsonLatency");
  const jsonCodeEl = document.getElementById("simJsonCode");
  const logTotalEl = document.getElementById("simLogTotal");
  const logLinesEl = document.getElementById("simLogLines");

  if (!laneContainer || !nodesGrid) return;

  let activeLaneId = WORKFLOWS[0].id;
  let inspectedNodeId = WORKFLOWS[0].nodes[0].id;
  let nodeStates = {};
  let logs = [];
  let isRunning = false;
  let timers = [];

  function getHydratedLane(laneId) {
    const raw = WORKFLOWS.find((l) => l.id === laneId) || WORKFLOWS[0];
    const market = getMarketState();
    if (raw.id !== "trading-systems" || !market.price) return raw;

    const spot = Number(market.price.toFixed(2));
    const notional = Number((0.425 * spot).toFixed(2));

    return {
      ...raw,
      nodes: raw.nodes.map((node) =>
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
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function renderLanes() {
    laneContainer.innerHTML = WORKFLOWS.map((lane) => {
      const isSelected = lane.id === activeLaneId;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isSelected}"
          class="lane-card ${isSelected ? "is-active" : ""}"
          data-lane-id="${escapeHtml(lane.id)}"
          data-cursor="run"
        >
          <div class="lane-card-top">
            <span style="color:var(--accent);font-weight:700">${escapeHtml(lane.code)}</span>
            <span style="color:var(--ink-muted)">${isSelected ? "ACTIVE" : "SELECT ▸"}</span>
          </div>
          <h3 class="lane-title">${escapeHtml(lane.title)}</h3>
          <p class="lane-desc">${escapeHtml(lane.description)}</p>
          ${
            isSelected
              ? `
            <div class="lane-details">
              ${lane.outcomes
                .map(
                  (o) => `
                <div class="lane-outcome">
                  <span class="status-dot" style="margin-top:0.42rem"></span>
                  <span>${escapeHtml(o)}</span>
                </div>`
                )
                .join("")}
              <div class="lane-tags">
                ${lane.stackTags
                  .map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`)
                  .join("")}
              </div>
            </div>`
              : ""
          }
        </button>
      `;
    }).join("");
  }

  function renderConsole() {
    const lane = getHydratedLane(activeLaneId);
    const inspected =
      lane.nodes.find((n) => n.id === inspectedNodeId) || lane.nodes[0];
    const totalLatency = lane.nodes.reduce((acc, n) => acc + n.latencyMs, 0);

    if (titleEl) titleEl.textContent = lane.workflowTitle;
    if (subEl) subEl.textContent = lane.workflowSubtitle;
    if (runBtn) {
      runBtn.disabled = isRunning;
      runBtn.textContent = isRunning ? "EXECUTING..." : "RUN SIMULATION ▸";
    }

    nodesGrid.innerHTML = lane.nodes
      .map((node) => {
        const state = nodeStates[node.id] || "done";
        const isInspected = node.id === inspected.id;
        const statusMarkup =
          state === "running"
            ? `<span style="color:var(--amber);font-weight:700">EXEC</span>`
            : state === "done"
              ? `<span style="color:var(--accent);font-weight:700">✓ OK</span>`
              : `<span>WAIT</span>`;

        return `
          <button
            type="button"
            class="sim-node ${state === "running" ? "is-running" : ""} ${isInspected ? "is-inspected" : ""}"
            data-node-id="${escapeHtml(node.id)}"
          >
            <div class="sim-node-top">
              <span>NODE ${escapeHtml(node.step)}</span>
              ${statusMarkup}
            </div>
            <div>
              <div class="sim-node-label">${escapeHtml(node.label)}</div>
              <div class="sim-node-service">${escapeHtml(node.service)}</div>
            </div>
            <div class="sim-node-foot">
              <span>LATENCY</span>
              <strong style="color:var(--ink-primary)">${node.latencyMs}ms</strong>
            </div>
          </button>
        `;
      })
      .join("");

    if (specLabelEl) {
      specLabelEl.textContent = `INSPECTING NODE ${inspected.step} // ${inspected.label.toUpperCase()}`;
    }
    if (specBodyEl) specBodyEl.textContent = inspected.spec;
    if (metricLabelEl) metricLabelEl.textContent = lane.summaryMetric.label;
    if (metricValEl) metricValEl.textContent = lane.summaryMetric.value;
    if (jsonLatencyEl) jsonLatencyEl.textContent = `JSON · ${inspected.latencyMs}ms`;
    if (jsonCodeEl) {
      jsonCodeEl.textContent = JSON.stringify(inspected.payload, null, 2);
    }
    if (logTotalEl) logTotalEl.textContent = `TOTAL: ${totalLatency}ms`;
    if (logLinesEl) {
      logLinesEl.innerHTML = logs
        .map(
          (line) =>
            `<div class="sim-log-line"><span style="color:var(--accent);margin-right:0.4rem">▸</span>${escapeHtml(line)}</div>`
        )
        .join("");
    }
  }

  function runSimulation(laneId) {
    clearTimers();
    const lane = getHydratedLane(laneId);

    if (prefersReducedMotion()) {
      isRunning = false;
      nodeStates = Object.fromEntries(lane.nodes.map((n) => [n.id, "done"]));
      inspectedNodeId = lane.nodes[lane.nodes.length - 1].id;
      logs = lane.nodes.map((n) => `[${n.step}] ${n.logLine}`);
      renderConsole();
      return;
    }

    isRunning = true;
    nodeStates = Object.fromEntries(lane.nodes.map((n) => [n.id, "idle"]));
    logs = [`[INIT] Dispatching ${lane.workflowTitle}`];
    renderConsole();

    let elapsed = 120;
    lane.nodes.forEach((node, idx) => {
      timers.push(
        window.setTimeout(() => {
          nodeStates[node.id] = "running";
          inspectedNodeId = node.id;
          renderConsole();
        }, elapsed)
      );

      elapsed += Math.min(520, Math.max(250, node.latencyMs + 150));

      timers.push(
        window.setTimeout(() => {
          nodeStates[node.id] = "done";
          logs.push(`[${node.step}] ${node.logLine}`);
          if (idx === lane.nodes.length - 1) {
            isRunning = false;
          }
          renderConsole();
        }, elapsed)
      );

      elapsed += 90;
    });
  }

  // Initial settled state (zero jarring motion on load)
  const initialLane = getHydratedLane(activeLaneId);
  nodeStates = Object.fromEntries(initialLane.nodes.map((n) => [n.id, "done"]));
  logs = initialLane.nodes.map((n) => `[${n.step}] ${n.logLine}`);
  renderLanes();
  renderConsole();

  laneContainer.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-lane-id]");
    if (!btn) return;
    activeLaneId = btn.dataset.laneId;
    const lane = getHydratedLane(activeLaneId);
    inspectedNodeId = lane.nodes[0].id;
    renderLanes();
    runSimulation(activeLaneId);
  });

  nodesGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-node-id]");
    if (!btn) return;
    inspectedNodeId = btn.dataset.nodeId;
    renderConsole();
  });

  runBtn?.addEventListener("click", () => {
    runSimulation(activeLaneId);
  });

  // Refresh Trading Systems JSON payload automatically when live BTC/USDT ticks arrive
  subscribeMarket(() => {
    if (activeLaneId === "trading-systems" && !isRunning) {
      const lane = getHydratedLane(activeLaneId);
      logs = lane.nodes.map((n) => `[${n.step}] ${n.logLine}`);
      renderConsole();
    }
  });
}
