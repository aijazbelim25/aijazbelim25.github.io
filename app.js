/**
 * SimGate — Interactive Policy Gate Workbench Logic
 * Evaluates G1–G5 deterministic checks against window.SIMGATE_PROFILES
 * or client-side uploaded JSON/CSV rollout telemetry.
 */
(() => {
  "use strict";

  const PROFILES = window.SIMGATE_PROFILES;
  if (!PROFILES || typeof PROFILES !== "object") {
    return;
  }

  const VALID_PROFILES = Object.keys(PROFILES);
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const DEFAULT_BOUNDS = {
    torqueCapPct: 85,
    latencyCapMs: 8,
    drMinPct: 75,
    velLimitPct: 90,
    trackingErrRad: 0.05
  };

  function getInitialProfile() {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("profile");
    if (requested && PROFILES[requested]) {
      return requested;
    }
    return PROFILES.arm ? "arm" : VALID_PROFILES[0];
  }

  const state = {
    profileKey: getInitialProfile(),
    customSeries: null,
    customFileName: "",
    faultInjected: false,
    torqueCapPct: DEFAULT_BOUNDS.torqueCapPct,
    latencyCapMs: DEFAULT_BOUNDS.latencyCapMs,
    drMinPct: DEFAULT_BOUNDS.drMinPct,
    codeTab: "yaml"
  };

  const el = {
    profileTabs: Array.from(document.querySelectorAll(".tab-btn[data-profile]")),
    profileTitle: document.getElementById("profileTitle"),
    actuatorModelLabel: document.getElementById("actuatorModelLabel"),
    scenarioDescription: document.getElementById("scenarioDescription"),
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
    faultDetails: document.getElementById("faultDetails"),
    faultLabel: document.getElementById("faultLabel"),
    faultDescription: document.getElementById("faultDescription"),
    downloadSampleBtn: document.getElementById("downloadSampleBtn"),
    rolloutFileInput: document.getElementById("rolloutFileInput"),
    uploadFeedback: document.getElementById("uploadFeedback"),
    verdictBar: document.getElementById("verdictBar"),
    verdictIconPath: document.getElementById("verdictIconPath"),
    verdictTitle: document.getElementById("verdictTitle"),
    verdictSummary: document.getElementById("verdictSummary"),
    verdictScore: document.getElementById("verdictScore"),
    chartActuatorMeta: document.getElementById("chartActuatorMeta"),
    telemetryCanvas: document.getElementById("telemetryCanvas"),
    gateResultsBody: document.getElementById("gateResultsBody"),
    codeTabs: Array.from(document.querySelectorAll(".code-tab[data-code]")),
    codeOutput: document.getElementById("codeOutput"),
    copyCodeBtn: document.getElementById("copyCodeBtn"),
    copyStatus: document.getElementById("copyStatus")
  };

  function getActiveSeries() {
    const profile = PROFILES[state.profileKey];
    const base = state.customSeries ? state.customSeries : profile.nominalSeries;
    if (!state.faultInjected || !profile.faultInjection) {
      return base;
    }

    const fault = profile.faultInjection;
    const deltas = Array.isArray(fault.deltas) ? fault.deltas : [];
    const maxStart = Math.max(0, base.length - deltas.length);
    const startIdx = Math.min(fault.startIdx ?? 0, maxStart);

    return base.map((pt, idx) => {
      const deltaIdx = idx - startIdx;
      if (deltaIdx >= 0 && deltaIdx < deltas.length) {
        const d = deltas[deltaIdx];
        return {
          t: pt.t,
          torquePct: Math.min(100, Number((pt.torquePct + (d.torquePct || 0)).toFixed(1))),
          velPct: Math.min(100, Number((pt.velPct + (d.velPct || 0)).toFixed(1))),
          latencyMs: Number((pt.latencyMs + (d.latencyMs || 0)).toFixed(1)),
          trackingErr: Number((pt.trackingErr + (d.trackingErr || 0)).toFixed(3))
        };
      }
      return pt;
    });
  }

  function computeP99Latency(series) {
    const sorted = series.map(d => d.latencyMs).sort((a, b) => a - b);
    const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(sorted.length * 0.99) - 1));
    return sorted[idx];
  }

  function evaluateGates() {
    const profile = PROFILES[state.profileKey];
    const series = getActiveSeries();
    const peakTorquePct = Math.max(...series.map(d => d.torquePct));
    const peakVelPct = Math.max(...series.map(d => d.velPct));
    const p99Latency = computeP99Latency(series);
    const peakErr = Math.max(...series.map(d => d.trackingErr));
    const drPenalty = state.faultInjected && profile.faultInjection ? profile.faultInjection.drPenaltyPct : 0;
    const effectiveDr = Math.max(0, profile.drCoveragePct - drPenalty);
    const peakTorqueNm = Number(((peakTorquePct / 100) * profile.ratedTorqueNm).toFixed(1));

    const gates = [
      {
        id: "G1",
        name: "Kinematics & Joint Envelope",
        measured: `${Math.round(peakVelPct)}% vel limit`,
        threshold: `<= ${DEFAULT_BOUNDS.velLimitPct}% vel limit`,
        pass: peakVelPct <= DEFAULT_BOUNDS.velLimitPct
      },
      {
        id: "G2",
        name: "Actuator Torque & Thermal Margin",
        measured: `${Math.round(peakTorquePct)}% (${peakTorqueNm.toFixed(1)} Nm)`,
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
        threshold: `<= ${DEFAULT_BOUNDS.trackingErrRad.toFixed(3)} rad`,
        pass: peakErr <= DEFAULT_BOUNDS.trackingErrRad
      }
    ];

    const passCount = gates.filter(g => g.pass).length;
    return {
      gates,
      passCount,
      peakTorquePct,
      peakTorqueNm,
      p99Latency,
      effectiveDr,
      series
    };
  }

  function renderProfileTabs() {
    el.profileTabs.forEach(btn => {
      const active = btn.dataset.profile === state.profileKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderWorkbench() {
    const profile = PROFILES[state.profileKey];
    const { gates, passCount, peakTorquePct, effectiveDr, series } = evaluateGates();

    renderProfileTabs();

    if (el.profileTitle) el.profileTitle.textContent = profile.name;
    if (el.actuatorModelLabel) el.actuatorModelLabel.textContent = profile.actuatorModelLabel;
    if (el.scenarioDescription) {
      el.scenarioDescription.textContent = state.customSeries
        ? `Evaluating uploaded local rollout (${state.customFileName}, ${series.length} samples) against ${profile.name} actuator limits.`
        : profile.scenarioDescription;
    }

    if (el.torqueCapVal) el.torqueCapVal.textContent = `${state.torqueCapPct}%`;
    if (el.latencyCapVal) el.latencyCapVal.textContent = `${state.latencyCapMs} ms`;
    if (el.drMinVal) el.drMinVal.textContent = `${state.drMinPct}%`;

    if (el.specTorque) el.specTorque.textContent = `${profile.ratedTorqueNm.toFixed(1)} Nm`;
    if (el.specVel) el.specVel.textContent = `${profile.velLimitRadS.toFixed(1)} rad/s`;
    if (el.specDr) el.specDr.textContent = `${effectiveDr}%`;

    if (el.faultDetails && profile.faultInjection) {
      el.faultDetails.hidden = !state.faultInjected;
      if (state.faultInjected) {
        if (el.faultLabel) el.faultLabel.textContent = profile.faultInjection.label;
        if (el.faultDescription) el.faultDescription.textContent = profile.faultInjection.description;
      }
    }

    const allPass = passCount === 5;
    if (el.verdictBar) {
      el.verdictBar.classList.toggle("is-fail", !allPass);
    }
    if (el.verdictIconPath) {
      el.verdictIconPath.setAttribute(
        "d",
        allPass ? "M6.5 10.2l2.3 2.3 4.7-4.8" : "M7.2 7.2l5.6 5.6M12.8 7.2l-5.6 5.6"
      );
    }
    if (el.verdictScore) el.verdictScore.textContent = `${passCount} / 5 PASS`;
    if (el.verdictTitle) {
      el.verdictTitle.textContent = allPass
        ? "CLEARED FOR HARDWARE-IN-THE-LOOP"
        : "BLOCKED — FIX FAILING SAFETY GATES";
    }
    if (el.verdictSummary) {
      el.verdictSummary.textContent = allPass
        ? `All 5 validation gates passed within ${profile.name} actuator and timing bounds.`
        : `${5 - passCount} gate violation(s) detected. Inspect highlighted thresholds before physical deployment.`;
    }

    if (el.chartActuatorMeta) {
      el.chartActuatorMeta.textContent = `${profile.actuatorModelLabel} · ${profile.controlFreqHz} Hz · ${series.length} samples`;
    }

    if (el.gateResultsBody) {
      el.gateResultsBody.innerHTML = "";
      gates.forEach(g => {
        const tr = document.createElement("tr");
        const tdId = document.createElement("td");
        tdId.className = "mono";
        tdId.textContent = g.id;

        const tdName = document.createElement("td");
        tdName.textContent = g.name;

        const tdMeasured = document.createElement("td");
        tdMeasured.className = "mono";
        tdMeasured.textContent = g.measured;

        const tdThresh = document.createElement("td");
        tdThresh.className = "mono";
        tdThresh.textContent = g.threshold;

        const tdStatus = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = `badge ${g.pass ? "badge-pass" : "badge-fail"}`;
        badge.textContent = g.pass ? "PASS" : "FAIL";
        tdStatus.appendChild(badge);

        tr.append(tdId, tdName, tdMeasured, tdThresh, tdStatus);
        el.gateResultsBody.appendChild(tr);
      });
    }

    drawTelemetryChart(series, peakTorquePct);
    renderCodeSnippet();
  }

  function drawTelemetryChart(series, peakTorquePct) {
    const canvas = el.telemetryCanvas;
    if (!canvas || !series.length) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = 840;
    const logicalH = 310;
    if (canvas.width !== logicalW * dpr || canvas.height !== logicalH * dpr) {
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const w = logicalW;
    const h = logicalH;
    const pad = { top: 20, right: 48, bottom: 30, left: 46 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#08090B";
    ctx.fillRect(0, 0, w, h);

    // Subtle fault window highlight if fault injection is active
    const profile = PROFILES[state.profileKey];
    if (state.faultInjected && profile.faultInjection && series.length > 1) {
      const deltas = profile.faultInjection.deltas || [];
      const maxStart = Math.max(0, series.length - deltas.length);
      const startIdx = Math.min(profile.faultInjection.startIdx ?? 0, maxStart);
      const endIdx = Math.min(series.length - 1, startIdx + Math.max(1, deltas.length - 1));
      const x1 = pad.left + (startIdx / (series.length - 1)) * plotW;
      const x2 = pad.left + (endIdx / (series.length - 1)) * plotW;
      ctx.fillStyle = "rgba(239, 68, 68, 0.09)";
      ctx.fillRect(x1, pad.top, Math.max(4, x2 - x1), plotH);
    }

    // Horizontal grid lines & Y axes (left: %, right: ms)
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.font = '11px "JetBrains Mono", monospace';

    [0, 25, 50, 75, 100].forEach(pct => {
      const y = pad.top + plotH - (pct / 100) * plotH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = "#9E9EA9";
      ctx.textAlign = "right";
      ctx.fillText(`${pct}%`, pad.left - 8, y + 4);

      const msLabel = ((pct / 100) * 25).toFixed(0);
      ctx.textAlign = "left";
      ctx.fillText(`${msLabel}ms`, w - pad.right + 8, y + 4);
    });

    // Vertical time ticks
    const stepCount = 4;
    for (let i = 0; i <= stepCount; i++) {
      const x = pad.left + (i / stepCount) * plotW;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
    }

    // Torque safety ceiling dashed line (#FF5A1F nominal, #EF4444 violated)
    const ceilingViolated = peakTorquePct > state.torqueCapPct;
    const ceilingColor = ceilingViolated ? "#EF4444" : "#FF5A1F";
    const limitY = pad.top + plotH - (state.torqueCapPct / 100) * plotH;

    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = ceilingColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad.left, limitY);
    ctx.lineTo(w - pad.right, limitY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = ceilingColor;
    ctx.textAlign = "right";
    ctx.fillText(`CEILING ${state.torqueCapPct}%`, w - pad.right - 6, Math.max(pad.top + 12, limitY - 6));

    function plotLine(values, maxVal, color) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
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

    // X-axis time stamps
    const startT = series[0].t;
    const endT = series[series.length - 1].t;
    const midT = (startT + endT) / 2;
    ctx.fillStyle = "#9E9EA9";
    ctx.textAlign = "left";
    ctx.fillText(`${startT.toFixed(2)}s`, pad.left, h - 9);
    ctx.textAlign = "center";
    ctx.fillText(`${midT.toFixed(2)}s`, pad.left + plotW / 2, h - 9);
    ctx.textAlign = "right";
    ctx.fillText(`${endT.toFixed(2)}s`, w - pad.right, h - 9);

    ctx.restore();
  }

  function renderCodeSnippet() {
    if (!el.codeOutput) return;
    const profile = PROFILES[state.profileKey];
    const snippets = {
      yaml: `# SimGate Policy Manifest — ${profile.name}
version: 1
profile: ${state.profileKey}
actuator_model: "${profile.actuatorModelLabel}"
rated_torque_nm: ${profile.ratedTorqueNm}
control_freq_hz: ${profile.controlFreqHz}
gates:
  g1_max_velocity_pct: ${DEFAULT_BOUNDS.velLimitPct}
  g2_max_torque_pct: ${state.torqueCapPct}
  g3_p99_latency_ms: ${state.latencyCapMs}
  g4_min_dr_coverage_pct: ${state.drMinPct}
  g5_max_recovery_error_rad: ${DEFAULT_BOUNDS.trackingErrRad.toFixed(3)}`,
      cli: `# CLI Preview — In Development (not yet published to PyPI)
# Expected local workflow once simgate-cli ships:
simgate check ./rollouts/${state.profileKey}_latest.json \\
  --config ./simgate.yaml \\
  --strict
# Exit codes: 0 = all G1–G5 gates pass, 2 = gate violation`,
      gha: `# GitHub Actions Preview — Planned CI Integration
name: Sim-to-Real Policy Gate
on: [pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run SimGate Policy Check (Planned Runner)
        run: |
          simgate check rollouts/ \\
            --config simgate.yaml \\
            --strict`
    };
    el.codeOutput.textContent = snippets[state.codeTab] || snippets.yaml;
  }

  function parseCsvLine(line) {
    return line.split(",").map(cell => cell.trim());
  }

  function parseRolloutText(text, fileName) {
    const trimmed = text.trim();
    if (!trimmed) {
      throw new Error("The selected file is empty. Export a sample JSON from the Workbench to check the expected schema.");
    }

    const lowerName = (fileName || "").toLowerCase();
    const isJson = lowerName.endsWith(".json") || trimmed.startsWith("[") || trimmed.startsWith("{");
    let rawRows;

    if (isJson) {
      let parsed;
      try {
        parsed = JSON.parse(trimmed);
      } catch (err) {
        throw new Error(`Invalid JSON syntax (${err.message}). Upload a JSON array or an object with a "samples" array.`);
      }

      rawRows = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.samples) ? parsed.samples : null;
      if (!Array.isArray(rawRows) || rawRows.length < 3) {
        throw new Error('JSON must contain an array (or { "samples": [...] }) with at least 3 telemetry points.');
      }
    } else {
      const lines = trimmed.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      if (lines.length < 4) {
        throw new Error("CSV must include a header row and at least 3 data rows.");
      }

      const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase());
      const hasTorque = headers.some(h => h === "torquepct" || h === "torque_pct" || h === "torque");
      const hasVel = headers.some(h => h === "velpct" || h === "vel_pct" || h === "vel");
      const hasLatency = headers.some(h => h === "latencyms" || h === "latency_ms" || h === "latency");

      if (!hasTorque || !hasVel || !hasLatency) {
        throw new Error("CSV header must include torquePct, velPct, and latencyMs columns (optional: t, trackingErr).");
      }

      rawRows = lines.slice(1).map((line, idx) => {
        const cols = parseCsvLine(line);
        if (cols.length !== headers.length) {
          throw new Error(`CSV row ${idx + 2} has ${cols.length} column(s), expected ${headers.length}.`);
        }
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = cols[i];
        });
        return obj;
      });
    }

    return rawRows.map((row, idx) => {
      if (!row || typeof row !== "object" || Array.isArray(row)) {
        throw new Error(`Sample ${idx + 1} must be an object with numeric telemetry fields.`);
      }

      const rawTorque = row.torquePct ?? row.torque_pct ?? row.torquepct ?? row.torque;
      const rawVel = row.velPct ?? row.vel_pct ?? row.velpct ?? row.vel;
      const rawLat = row.latencyMs ?? row.latency_ms ?? row.latencyms ?? row.latency;
      const rawErr = row.trackingErr ?? row.tracking_err ?? row.trackingerr ?? row.err;
      const rawT = row.t;

      const torquePct = Number(rawTorque);
      const velPct = Number(rawVel);
      const latencyMs = Number(rawLat);
      const trackingErr = rawErr === undefined || rawErr === "" ? 0.02 : Number(rawErr);
      const t = rawT === undefined || rawT === "" ? Number((idx * 0.05).toFixed(2)) : Number(rawT);

      if (
        rawTorque === undefined || rawTorque === "" || !Number.isFinite(torquePct) ||
        rawVel === undefined || rawVel === "" || !Number.isFinite(velPct) ||
        rawLat === undefined || rawLat === "" || !Number.isFinite(latencyMs)
      ) {
        throw new Error(`Row ${idx + 1} is missing valid numeric torquePct, velPct, or latencyMs values.`);
      }

      if (torquePct < 0 || torquePct > 200 || velPct < 0 || velPct > 200) {
        throw new Error(`Row ${idx + 1} has out-of-range percentage values (torquePct and velPct must be between 0 and 200).`);
      }

      if (latencyMs < 0 || !Number.isFinite(trackingErr) || trackingErr < 0 || !Number.isFinite(t) || t < 0) {
        throw new Error(`Row ${idx + 1} contains negative or non-numeric timing/error fields.`);
      }

      return { t, torquePct, velPct, latencyMs, trackingErr };
    });
  }

  function showUploadMessage(msg, isError) {
    if (!el.uploadFeedback) return;
    el.uploadFeedback.hidden = false;
    el.uploadFeedback.textContent = msg;
    el.uploadFeedback.className = `feedback-banner ${isError ? "is-error" : "is-ok"}`;
  }

  function syncUrlProfile(profileKey) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("profile", profileKey);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore file:// or restricted history environments
    }
  }

  // Event listeners
  el.profileTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const nextProfile = btn.dataset.profile;
      if (!nextProfile || !PROFILES[nextProfile]) return;
      state.profileKey = nextProfile;
      state.customSeries = null;
      state.customFileName = "";
      state.faultInjected = false;
      if (el.uploadFeedback) el.uploadFeedback.hidden = true;
      syncUrlProfile(nextProfile);
      renderWorkbench();
    });
  });

  [el.torqueCapSlider, el.latencyCapSlider, el.drMinSlider].forEach(slider => {
    if (!slider) return;
    slider.addEventListener("input", () => {
      state.torqueCapPct = Number(el.torqueCapSlider.value);
      state.latencyCapMs = Number(el.latencyCapSlider.value);
      state.drMinPct = Number(el.drMinSlider.value);
      renderWorkbench();
    });
  });

  if (el.injectFaultBtn) {
    el.injectFaultBtn.addEventListener("click", () => {
      state.faultInjected = true;
      renderWorkbench();
    });
  }

  if (el.resetNominalBtn) {
    el.resetNominalBtn.addEventListener("click", () => {
      state.faultInjected = false;
      state.customSeries = null;
      state.customFileName = "";
      state.torqueCapPct = DEFAULT_BOUNDS.torqueCapPct;
      state.latencyCapMs = DEFAULT_BOUNDS.latencyCapMs;
      state.drMinPct = DEFAULT_BOUNDS.drMinPct;

      if (el.torqueCapSlider) el.torqueCapSlider.value = String(DEFAULT_BOUNDS.torqueCapPct);
      if (el.latencyCapSlider) el.latencyCapSlider.value = String(DEFAULT_BOUNDS.latencyCapMs);
      if (el.drMinSlider) el.drMinSlider.value = String(DEFAULT_BOUNDS.drMinPct);
      if (el.uploadFeedback) el.uploadFeedback.hidden = true;
      if (el.rolloutFileInput) el.rolloutFileInput.value = "";

      renderWorkbench();
    });
  }

  if (el.downloadSampleBtn) {
    el.downloadSampleBtn.addEventListener("click", () => {
      const sample = PROFILES[state.profileKey].nominalSeries;
      const blob = new Blob([JSON.stringify(sample, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `simgate-${state.profileKey}-sample.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  }

  if (el.rolloutFileInput) {
    el.rolloutFileInput.addEventListener("change", event => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (file.size > MAX_FILE_BYTES) {
        showUploadMessage("File exceeds the 5 MB browser workbench limit. Trim the rollout trace and retry.", true);
        el.rolloutFileInput.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => {
        showUploadMessage(`Could not read ${file.name}. Verify file permissions and try again.`, true);
      };
      reader.onload = () => {
        try {
          const parsedSeries = parseRolloutText(String(reader.result || ""), file.name);
          state.customSeries = parsedSeries;
          state.customFileName = file.name;
          state.faultInjected = false;
          showUploadMessage(
            `Loaded ${parsedSeries.length} rollout samples from ${file.name} locally in browser memory.`,
            false
          );
          renderWorkbench();
        } catch (err) {
          showUploadMessage(err.message || "Could not parse rollout file.", true);
        } finally {
          el.rolloutFileInput.value = "";
        }
      };
      reader.readAsText(file);
    });
  }

  el.codeTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      el.codeTabs.forEach(t => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      state.codeTab = tab.dataset.code || "yaml";
      renderCodeSnippet();
    });
  });

  if (el.copyCodeBtn) {
    el.copyCodeBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(el.codeOutput ? el.codeOutput.textContent : "");
        el.copyCodeBtn.textContent = "Copied";
        if (el.copyStatus) el.copyStatus.textContent = "Configuration snippet copied to clipboard.";
        window.setTimeout(() => {
          el.copyCodeBtn.textContent = "Copy";
        }, 1600);
      } catch {
        if (el.copyStatus) el.copyStatus.textContent = "Clipboard access unavailable; select and copy manually.";
      }
    });
  }

  renderWorkbench();
})();
