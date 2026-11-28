/**
 * Phase 3: Interactive Animated Architecture Renderer (Vanilla ES Module)
 * Auto-laid-out layered SVG with flowing dashed edges, packet dots, sequential pulsing,
 * Play/Pause/Step/Restart/Speed/Fit toolbar, hover popover, upstream/downstream path highlight,
 * and wheel zoom + drag pan.
 */

const NODE_COLORS = {
  start: { fill: "#064E3B", stroke: "#10B981" },
  end: { fill: "#064E3B", stroke: "#10B981" },
  process: { fill: "#172554", stroke: "#3B82F6" },
  decision: { fill: "#1E1B4B", stroke: "#6366F1" },
  data: { fill: "#451A03", stroke: "#F59E0B" },
  error: { fill: "#450A0A", stroke: "#EF4444" },
  output: { fill: "#042F2E", stroke: "#14B8A6" }
};

const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const JSON_CACHE = new Map();
let activeCleanup = null;

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapLabel(text, maxChars = 20) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

export function computeLayeredLayout(spec) {
  const nodes = spec.nodes || [];
  const edges = spec.edges || [];

  /* Group nodes by explicit layer or topological depth */
  const layerMap = new Map();
  nodes.forEach((n, idx) => {
    const l = typeof n.layer === "number" ? n.layer : idx;
    if (!layerMap.has(l)) layerMap.set(l, []);
    layerMap.get(l).push(n);
  });

  const sortedLayers = Array.from(layerMap.keys()).sort((a, b) => a - b);
  const colGap = 215;
  const rowGap = 112;
  const padX = 110;
  const padY = 82;

  const maxRows = Math.max(1, ...sortedLayers.map((l) => layerMap.get(l).length));
  const totalWidth = padX * 2 + Math.max(0, sortedLayers.length - 1) * colGap;
  const totalHeight = Math.max(260, padY * 2 + (maxRows - 1) * rowGap + 40);

  const posMap = new Map();
  sortedLayers.forEach((layerKey, colIdx) => {
    const colNodes = layerMap.get(layerKey);
    const colHeight = (colNodes.length - 1) * rowGap;
    const startY = totalHeight / 2 - colHeight / 2;
    colNodes.forEach((node, rowIdx) => {
      const w = node.type === "decision" ? 132 : 158;
      const h = node.type === "decision" ? 68 : 56;
      posMap.set(node.id, {
        ...node,
        x: padX + colIdx * colGap,
        y: startY + rowIdx * rowGap,
        w,
        h,
        colIdx
      });
    });
  });

  const laidOutEdges = edges
    .map((e, i) => {
      const a = posMap.get(e.from);
      const b = posMap.get(e.to);
      if (!a || !b) return null;

      let d = "";
      let labelX = (a.x + b.x) / 2;
      let labelY = (a.y + b.y) / 2 - 8;

      if (e.kind === "feedback" || b.colIdx < a.colIdx) {
        /* Clean arched return path underneath nodes so it never overlaps */
        const startX = a.x;
        const startY = a.y + a.h / 2;
        const endX = b.x;
        const endY = b.y + b.h / 2;
        const dropY = Math.max(startY, endY) + 48;
        d = `M ${startX} ${startY} L ${startX} ${dropY - 12} Q ${startX} ${dropY} ${startX - 12} ${dropY} L ${endX + 12} ${dropY} Q ${endX} ${dropY} ${endX} ${dropY - 12} L ${endX} ${endY}`;
        labelX = (startX + endX) / 2;
        labelY = dropY + 14;
      } else if (a.colIdx === b.colIdx) {
        /* Vertical connector within same column */
        const dir = b.y > a.y ? 1 : -1;
        const startY = a.y + dir * (a.h / 2);
        const endY = b.y - dir * (b.h / 2);
        d = `M ${a.x} ${startY} L ${b.x} ${endY}`;
        labelX = a.x + 56;
        labelY = (startY + endY) / 2;
      } else {
        /* Thick rounded orthogonal connector between columns */
        const startX = a.x + a.w / 2;
        const startY = a.y;
        const endX = b.x - b.w / 2;
        const endY = b.y;
        const midX = (startX + endX) / 2;
        if (Math.abs(startY - endY) < 4) {
          d = `M ${startX} ${startY} L ${endX} ${endY}`;
        } else {
          const r = Math.min(14, Math.abs(endY - startY) / 2, Math.abs(endX - startX) / 4);
          const signY = endY > startY ? 1 : -1;
          d = `M ${startX} ${startY} L ${midX - r} ${startY} Q ${midX} ${startY} ${midX} ${startY + signY * r} L ${midX} ${endY - signY * r} Q ${midX} ${endY} ${midX + r} ${endY} L ${endX} ${endY}`;
        }
        labelX = midX;
        labelY = Math.min(startY, endY) - 8;
      }

      return { ...e, idx: i, d, labelX, labelY };
    })
    .filter(Boolean);

  return {
    width: totalWidth,
    height: totalHeight + 34,
    nodes: Array.from(posMap.values()),
    edges: laidOutEdges
  };
}

function renderNodeShape(node) {
  const palette = NODE_COLORS[node.type] || NODE_COLORS.process;
  const hw = node.w / 2;
  const hh = node.h / 2;

  if (node.type === "start" || node.type === "end") {
    return `<rect class="arch-node-shape" x="${node.x - hw}" y="${node.y - hh}" width="${node.w}" height="${node.h}" rx="${hh}" fill="${palette.fill}" stroke="${palette.stroke}"/>`;
  }
  if (node.type === "decision") {
    const pts = `${node.x},${node.y - hh} ${node.x + hw},${node.y} ${node.x},${node.y + hh} ${node.x - hw},${node.y}`;
    return `<polygon class="arch-node-shape" points="${pts}" fill="${palette.fill}" stroke="${palette.stroke}"/>`;
  }
  if (node.type === "data" || node.type === "output") {
    return `<rect class="arch-node-shape" x="${node.x - hw}" y="${node.y - hh}" width="${node.w}" height="${node.h}" rx="22" fill="${palette.fill}" stroke="${palette.stroke}"/>`;
  }
  return `<rect class="arch-node-shape" x="${node.x - hw}" y="${node.y - hh}" width="${node.w}" height="${node.h}" rx="10" fill="${palette.fill}" stroke="${palette.stroke}"/>`;
}

function getUpstreamDownstream(nodeId, edges) {
  const visitedNodes = new Set([nodeId]);
  const visitedEdges = new Set();

  const walk = (start, dir) => {
    const queue = [start];
    const seen = new Set([start]);
    while (queue.length) {
      const curr = queue.shift();
      edges.forEach((e) => {
        const match = dir === "down" ? e.from === curr : e.to === curr;
        if (!match) return;
        visitedEdges.add(e.idx);
        const next = dir === "down" ? e.to : e.from;
        visitedNodes.add(next);
        if (!seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      });
    }
  };

  walk(nodeId, "up");
  walk(nodeId, "down");
  return { visitedNodes, visitedEdges };
}

export function destroyArchitectureDiagram() {
  if (typeof activeCleanup === "function") {
    activeCleanup();
    activeCleanup = null;
  }
}

export async function renderArchitectureDiagram(containerEl, jsonPath) {
  destroyArchitectureDiagram();
  if (!containerEl || !jsonPath) return;

  containerEl.innerHTML = `<div class="arch-widget"><div class="arch-toolbar"><span class="arch-speed-wrap">Loading interactive architecture...</span></div></div>`;

  let spec = JSON_CACHE.get(jsonPath);
  if (!spec) {
    try {
      const res = await fetch(jsonPath);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      spec = await res.json();
      JSON_CACHE.set(jsonPath, spec);
    } catch (_) {
      containerEl.innerHTML = "";
      return;
    }
  }

  const layout = computeLayeredLayout(spec);

  const edgesHtml = layout.edges
    .map((e) => {
      const cls = e.kind === "error" ? "is-error" : e.kind === "feedback" ? "is-feedback" : "";
      return `
        <g class="arch-edge-group" data-edge-idx="${e.idx}">
          <path class="arch-edge-base" d="${e.d}" marker-end="url(#archArrow)"/>
          <path id="arch-path-${e.idx}" class="arch-edge-flow ${cls}" d="${e.d}"/>
          <circle class="arch-packet ${cls}" r="3.6" data-packet-edge="${e.idx}" cx="-20" cy="-20"/>
          ${e.label ? `<text class="arch-edge-label" x="${e.labelX}" y="${e.labelY}">${esc(e.label)}</text>` : ""}
        </g>`;
    })
    .join("");

  const nodesHtml = layout.nodes
    .map((n, idx) => {
      const lines = wrapLabel(n.label, n.type === "decision" ? 14 : 21);
      const textY = lines.length === 2 ? n.y - 6 : n.y + 1;
      const linesSvg = lines
        .map((line, i) => `<tspan x="${n.x}" dy="${i === 0 ? 0 : 13}">${esc(line)}</tspan>`)
        .join("");
      return `
        <g class="arch-node" data-node-id="${esc(n.id)}" data-node-order="${idx}" tabindex="0" role="button" aria-label="${esc(n.label)} — ${esc(n.tech || n.type)}">
          ${renderNodeShape(n)}
          <text class="arch-node-label" x="${n.x}" y="${textY}">${linesSvg}</text>
          ${n.tech ? `<text class="arch-node-tech" x="${n.x}" y="${n.y + (lines.length === 2 ? 20 : 17)}">${esc(n.tech)}</text>` : ""}
        </g>`;
    })
    .join("");

  containerEl.innerHTML = `
    <div class="arch-widget" id="arch-widget-root">
      <div class="arch-toolbar">
        <div class="arch-btn-group">
          <button type="button" class="arch-btn is-active" data-arch-play aria-pressed="true">Pause</button>
          <button type="button" class="arch-btn" data-arch-step>Step</button>
          <button type="button" class="arch-btn" data-arch-restart>Restart</button>
          <button type="button" class="arch-btn" data-arch-fit>Fit</button>
        </div>
        <label class="arch-speed-wrap">
          <span>Speed <strong data-arch-speed-val>1.0x</strong></span>
          <input type="range" min="0.5" max="2" step="0.25" value="1" class="arch-speed-slider" data-arch-speed aria-label="Animation speed" />
        </label>
      </div>

      <div class="arch-viewport" data-arch-viewport>
        <svg class="arch-svg" viewBox="0 0 ${layout.width} ${layout.height}" data-arch-svg>
          <defs>
            <marker id="archArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#64748B"/>
            </marker>
          </defs>
          <g data-arch-camera>
            ${edgesHtml}
            ${nodesHtml}
          </g>
        </svg>

        <div class="arch-popover" data-arch-popover aria-live="polite">
          <span class="arch-pop-title" data-pop-title></span>
          <span class="arch-pop-meta" data-pop-meta></span>
          <span class="arch-pop-desc" data-pop-desc></span>
        </div>
      </div>

      <div class="arch-footer">
        <div class="arch-legend">
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#10B981"></span>Start/End</span>
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#3B82F6"></span>Process</span>
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#6366F1"></span>Decision</span>
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#F59E0B"></span>Data</span>
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#EF4444"></span>Error/Fault</span>
          <span class="arch-legend-item"><span class="arch-legend-dot" style="background:#14B8A6"></span>Output</span>
        </div>
        <span>Hover: inspect · Click: trace path · Scroll: zoom · Drag: pan</span>
      </div>
    </div>
  `;

  const widget = containerEl.querySelector("#arch-widget-root");
  const viewport = containerEl.querySelector("[data-arch-viewport]");
  const camera = containerEl.querySelector("[data-arch-camera]");
  const playBtn = containerEl.querySelector("[data-arch-play]");
  const stepBtn = containerEl.querySelector("[data-arch-step]");
  const restartBtn = containerEl.querySelector("[data-arch-restart]");
  const fitBtn = containerEl.querySelector("[data-arch-fit]");
  const speedSlider = containerEl.querySelector("[data-arch-speed]");
  const speedLabel = containerEl.querySelector("[data-arch-speed-val]");
  const popover = containerEl.querySelector("[data-arch-popover]");
  const popTitle = containerEl.querySelector("[data-pop-title]");
  const popMeta = containerEl.querySelector("[data-pop-meta]");
  const popDesc = containerEl.querySelector("[data-pop-desc]");

  const nodeEls = Array.from(containerEl.querySelectorAll(".arch-node"));
  const edgeEls = Array.from(containerEl.querySelectorAll(".arch-edge-group"));
  const packetEntries = layout.edges.map((e) => ({
    edge: e,
    pathEl: containerEl.querySelector(`#arch-path-${e.idx}`),
    dotEl: containerEl.querySelector(`[data-packet-edge="${e.idx}"]`),
    offset: (e.idx * 0.23) % 1
  }));

  /* Pan & Zoom Camera State */
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;

  const applyCamera = () => {
    camera.setAttribute("transform", `translate(${panX.toFixed(1)}, ${panY.toFixed(1)}) scale(${zoom.toFixed(3)})`);
  };

  const resetCamera = () => {
    zoom = 1;
    panX = 0;
    panY = 0;
    applyCamera();
  };

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      zoom = Math.min(2.4, Math.max(0.55, zoom * factor));
      applyCamera();
    },
    { passive: false }
  );

  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".arch-node")) return;
    dragging = true;
    dragStartX = e.clientX - panX;
    dragStartY = e.clientY - panY;
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    panX = e.clientX - dragStartX;
    panY = e.clientY - dragStartY;
    applyCamera();
  });

  viewport.addEventListener("pointerup", () => {
    dragging = false;
  });

  /* Path Highlight & Node Popover */
  let selectedNodeId = null;

  const clearHighlight = () => {
    selectedNodeId = null;
    nodeEls.forEach((el) => el.classList.remove("is-dimmed"));
    edgeEls.forEach((el) => el.classList.remove("is-dimmed"));
  };

  const highlightNodePath = (nodeId) => {
    if (selectedNodeId === nodeId) {
      clearHighlight();
      return;
    }
    selectedNodeId = nodeId;
    const { visitedNodes, visitedEdges } = getUpstreamDownstream(nodeId, layout.edges);
    nodeEls.forEach((el) => el.classList.toggle("is-dimmed", !visitedNodes.has(el.getAttribute("data-node-id"))));
    edgeEls.forEach((el) => el.classList.toggle("is-dimmed", !visitedEdges.has(Number(el.getAttribute("data-edge-idx")))));
  };

  const showPopover = (node) => {
    popTitle.textContent = node.label;
    popMeta.textContent = [node.tech, node.module].filter(Boolean).join(" · ");
    popDesc.textContent = node.description || "";
    popover.classList.add("is-visible");
  };

  const hidePopover = () => {
    popover.classList.remove("is-visible");
  };

  nodeEls.forEach((el) => {
    const id = el.getAttribute("data-node-id");
    const node = layout.nodes.find((n) => n.id === id);
    if (!node) return;
    el.addEventListener("mouseenter", () => showPopover(node));
    el.addEventListener("focus", () => showPopover(node));
    el.addEventListener("mouseleave", hidePopover);
    el.addEventListener("blur", hidePopover);
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      highlightNodePath(id);
      showPopover(node);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        highlightNodePath(id);
      }
    });
  });

  viewport.addEventListener("click", (e) => {
    if (!e.target.closest(".arch-node")) {
      clearHighlight();
      hidePopover();
    }
  });

  /* Playback & Sequential Pulse Loop */
  let playing = !REDUCED_MOTION;
  let speed = 1;
  let pulseIdx = 0;
  let elapsed = 0;
  let lastTs = performance.now();
  let rafId = null;

  const setPulseNode = (idx) => {
    pulseIdx = ((idx % layout.nodes.length) + layout.nodes.length) % layout.nodes.length;
    nodeEls.forEach((el, i) => el.classList.toggle("is-pulsing", i === pulseIdx));
  };

  const updatePlaybackUi = () => {
    widget.classList.toggle("is-paused", !playing);
    playBtn.textContent = playing ? "Pause" : "Play";
    playBtn.classList.toggle("is-active", playing);
    playBtn.setAttribute("aria-pressed", String(playing));
  };

  const stepFrame = (now) => {
    const dt = Math.min(0.1, (now - lastTs) / 1000);
    lastTs = now;

    if (playing) {
      elapsed += dt * speed;
      const nextIdx = Math.floor(elapsed / 1.15) % layout.nodes.length;
      if (nextIdx !== pulseIdx) setPulseNode(nextIdx);

      packetEntries.forEach((entry) => {
        if (!entry.pathEl || !entry.dotEl) return;
        try {
          const totalLen = entry.pathEl.getTotalLength();
          const t = (entry.offset + elapsed * 0.42) % 1;
          const pt = entry.pathEl.getPointAtLength(t * totalLen);
          entry.dotEl.setAttribute("cx", pt.x.toFixed(1));
          entry.dotEl.setAttribute("cy", pt.y.toFixed(1));
        } catch (_) {
          /* SVG hidden */
        }
      });
    }

    rafId = requestAnimationFrame(stepFrame);
  };

  playBtn.addEventListener("click", () => {
    playing = !playing;
    updatePlaybackUi();
  });

  stepBtn.addEventListener("click", () => {
    playing = false;
    updatePlaybackUi();
    setPulseNode(pulseIdx + 1);
    const activeNode = layout.nodes[pulseIdx];
    if (activeNode) showPopover(activeNode);
  });

  restartBtn.addEventListener("click", () => {
    elapsed = 0;
    setPulseNode(0);
    clearHighlight();
    resetCamera();
    if (!REDUCED_MOTION) {
      playing = true;
      updatePlaybackUi();
    }
  });

  fitBtn.addEventListener("click", resetCamera);

  speedSlider.addEventListener("input", () => {
    speed = Number(speedSlider.value) || 1;
    speedLabel.textContent = `${speed.toFixed(2).replace(/\.00$/, ".0")}x`;
    containerEl.querySelectorAll(".arch-edge-flow").forEach((p) => {
      p.style.animationDuration = `${(1.6 / speed).toFixed(2)}s`;
    });
  });

  setPulseNode(0);
  updatePlaybackUi();
  rafId = requestAnimationFrame(stepFrame);

  activeCleanup = () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
