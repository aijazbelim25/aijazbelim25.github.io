(() => {
  const PROFILES = {
    arm: {
      name: "6-DOF Manipulator",
      ratedTorqueNm: 48.0,
      velLimitRadS: 3.2,
      drCoveragePct: 88,
      recoveryMs: 95,
      nominalSeries: buildSeries(60, 0.56, 0.48, 3.1, 0.018)
    },
    quadruped: {
      name: "Quadruped Locomotion",
      ratedTorqueNm: 35.0,
      velLimitRadS: 14.0,
      drCoveragePct: 82,
      recoveryMs: 110,
      nominalSeries: buildSeries(60, 0.64, 0.58, 4.4, 0.022)
    },
    amr: {
      name: "Differential AMR",
      ratedTorqueNm: 22.0,
      velLimitRadS: 18.5,
      drCoveragePct: 91,
      recoveryMs: 75,
      nominalSeries: buildSeries(60, 0.44, 0.52, 5.2, 0.014)
    }
  };

  function buildSeries(len, baseTorque, baseVel, baseLat, baseErr) {
    const rows = [];
    for (let i = 0; i < len; i++) {
      const phase = i * 0.22;
      rows.push({
        t: Number((i * 0.05).toFixed(2)),
        torquePct: Math.min(99, Math.max(12, Math.round((baseTorque + Math.sin(phase) * 0.14 + Math.cos(phase * 1.7) * 0.06) * 100))),
        velPct: Math.min(99, Math.max(10, Math.round((baseVel + Math.cos(phase * 0.9) * 0.16) * 100))),
        latencyMs: Number((baseLat + Math.abs(Math.sin(phase * 1.4)) * 1.9).toFixed(1)),
        trackingErr: Number((baseErr + Math.abs(Math.cos(phase * 1.1)) * 0.008).toFixed(3))
      });
    }
    return rows;
  }

  const state = {
    profileKey: "arm",
    customSeries: null,
    faultInjected: false,
    torqueCapPct: 85,
    latencyCapMs: 8,
    drMinPct: 75,
    codeTab: "yaml",
    billing: "monthly",
    heroPaused: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    heroTick: 0
  };

  const el = {
    navToggle: document.getElementById("navToggle"),
    primaryNav: document.getElementById("primaryNav"),
    heroCanvas: document.getElementById("heroCanvas"),
    heroMotionBtn: document.getElementById("heroMotionBtn"),
    heroStatusDot: document.getElementById("heroStatusDot"),
    heroProfileLabel: document.getElementById("heroProfileLabel"),
    heroTorqueReadout: document.getElementById("heroTorqueReadout"),
    heroJitterReadout: document.getElementById("heroJitterReadout"),
    heroGateReadout: document.getElementById("heroGateReadout"),
    torqueCapSlider: document.getElementById("torqueCapSlider"),
    latencyCapSlider: document.getElementById("latencyCapSlider"),
    drMinSlider: document.getElementById("drMinSlider"),
    torqueCapVal: document.getElementById("torqueCapVal"),
    latencyCapVal: document.getElementById("latencyCapVal"),
    drMinVal: document.getElementById("drMinVal"),
    specTorque: document.getElementById("specTorque"),
    specVel: document.getElementById("specVel"),
    specDr: document.getElementById("specDr"),
    injectFaultBtn: document.getElementById("injectFaultBtn"),
    resetNominalBtn: document.getElementById("resetNominalBtn"),
    downloadSampleBtn: document.getElementById("downloadSampleBtn"),
    rolloutFileInput: document.getElementById("rolloutFileInput"),
    uploadFeedback: document.getElementById("uploadFeedback"),
    verdictBar: document.getElementById("verdictBar"),
    verdictIconPath: document.getElementById("verdictIconPath"),
    verdictTitle: document.getElementById("verdictTitle"),
    verdictSummary: document.getElementById("verdictSummary"),
    verdictScore: document.getElementById("verdictScore"),
    telemetryCanvas: document.getElementById("telemetryCanvas"),
    gateResultsBody: document.getElementById("gateResultsBody"),
    codeOutput: document.getElementById("codeOutput"),
    copyCodeBtn: document.getElementById("copyCodeBtn"),
    copyStatus: document.getElementById("copyStatus"),
    contactForm: document.getElementById("contactForm"),
    contactEmail: document.getElementById("contactEmail"),
    contactPlatform: document.getElementById("contactPlatform"),
    contactPlan: document.getElementById("contactPlan"),
    formFeedback: document.getElementById("formFeedback"),
    togglePrivacyBtn: document.getElementById("togglePrivacyBtn"),
    toggleTermsBtn: document.getElementById("toggleTermsBtn"),
    privacyPanel: document.getElementById("privacyPanel"),
    termsPanel: document.getElementById("termsPanel")
  };

  function getActiveSeries() {
    const profile = PROFILES[state.profileKey];
    const base = state.customSeries ? state.customSeries : profile.nominalSeries;
    if (!state.faultInjected) return base;
    return base.map((pt, idx) => {
      if (idx >= 24 && idx <= 34) {
        return {
          ...pt,
          torquePct: Math.min(100, pt.torquePct + 31),
          velPct: Math.min(100, pt.velPct + 24),
          latencyMs: Number((pt.latencyMs + 9.4).toFixed(1)),
          trackingErr: Number((pt.trackingErr + 0.068).toFixed(3))
        };
      }
      return pt;
    });
  }

  function evaluateGates() {
    const profile = PROFILES[state.profileKey];
    const series = getActiveSeries();
    const peakTorquePct = Math.max(...series.map(d => d.torquePct));
    const peakVelPct = Math.max(...series.map(d => d.velPct));
    const sortedLat = [...series.map(d => d.latencyMs)].sort((a, b) => a - b);
    const p99Latency = sortedLat[Math.min(sortedLat.length - 1, Math.floor(sortedLat.length * 0.98))];
    const peakErr = Math.max(...series.map(d => d.trackingErr));
    const effectiveDr = state.faultInjected ? Math.max(42, profile.drCoveragePct - 24) : profile.drCoveragePct;
    const peakTorqueNm = Number(((peakTorquePct / 100) * profile.ratedTorqueNm).toFixed(1));

    const gates = [
      {
        id: "G1",
        name: "Kinematics & Joint Envelope",
        measured: `${peakVelPct}% vel limit`,
        threshold: "<= 90% vel limit",
        pass: peakVelPct <= 90
      },
      {
        id: "G2",
        name: "Actuator Torque & Thermal Margin",
        measured: `${peakTorquePct}% (${peakTorqueNm} Nm)`,
        threshold: `<= ${state.torqueCapPct}%`,
        pass: peakTorquePct <= state.torqueCapPct
      },
      {
        id: "G3",
        name: "Control Loop Latency (P99)",
        measured: `${p99Latency.toFixed(1)} ms`,
        threshold: `<= ${state.latencyCapMs} ms`,
        pass: p99Latency <= state.latencyCapMs
      },
      {
        id: "G4",
        name: "Domain Randomization Coverage",
        measured: `${effectiveDr}%`,
        threshold: `>= ${state.drMinPct}%`,
        pass: effectiveDr >= state.drMinPct
      },
      {
        id: "G5",
        name: "Bounded Tracking & E-Stop Recovery",
        measured: `${peakErr.toFixed(3)} rad err`,
        threshold: "<= 0.050 rad",
        pass: peakErr <= 0.05
      }
    ];

    const passCount = gates.filter(g => g.pass).length;
    return { gates, passCount, peakTorqueNm, p99Latency, effectiveDr, series };
  }

  function renderWorkbench() {
    const profile = PROFILES[state.profileKey];
    const { gates, passCount, peakTorqueNm, p99Latency, effectiveDr, series } = evaluateGates();

    el.torqueCapVal.textContent = `${state.torqueCapPct}%`;
    el.latencyCapVal.textContent = `${state.latencyCapMs} ms`;
    el.drMinVal.textContent = `${state.drMinPct}%`;

    el.specTorque.textContent = `${profile.ratedTorqueNm.toFixed(1)} Nm`;
    el.specVel.textContent = `${profile.velLimitRadS.toFixed(1)} rad/s`;
    el.specDr.textContent = `${effectiveDr}%`;

    const allPass = passCount === 5;
    el.verdictBar.classList.toggle("is-fail", !allPass);
    if (el.verdictIconPath) {
      el.verdictIconPath.setAttribute("d", allPass ? "M6.5 10.2l2.3 2.3 4.7-4.8" : "M7.2 7.2l5.6 5.6M12.8 7.2l-5.6 5.6");
    }
    el.verdictScore.textContent = `${passCount} / 5 PASS`;
    el.verdictTitle.textContent = allPass ? "CLEARED FOR HARDWARE-IN-THE-LOOP" : "BLOCKED — FIX FAILING SAFETY GATES";
    el.verdictSummary.textContent = allPass
      ? "All 5 validation gates passed within configured actuator and timing bounds."
      : `${5 - passCount} gate violation(s) detected. Inspect highlighted thresholds before hardware deployment.`;

    el.heroProfileLabel.textContent = `${profile.name} · Live Envelope`;
    el.heroTorqueReadout.textContent = `${peakTorqueNm} Nm`;
    el.heroJitterReadout.textContent = `${p99Latency.toFixed(1)} ms`;
    el.heroGateReadout.textContent = `${passCount} / 5 PASS`;
    el.heroGateReadout.className = `mono meta-val ${allPass ? "text-pass" : "text-fail"}`;
    el.heroStatusDot.classList.toggle("is-fail", !allPass);

    el.gateResultsBody.innerHTML = "";
    gates.forEach(g => {
      const tr = document.createElement("tr");
      const badgeClass = g.pass ? "badge-pass" : "badge-fail";
      const badgeText = g.pass ? "PASS" : "FAIL";
      tr.innerHTML = `
        <td class="mono">${g.id}</td>
        <td>${g.name}</td>
        <td class="mono">${g.measured}</td>
        <td class="mono">${g.threshold}</td>
        <td><span class="badge ${badgeClass}">${badgeText}</span></td>
      `;
      el.gateResultsBody.appendChild(tr);
    });

    drawTelemetryChart(series);
    renderCodeSnippet();
  }

  function drawTelemetryChart(series) {
    const canvas = el.telemetryCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const pad = { top: 18, right: 20, bottom: 28, left: 42 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#080E1A";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 1;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = "#94A3B8";

    [0, 25, 50, 75, 100].forEach(pct => {
      const y = pad.top + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillText(`${pct}%`, 6, y + 4);
    });

    // Torque ceiling line
    const limitY = pad.top + plotH - (state.torqueCapPct / 100) * plotH;
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "#EF4444";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.left, limitY);
    ctx.lineTo(w - pad.right, limitY);
    ctx.stroke();
    ctx.restore();

    function plotLine(values, maxVal, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      values.forEach((v, idx) => {
        const x = pad.left + (idx / Math.max(1, values.length - 1)) * plotW;
        const norm = Math.min(1, Math.max(0, v / maxVal));
        const y = pad.top + plotH - norm * plotH;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    plotLine(series.map(d => d.torquePct), 100, "#22C55E");
    plotLine(series.map(d => d.velPct), 100, "#38BDF8");
    plotLine(series.map(d => d.latencyMs), 25, "#F59E0B");

    ctx.fillStyle = "#94A3B8";
    ctx.fillText("0.0s", pad.left, h - 8);
    ctx.fillText(`${series[series.length - 1].t.toFixed(1)}s`, w - pad.right - 32, h - 8);
  }

  function drawHeroSim() {
    const canvas = el.heroCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const t = state.heroTick * 0.035;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#080E1A";
    ctx.fillRect(0, 0, w, h);

    // Subtle coordinate grid
    ctx.strokeStyle = "rgba(38, 51, 77, 0.55)";
    ctx.lineWidth = 1;
    for (let x = 36; x < w; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 36; y < h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const accent = state.faultInjected ? "#EF4444" : "#22C55E";
    const cx = w * 0.36;
    const cy = h * 0.72;

    if (state.profileKey === "arm") {
      const a1 = -Math.PI / 2 + Math.sin(t) * 0.45;
      const a2 = a1 + 0.85 + Math.cos(t * 1.4) * 0.4;
      const a3 = a2 - 0.5 + Math.sin(t * 1.9) * 0.3;
      const j1 = { x: cx + Math.cos(a1) * 84, y: cy + Math.sin(a1) * 84 };
      const j2 = { x: j1.x + Math.cos(a2) * 70, y: j1.y + Math.sin(a2) * 70 };
      const ee = { x: j2.x + Math.cos(a3) * 40, y: j2.y + Math.sin(a3) * 40 };

      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 172, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();

      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(j1.x, j1.y);
      ctx.lineTo(j2.x, j2.y);
      ctx.lineTo(ee.x, ee.y);
      ctx.stroke();

      [ { x: cx, y: cy }, j1, j2 ].forEach(pt => {
        ctx.fillStyle = "#0F172A";
        ctx.strokeStyle = "#38BDF8";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(ee.x, ee.y, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (state.profileKey === "quadruped") {
      const bodyY = h * 0.48 + Math.sin(t * 2) * 7;
      const bx1 = w * 0.24;
      const bx2 = w * 0.48;
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(bx1, bodyY);
      ctx.lineTo(bx2, bodyY);
      ctx.stroke();

      [0, 1].forEach(leg => {
        const hipX = leg === 0 ? bx1 + 12 : bx2 - 12;
        const phase = t * 2 + leg * Math.PI;
        const kneeX = hipX + Math.sin(phase) * 26;
        const kneeY = bodyY + 52;
        const footX = kneeX - Math.cos(phase) * 18;
        const footY = Math.min(h * 0.82, kneeY + 46 - Math.max(0, Math.sin(phase)) * 16);
        ctx.strokeStyle = "#94A3B8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(hipX, bodyY);
        ctx.lineTo(kneeX, kneeY);
        ctx.lineTo(footX, footY);
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(footX, footY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      const posX = w * 0.22 + ((Math.sin(t * 0.8) + 1) * 0.5) * (w * 0.34);
      const posY = h * 0.54 + Math.cos(t * 1.6) * 22;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.16, h * 0.54);
      ctx.bezierCurveTo(w * 0.32, h * 0.32, w * 0.46, h * 0.76, w * 0.62, h * 0.54);
      ctx.stroke();

      ctx.fillStyle = "#1E293B";
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(posX - 24, posY - 16, 48, 32, 6);
      ctx.fill();
      ctx.stroke();
    }

    // Live utilization bar overlay on right
    const panelX = w * 0.68;
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.strokeStyle = "#26334D";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(panelX, 24, w * 0.28, h - 48, 8);
    ctx.fill();
    ctx.stroke();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = "#94A3B8";
    ctx.fillText("GATE MONITORS", panelX + 12, 46);

    const bars = [
      { label: "G1 VEL", pct: Math.min(98, 48 + Math.round(Math.abs(Math.sin(t)) * 28)), col: "#38BDF8" },
      { label: "G2 TRQ", pct: state.faultInjected ? 96 : Math.min(95, 42 + Math.round(Math.abs(Math.cos(t * 1.2)) * 30)), col: accent },
      { label: "G3 LAT", pct: state.faultInjected ? 88 : 34, col: "#F59E0B" },
      { label: "G4 DR", pct: PROFILES[state.profileKey].drCoveragePct, col: "#22C55E" },
      { label: "G5 REC", pct: state.faultInjected ? 28 : 94, col: accent }
    ];

    bars.forEach((b, idx) => {
      const by = 72 + idx * 44;
      ctx.fillStyle = "#F8FAFC";
      ctx.fillText(`${b.label} ${b.pct}%`, panelX + 12, by);
      ctx.fillStyle = "#1E293B";
      ctx.fillRect(panelX + 12, by + 8, w * 0.28 - 24, 6);
      ctx.fillStyle = b.col;
      ctx.fillRect(panelX + 12, by + 8, ((w * 0.28 - 24) * b.pct) / 100, 6);
    });
  }

  function animateHero() {
    if (!state.heroPaused) {
      state.heroTick += 1;
      drawHeroSim();
    }
    window.requestAnimationFrame(animateHero);
  }

  function renderCodeSnippet() {
    const profileName = state.profileKey;
    const snippets = {
      yaml: `version: 1
profile: ${profileName}
gates:
  g1_max_velocity_pct: 90
  g2_max_torque_pct: ${state.torqueCapPct}
  g3_p99_latency_ms: ${state.latencyCapMs}
  g4_min_dr_coverage_pct: ${state.drMinPct}
  g5_max_recovery_error_rad: 0.050`,
      cli: `pip install simgate-cli
simgate check ./rollouts/latest.json \\
  --config ./simgate.yaml \\
  --strict`,
      gha: `name: Sim-to-Real Policy Gate
on: [pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install simgate-cli
      - run: simgate check rollouts/ --config simgate.yaml`
    };
    el.codeOutput.textContent = snippets[state.codeTab];
  }

  function parseRolloutText(text, fileName) {
    const trimmed = text.trim();
    if (!trimmed) throw new Error("The selected file is empty.");
    let rows;

    if (fileName.toLowerCase().endsWith(".json") || trimmed.startsWith("[") || trimmed.startsWith("{")) {
      const parsed = JSON.parse(trimmed);
      rows = Array.isArray(parsed) ? parsed : parsed.samples;
      if (!Array.isArray(rows) || rows.length < 3) {
        throw new Error("JSON must contain an array (or { samples: [...] }) with at least 3 points.");
      }
    } else {
      const lines = trimmed.split(/\r?\n/).filter(Boolean);
      if (lines.length < 4) throw new Error("CSV must include a header row and at least 3 data rows.");
      const headers = lines[0].split(",").map(h => h.trim().toLowerCase());
      rows = lines.slice(1).map(line => {
        const cols = line.split(",").map(c => Number(c.trim()));
        const obj = {};
        headers.forEach((h, i) => { obj[h] = cols[i]; });
        return obj;
      });
    }

    return rows.map((r, i) => {
      const torquePct = Number(r.torquePct ?? r.torque_pct ?? r.torque ?? NaN);
      const velPct = Number(r.velPct ?? r.vel_pct ?? r.vel ?? NaN);
      const latencyMs = Number(r.latencyMs ?? r.latency_ms ?? r.latency ?? NaN);
      const trackingErr = Number(r.trackingErr ?? r.tracking_err ?? r.err ?? 0.02);
      if ([torquePct, velPct, latencyMs].some(v => Number.isNaN(v))) {
        throw new Error(`Row ${i + 1} is missing numeric torquePct, velPct, or latencyMs fields.`);
      }
      return {
        t: Number(r.t ?? (i * 0.05).toFixed(2)),
        torquePct,
        velPct,
        latencyMs,
        trackingErr
      };
    });
  }

  function showUploadMessage(msg, isError) {
    el.uploadFeedback.hidden = false;
    el.uploadFeedback.textContent = msg;
    el.uploadFeedback.className = `feedback-banner ${isError ? "is-error" : "is-ok"}`;
  }

  // Event wiring
  el.navToggle.addEventListener("click", () => {
    const open = el.primaryNav.classList.toggle("is-open");
    el.navToggle.setAttribute("aria-expanded", String(open));
  });

  el.primaryNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      el.primaryNav.classList.remove("is-open");
      el.navToggle.setAttribute("aria-expanded", "false");
    });
  });

  el.heroMotionBtn.addEventListener("click", () => {
    state.heroPaused = !state.heroPaused;
    el.heroMotionBtn.setAttribute("aria-pressed", String(state.heroPaused));
    el.heroMotionBtn.textContent = state.heroPaused ? "Resume Sim" : "Pause Sim";
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.profileKey = btn.dataset.profile;
      state.customSeries = null;
      state.faultInjected = false;
      el.uploadFeedback.hidden = true;
      renderWorkbench();
      drawHeroSim();
    });
  });

  [el.torqueCapSlider, el.latencyCapSlider, el.drMinSlider].forEach(slider => {
    slider.addEventListener("input", () => {
      state.torqueCapPct = Number(el.torqueCapSlider.value);
      state.latencyCapMs = Number(el.latencyCapSlider.value);
      state.drMinPct = Number(el.drMinSlider.value);
      renderWorkbench();
    });
  });

  el.injectFaultBtn.addEventListener("click", () => {
    state.faultInjected = true;
    renderWorkbench();
    drawHeroSim();
  });

  el.resetNominalBtn.addEventListener("click", () => {
    state.faultInjected = false;
    state.customSeries = null;
    state.torqueCapPct = 85;
    state.latencyCapMs = 8;
    state.drMinPct = 75;
    el.torqueCapSlider.value = "85";
    el.latencyCapSlider.value = "8";
    el.drMinSlider.value = "75";
    el.uploadFeedback.hidden = true;
    renderWorkbench();
    drawHeroSim();
  });

  el.downloadSampleBtn.addEventListener("click", () => {
    const sample = PROFILES[state.profileKey].nominalSeries;
    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `simgate-${state.profileKey}-sample.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  el.rolloutFileInput.addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.customSeries = parseRolloutText(String(reader.result || ""), file.name);
        state.faultInjected = false;
        showUploadMessage(`Loaded ${state.customSeries.length} rollout samples from ${file.name}.`, false);
        renderWorkbench();
      } catch (err) {
        showUploadMessage(err.message || "Could not parse rollout file.", true);
      }
    };
    reader.readAsText(file);
  });

  document.querySelectorAll(".code-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".code-tab").forEach(t => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      state.codeTab = tab.dataset.code;
      renderCodeSnippet();
    });
  });

  el.copyCodeBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(el.codeOutput.textContent);
      el.copyCodeBtn.textContent = "Copied";
      el.copyStatus.textContent = "Snippet copied to clipboard.";
      setTimeout(() => { el.copyCodeBtn.textContent = "Copy"; }, 1600);
    } catch {
      el.copyStatus.textContent = "Clipboard access unavailable; select and copy manually.";
    }
  });

  document.querySelectorAll(".bill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".bill-btn").forEach(b => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      state.billing = btn.dataset.billing;
      document.querySelectorAll(".price-num").forEach(node => {
        node.textContent = node.dataset[state.billing];
      });
    });
  });

  document.querySelectorAll("[data-plan]").forEach(link => {
    link.addEventListener("click", () => {
      el.contactPlan.value = link.dataset.plan;
    });
  });

  function setupDisclosure(btn, panel) {
    btn.addEventListener("click", () => {
      const nextHidden = !panel.hidden;
      panel.hidden = nextHidden;
      btn.setAttribute("aria-expanded", String(!nextHidden));
    });
  }
  setupDisclosure(el.togglePrivacyBtn, el.privacyPanel);
  setupDisclosure(el.toggleTermsBtn, el.termsPanel);

  el.contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const email = el.contactEmail.value.trim();
    const platform = el.contactPlatform.value.trim();
    const plan = el.contactPlan.value;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      el.formFeedback.textContent = "Enter a valid email address so we can reply.";
      el.formFeedback.className = "form-feedback is-error";
      el.contactEmail.focus();
      return;
    }
    if (!platform) {
      el.formFeedback.textContent = "Specify your robot stack or simulator.";
      el.formFeedback.className = "form-feedback is-error";
      el.contactPlatform.focus();
      return;
    }

    const subject = encodeURIComponent(`SimGate ${plan} Inquiry — ${platform}`);
    const body = encodeURIComponent(`Contact: ${email}\nPlan: ${plan}\nRobot Stack: ${platform}\n`);
    el.formFeedback.innerHTML = `Ready to send to <a class="inline-link mono" href="mailto:aijaz@aijaz.me?subject=${subject}&body=${body}">aijaz@aijaz.me</a>.`;
    el.formFeedback.className = "form-feedback is-ok";
    window.location.href = `mailto:aijaz@aijaz.me?subject=${subject}&body=${body}`;
  });

  if (state.heroPaused) {
    el.heroMotionBtn.setAttribute("aria-pressed", "true");
    el.heroMotionBtn.textContent = "Resume Sim";
  }

  renderWorkbench();
  drawHeroSim();
  window.requestAnimationFrame(animateHero);
})();
