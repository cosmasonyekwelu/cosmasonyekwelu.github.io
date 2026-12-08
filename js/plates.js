/**
 * Architectural Product Preview Plates (Pure HTML/CSS — zero heavy image assets)
 * Used in both the Order-Book Ledger preview and the Full-Screen Case Study overlay.
 */

import { formatUsdt } from "./utils.js";

export function renderVisualPlate(variant, marketState) {
  if (variant === "crm") {
    return `
      <div class="plate">
        <div class="plate-head">
          <span class="plate-title"><span class="status-dot"></span>ZURA_CRM // PIPELINE</span>
          <span class="badge badge-live">JWT · RBAC: ADMIN</span>
        </div>
        <div class="plate-crm-grid">
          <div class="plate-crm-col">
            <div class="plate-crm-head"><span>NEW</span><span>04</span></div>
            <div class="plate-crm-card">Kora Freight NG</div>
            <div class="plate-crm-card">Apex Imports</div>
          </div>
          <div class="plate-crm-col">
            <div class="plate-crm-head"><span style="color:var(--accent);font-weight:700">SUBSCRIBED</span><span>09</span></div>
            <div class="plate-crm-card">Lagos ColdChain</div>
            <div class="plate-crm-card">Verve Supply Co</div>
          </div>
          <div class="plate-crm-col">
            <div class="plate-crm-head"><span>FORMER</span><span>02</span></div>
            <div class="plate-crm-card">Delta Retail</div>
          </div>
        </div>
        <div class="plate-foot">
          <span>POST /api/v1/deals/stage → 200 OK</span>
          <span style="color:var(--accent)">MONGODB SYNCED</span>
        </div>
      </div>
    `;
  }

  if (variant === "btc") {
    const liveVal =
      marketState && marketState.price
        ? `≈ $${formatUsdt(marketState.price * 0.425, 2)} USDT (live spot)`
        : "Live BTC/USDT valuation sync";

    return `
      <div class="plate">
        <div class="plate-head">
          <span class="plate-title"><span class="status-dot is-amber"></span>BTC_RECEIPT // ON-CHAIN</span>
          <span class="badge badge-slot">6 CONFS · MAINNET</span>
        </div>
        <div class="plate-btc-grid">
          <div class="plate-box">
            <div style="font-size:0.62rem;color:var(--ink-muted)">CONFIRMED TRANSFER</div>
            <div class="plate-btc-amt">0.42500 BTC</div>
            <div style="margin-top:0.2rem;font-size:0.68rem;color:var(--accent)" data-live-btc-notional>${liveVal}</div>
            <div style="margin-top:0.65rem;padding-top:0.5rem;border-top:1px solid var(--border-hairline);font-size:0.62rem;color:var(--ink-secondary);display:flex;justify-content:space-between">
              <span>TXID</span><span>8f3c...a91d</span>
            </div>
          </div>
          <div class="plate-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.5rem">
            <div style="font-size:0.62rem;color:var(--ink-muted)">EXPORT ENGINE</div>
            <div style="display:flex;flex-direction:column;gap:0.3rem;font-size:0.64rem">
              <div class="plate-crm-card" style="margin:0">Frame: Mobile Device</div>
              <div class="plate-crm-card" style="margin:0">Lib: html-to-image</div>
            </div>
            <div style="text-align:center;padding:0.32rem;border-radius:3px;background:var(--accent);color:var(--accent-ink);font-weight:700;font-size:0.62rem">
              EXPORT PNG 1080px
            </div>
          </div>
        </div>
        <div class="plate-foot">
          <span>CLIENT-SIDE RASTERIZATION</span>
          <span style="color:var(--accent)">ZERO SERVER LATENCY</span>
        </div>
      </div>
    `;
  }

  if (variant === "social") {
    return `
      <div class="plate">
        <div class="plate-head">
          <span class="plate-title"><span class="status-dot"></span>TWITTERPLUS // SOCKET.IO</span>
          <span class="badge badge-live">WS CONNECTED</span>
        </div>
        <div class="plate-social-list">
          <div class="plate-social-row">
            <div style="min-width:0">
              <div style="font-weight:700;color:var(--ink-primary)">dm:receive</div>
              <div style="font-size:0.64rem;color:var(--ink-secondary)">Room user_912 → instant push delivered (24ms)</div>
            </div>
            <span class="badge badge-live">LIVE</span>
          </div>
          <div class="plate-social-row">
            <div style="min-width:0">
              <div style="font-weight:700;color:var(--ink-primary)">post:retweet</div>
              <div style="font-size:0.64rem;color:var(--ink-secondary)">Optimistic feed mutation + MongoDB graph sync</div>
            </div>
            <span class="badge badge-live">OK</span>
          </div>
          <div class="plate-social-row">
            <div style="min-width:0">
              <div style="font-weight:700;color:var(--ink-primary)">notify:mention</div>
              <div style="font-size:0.64rem;color:var(--ink-secondary)">Hashtag index #buildinpublic matched · 3 listeners</div>
            </div>
            <span class="badge badge-live">PUSH</span>
          </div>
        </div>
        <div class="plate-foot">
          <span>MERN · JWT ROOMS · MEDIA UPLOAD</span>
          <span style="color:var(--accent)">REAL-TIME STREAM</span>
        </div>
      </div>
    `;
  }

  if (variant === "ai-agent") {
    return `
      <div class="plate is-slot">
        <div class="plate-head">
          <span class="plate-title"><span class="status-dot is-amber"></span>AI_AGENT_SLOT // 04</span>
          <span class="badge badge-slot">OPEN SLOT</span>
        </div>
        <div class="plate-slot-flow">
          <div class="plate-slot-node">
            <div style="font-size:0.6rem;color:var(--ink-muted)">01 TRIGGER</div>
            <div style="margin-top:0.25rem;font-weight:700">Webhook</div>
          </div>
          <div class="plate-slot-node is-highlight">
            <div style="font-size:0.6rem;color:var(--accent)">02 AGENT</div>
            <div style="margin-top:0.25rem;font-weight:700">Claude + n8n</div>
          </div>
          <div class="plate-slot-node">
            <div style="font-size:0.6rem;color:var(--ink-muted)">03 ACTION</div>
            <div style="margin-top:0.25rem;font-weight:700">CRM Sync</div>
          </div>
        </div>
        <div class="plate-foot">
          <span>EDIT data.js TO PUBLISH</span>
          <span style="color:var(--amber)">SLOT READY</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="plate is-slot">
      <div class="plate-head">
        <span class="plate-title"><span class="status-dot is-amber"></span>OTC_AGENT_SLOT // 05</span>
        <span class="badge badge-slot">OPEN SLOT</span>
      </div>
      <div class="plate-social-list">
        <div class="plate-social-row">
          <span style="color:var(--ink-secondary)">SPREAD MONITOR</span>
          <span style="color:var(--accent);font-weight:700">WS + REDIS READY</span>
        </div>
        <div class="plate-social-row">
          <span style="color:var(--ink-secondary)">RISK & QUOTE BOT</span>
          <span style="color:var(--amber);font-weight:700">AWAITING RELEASE</span>
        </div>
      </div>
      <div class="plate-foot">
        <span>EDIT data.js TO PUBLISH</span>
        <span style="color:var(--amber)">SLOT READY</span>
      </div>
    </div>
  `;
}
