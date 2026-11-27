/**
 * SimGate — Verified Robotics Rollout Telemetry Profiles
 * Exposes window.SIMGATE_PROFILES for 6-DOF Manipulator, 12-DOF Quadruped Locomotion,
 * and Differential-Drive AMR platforms with realistic control dynamics and fault deltas.
 */
(function (global) {
  "use strict";

  const SIMGATE_PROFILES = {
  "arm": {
    "id": "arm",
    "name": "6-DOF Manipulator",
    "actuatorModelLabel": "Harmonic-Drive Quasi-Direct BLDC (6x Joint Servo)",
    "ratedTorqueNm": 48,
    "velLimitRadS": 3.2,
    "drCoveragePct": 88,
    "recoveryMs": 95,
    "controlFreqHz": 500,
    "sampleDtSec": 0.05,
    "scenarioDescription": "Pick-and-place trajectory with 2.4 kg end-effector payload pickup at t=1.10s, gravity-compensation step, and target pose settling.",
    "nominalSeries": [
      {
        "t": 0,
        "torquePct": 24,
        "velPct": 1,
        "latencyMs": 3.2,
        "trackingErr": 0.008
      },
      {
        "t": 0.05,
        "torquePct": 23,
        "velPct": 1,
        "latencyMs": 3.1,
        "trackingErr": 0.008
      },
      {
        "t": 0.1,
        "torquePct": 27,
        "velPct": 1,
        "latencyMs": 2.8,
        "trackingErr": 0.008
      },
      {
        "t": 0.15,
        "torquePct": 23,
        "velPct": 1,
        "latencyMs": 3.1,
        "trackingErr": 0.008
      },
      {
        "t": 0.2,
        "torquePct": 23,
        "velPct": 6,
        "latencyMs": 2.9,
        "trackingErr": 0.009
      },
      {
        "t": 0.25,
        "torquePct": 23,
        "velPct": 12,
        "latencyMs": 3,
        "trackingErr": 0.007
      },
      {
        "t": 0.3,
        "torquePct": 57,
        "velPct": 13,
        "latencyMs": 3.9,
        "trackingErr": 0.014
      },
      {
        "t": 0.35,
        "torquePct": 57,
        "velPct": 26,
        "latencyMs": 3.5,
        "trackingErr": 0.016
      },
      {
        "t": 0.4,
        "torquePct": 56,
        "velPct": 36,
        "latencyMs": 3.1,
        "trackingErr": 0.018
      },
      {
        "t": 0.45,
        "torquePct": 54,
        "velPct": 46,
        "latencyMs": 3.7,
        "trackingErr": 0.02
      },
      {
        "t": 0.5,
        "torquePct": 53,
        "velPct": 55,
        "latencyMs": 3.3,
        "trackingErr": 0.022
      },
      {
        "t": 0.55,
        "torquePct": 45,
        "velPct": 63,
        "latencyMs": 3.3,
        "trackingErr": 0.023
      },
      {
        "t": 0.6,
        "torquePct": 45,
        "velPct": 69,
        "latencyMs": 3.5,
        "trackingErr": 0.024
      },
      {
        "t": 0.65,
        "torquePct": 44,
        "velPct": 74,
        "latencyMs": 3.3,
        "trackingErr": 0.024
      },
      {
        "t": 0.7,
        "torquePct": 43,
        "velPct": 76,
        "latencyMs": 4.9,
        "trackingErr": 0.024
      },
      {
        "t": 0.75,
        "torquePct": 42,
        "velPct": 77,
        "latencyMs": 3.8,
        "trackingErr": 0.023
      },
      {
        "t": 0.8,
        "torquePct": 40,
        "velPct": 75,
        "latencyMs": 3.7,
        "trackingErr": 0.024
      },
      {
        "t": 0.85,
        "torquePct": 40,
        "velPct": 72,
        "latencyMs": 3.6,
        "trackingErr": 0.021
      },
      {
        "t": 0.9,
        "torquePct": 40,
        "velPct": 68,
        "latencyMs": 3.8,
        "trackingErr": 0.019
      },
      {
        "t": 0.95,
        "torquePct": 39,
        "velPct": 61,
        "latencyMs": 3.5,
        "trackingErr": 0.018
      },
      {
        "t": 1,
        "torquePct": 38,
        "velPct": 52,
        "latencyMs": 3.4,
        "trackingErr": 0.016
      },
      {
        "t": 1.05,
        "torquePct": 37,
        "velPct": 42,
        "latencyMs": 3.3,
        "trackingErr": 0.013
      },
      {
        "t": 1.1,
        "torquePct": 76,
        "velPct": 27,
        "latencyMs": 5.9,
        "trackingErr": 0.039
      },
      {
        "t": 1.15,
        "torquePct": 73,
        "velPct": 21,
        "latencyMs": 4.9,
        "trackingErr": 0.032
      },
      {
        "t": 1.2,
        "torquePct": 68,
        "velPct": 33,
        "latencyMs": 4.3,
        "trackingErr": 0.023
      },
      {
        "t": 1.25,
        "torquePct": 57,
        "velPct": 38,
        "latencyMs": 4,
        "trackingErr": 0.02
      },
      {
        "t": 1.3,
        "torquePct": 53,
        "velPct": 42,
        "latencyMs": 4.1,
        "trackingErr": 0.019
      },
      {
        "t": 1.35,
        "torquePct": 50,
        "velPct": 47,
        "latencyMs": 4.3,
        "trackingErr": 0.017
      },
      {
        "t": 1.4,
        "torquePct": 48,
        "velPct": 51,
        "latencyMs": 3.9,
        "trackingErr": 0.017
      },
      {
        "t": 1.45,
        "torquePct": 46,
        "velPct": 56,
        "latencyMs": 4.1,
        "trackingErr": 0.017
      },
      {
        "t": 1.5,
        "torquePct": 47,
        "velPct": 61,
        "latencyMs": 4,
        "trackingErr": 0.016
      },
      {
        "t": 1.55,
        "torquePct": 61,
        "velPct": 64,
        "latencyMs": 3.8,
        "trackingErr": 0.015
      },
      {
        "t": 1.6,
        "torquePct": 61,
        "velPct": 65,
        "latencyMs": 4,
        "trackingErr": 0.015
      },
      {
        "t": 1.65,
        "torquePct": 60,
        "velPct": 67,
        "latencyMs": 3.3,
        "trackingErr": 0.017
      },
      {
        "t": 1.7,
        "torquePct": 59,
        "velPct": 68,
        "latencyMs": 3.6,
        "trackingErr": 0.017
      },
      {
        "t": 1.75,
        "torquePct": 59,
        "velPct": 69,
        "latencyMs": 3.8,
        "trackingErr": 0.015
      },
      {
        "t": 1.8,
        "torquePct": 60,
        "velPct": 68,
        "latencyMs": 3.4,
        "trackingErr": 0.015
      },
      {
        "t": 1.85,
        "torquePct": 60,
        "velPct": 70,
        "latencyMs": 3.2,
        "trackingErr": 0.017
      },
      {
        "t": 1.9,
        "torquePct": 59,
        "velPct": 70,
        "latencyMs": 3.5,
        "trackingErr": 0.015
      },
      {
        "t": 1.95,
        "torquePct": 60,
        "velPct": 70,
        "latencyMs": 5.9,
        "trackingErr": 0.023
      },
      {
        "t": 2,
        "torquePct": 60,
        "velPct": 72,
        "latencyMs": 3.4,
        "trackingErr": 0.017
      },
      {
        "t": 2.05,
        "torquePct": 59,
        "velPct": 71,
        "latencyMs": 3.5,
        "trackingErr": 0.016
      },
      {
        "t": 2.1,
        "torquePct": 58,
        "velPct": 70,
        "latencyMs": 3.6,
        "trackingErr": 0.016
      },
      {
        "t": 2.15,
        "torquePct": 57,
        "velPct": 69,
        "latencyMs": 3.7,
        "trackingErr": 0.017
      },
      {
        "t": 2.2,
        "torquePct": 59,
        "velPct": 68,
        "latencyMs": 3.7,
        "trackingErr": 0.017
      },
      {
        "t": 2.25,
        "torquePct": 59,
        "velPct": 54,
        "latencyMs": 3.3,
        "trackingErr": 0.017
      },
      {
        "t": 2.3,
        "torquePct": 57,
        "velPct": 41,
        "latencyMs": 3.6,
        "trackingErr": 0.017
      },
      {
        "t": 2.35,
        "torquePct": 56,
        "velPct": 27,
        "latencyMs": 3.6,
        "trackingErr": 0.015
      },
      {
        "t": 2.4,
        "torquePct": 56,
        "velPct": 14,
        "latencyMs": 3.5,
        "trackingErr": 0.015
      },
      {
        "t": 2.45,
        "torquePct": 52,
        "velPct": 24,
        "latencyMs": 3.2,
        "trackingErr": 0.013
      },
      {
        "t": 2.5,
        "torquePct": 49,
        "velPct": 22,
        "latencyMs": 3.6,
        "trackingErr": 0.012
      },
      {
        "t": 2.55,
        "torquePct": 45,
        "velPct": 19,
        "latencyMs": 3.3,
        "trackingErr": 0.012
      },
      {
        "t": 2.6,
        "torquePct": 42,
        "velPct": 16,
        "latencyMs": 3.2,
        "trackingErr": 0.011
      },
      {
        "t": 2.65,
        "torquePct": 38,
        "velPct": 14,
        "latencyMs": 3.5,
        "trackingErr": 0.009
      },
      {
        "t": 2.7,
        "torquePct": 32,
        "velPct": 10,
        "latencyMs": 4.8,
        "trackingErr": 0.024
      },
      {
        "t": 2.75,
        "torquePct": 48,
        "velPct": 9,
        "latencyMs": 3.3,
        "trackingErr": 0.021
      },
      {
        "t": 2.8,
        "torquePct": 27,
        "velPct": 5,
        "latencyMs": 2.9,
        "trackingErr": 0.008
      },
      {
        "t": 2.85,
        "torquePct": 27,
        "velPct": 3,
        "latencyMs": 3.4,
        "trackingErr": 0.006
      },
      {
        "t": 2.9,
        "torquePct": 27,
        "velPct": 4,
        "latencyMs": 2.7,
        "trackingErr": 0.015
      },
      {
        "t": 2.95,
        "torquePct": 26,
        "velPct": 3,
        "latencyMs": 3,
        "trackingErr": 0.012
      },
      {
        "t": 3,
        "torquePct": 25,
        "velPct": 2,
        "latencyMs": 2.9,
        "trackingErr": 0.01
      },
      {
        "t": 3.05,
        "torquePct": 24,
        "velPct": 1,
        "latencyMs": 3.1,
        "trackingErr": 0.009
      },
      {
        "t": 3.1,
        "torquePct": 24,
        "velPct": 1,
        "latencyMs": 3.2,
        "trackingErr": 0.009
      },
      {
        "t": 3.15,
        "torquePct": 23,
        "velPct": 1,
        "latencyMs": 3.1,
        "trackingErr": 0.008
      },
      {
        "t": 3.2,
        "torquePct": 24,
        "velPct": 0,
        "latencyMs": 2.8,
        "trackingErr": 0.007
      },
      {
        "t": 3.25,
        "torquePct": 24,
        "velPct": 1,
        "latencyMs": 3.1,
        "trackingErr": 0.007
      },
      {
        "t": 3.3,
        "torquePct": 24,
        "velPct": 0,
        "latencyMs": 2.9,
        "trackingErr": 0.007
      },
      {
        "t": 3.35,
        "torquePct": 23,
        "velPct": 0,
        "latencyMs": 2.9,
        "trackingErr": 0.006
      },
      {
        "t": 3.4,
        "torquePct": 23,
        "velPct": 0,
        "latencyMs": 3.2,
        "trackingErr": 0.006
      },
      {
        "t": 3.45,
        "torquePct": 23,
        "velPct": 0,
        "latencyMs": 3.2,
        "trackingErr": 0.006
      },
      {
        "t": 3.5,
        "torquePct": 23,
        "velPct": 0,
        "latencyMs": 2.8,
        "trackingErr": 0.006
      },
      {
        "t": 3.55,
        "torquePct": 23,
        "velPct": 0,
        "latencyMs": 2.8,
        "trackingErr": 0.005
      }
    ],
    "faultInjection": {
      "label": "Joint-3 Encoder Packet Drop & Gravity-Comp Lag",
      "description": "Injects a 12-sample control-loop stall and torque saturation transient (t=1.10s-1.65s) simulating CAN-FD frame loss under payload.",
      "startIdx": 22,
      "endIdx": 33,
      "drPenaltyPct": 24,
      "recoveryPenaltyMs": 145,
      "deltas": [
        {
          "torquePct": 21,
          "velPct": 26,
          "latencyMs": 6.8,
          "trackingErr": 0.028
        },
        {
          "torquePct": 24,
          "velPct": 48,
          "latencyMs": 9.4,
          "trackingErr": 0.049
        },
        {
          "torquePct": 26,
          "velPct": 58,
          "latencyMs": 11.2,
          "trackingErr": 0.062
        },
        {
          "torquePct": 28,
          "velPct": 62,
          "latencyMs": 10.6,
          "trackingErr": 0.067
        },
        {
          "torquePct": 27,
          "velPct": 54,
          "latencyMs": 9.1,
          "trackingErr": 0.059
        },
        {
          "torquePct": 24,
          "velPct": 44,
          "latencyMs": 7.8,
          "trackingErr": 0.048
        },
        {
          "torquePct": 22,
          "velPct": 35,
          "latencyMs": 6.4,
          "trackingErr": 0.039
        },
        {
          "torquePct": 19,
          "velPct": 26,
          "latencyMs": 5.2,
          "trackingErr": 0.031
        },
        {
          "torquePct": 16,
          "velPct": 18,
          "latencyMs": 4.1,
          "trackingErr": 0.024
        },
        {
          "torquePct": 12,
          "velPct": 12,
          "latencyMs": 2.9,
          "trackingErr": 0.017
        },
        {
          "torquePct": 8,
          "velPct": 7,
          "latencyMs": 1.8,
          "trackingErr": 0.011
        },
        {
          "torquePct": 4,
          "velPct": 3,
          "latencyMs": 0.9,
          "trackingErr": 0.006
        }
      ]
    }
  },
  "quadruped": {
    "id": "quadruped",
    "name": "12-DOF Quadruped Locomotion",
    "actuatorModelLabel": "Planetary-Gear QDD Actuator (9:1 Ratio, 12x Hip/Knee)",
    "ratedTorqueNm": 35,
    "velLimitRadS": 14,
    "drCoveragePct": 82,
    "recoveryMs": 110,
    "controlFreqHz": 400,
    "sampleDtSec": 0.05,
    "scenarioDescription": "Trotting gait transition (1.8 Hz to 2.6 Hz) across compliant turf with an external lateral push disturbance at t=1.60s.",
    "nominalSeries": [
      {
        "t": 0,
        "torquePct": 28,
        "velPct": 5,
        "latencyMs": 3.7,
        "trackingErr": 0.024
      },
      {
        "t": 0.05,
        "torquePct": 30,
        "velPct": 12,
        "latencyMs": 4.1,
        "trackingErr": 0.022
      },
      {
        "t": 0.1,
        "torquePct": 33,
        "velPct": 18,
        "latencyMs": 4.1,
        "trackingErr": 0.022
      },
      {
        "t": 0.15,
        "torquePct": 37,
        "velPct": 21,
        "latencyMs": 3.6,
        "trackingErr": 0.019
      },
      {
        "t": 0.2,
        "torquePct": 38,
        "velPct": 24,
        "latencyMs": 3.7,
        "trackingErr": 0.018
      },
      {
        "t": 0.25,
        "torquePct": 42,
        "velPct": 21,
        "latencyMs": 4.1,
        "trackingErr": 0.017
      },
      {
        "t": 0.3,
        "torquePct": 44,
        "velPct": 18,
        "latencyMs": 3.5,
        "trackingErr": 0.015
      },
      {
        "t": 0.35,
        "torquePct": 46,
        "velPct": 11,
        "latencyMs": 4.2,
        "trackingErr": 0.014
      },
      {
        "t": 0.4,
        "torquePct": 49,
        "velPct": 6,
        "latencyMs": 3.5,
        "trackingErr": 0.013
      },
      {
        "t": 0.45,
        "torquePct": 45,
        "velPct": 78,
        "latencyMs": 4.2,
        "trackingErr": 0.018
      },
      {
        "t": 0.5,
        "torquePct": 70,
        "velPct": 55,
        "latencyMs": 6.2,
        "trackingErr": 0.028
      },
      {
        "t": 0.55,
        "torquePct": 62,
        "velPct": 59,
        "latencyMs": 4.6,
        "trackingErr": 0.024
      },
      {
        "t": 0.6,
        "torquePct": 52,
        "velPct": 65,
        "latencyMs": 4.6,
        "trackingErr": 0.017
      },
      {
        "t": 0.65,
        "torquePct": 46,
        "velPct": 81,
        "latencyMs": 4.3,
        "trackingErr": 0.018
      },
      {
        "t": 0.7,
        "torquePct": 46,
        "velPct": 74,
        "latencyMs": 4.3,
        "trackingErr": 0.016
      },
      {
        "t": 0.75,
        "torquePct": 44,
        "velPct": 78,
        "latencyMs": 4.3,
        "trackingErr": 0.018
      },
      {
        "t": 0.8,
        "torquePct": 71,
        "velPct": 53,
        "latencyMs": 5.9,
        "trackingErr": 0.029
      },
      {
        "t": 0.85,
        "torquePct": 61,
        "velPct": 60,
        "latencyMs": 3.9,
        "trackingErr": 0.023
      },
      {
        "t": 0.9,
        "torquePct": 53,
        "velPct": 66,
        "latencyMs": 3.9,
        "trackingErr": 0.017
      },
      {
        "t": 0.95,
        "torquePct": 46,
        "velPct": 81,
        "latencyMs": 4,
        "trackingErr": 0.016
      },
      {
        "t": 1,
        "torquePct": 46,
        "velPct": 74,
        "latencyMs": 4.4,
        "trackingErr": 0.015
      },
      {
        "t": 1.05,
        "torquePct": 45,
        "velPct": 78,
        "latencyMs": 4.8,
        "trackingErr": 0.015
      },
      {
        "t": 1.1,
        "torquePct": 71,
        "velPct": 55,
        "latencyMs": 5.8,
        "trackingErr": 0.028
      },
      {
        "t": 1.15,
        "torquePct": 63,
        "velPct": 60,
        "latencyMs": 4.5,
        "trackingErr": 0.022
      },
      {
        "t": 1.2,
        "torquePct": 54,
        "velPct": 67,
        "latencyMs": 4.7,
        "trackingErr": 0.016
      },
      {
        "t": 1.25,
        "torquePct": 45,
        "velPct": 81,
        "latencyMs": 4.3,
        "trackingErr": 0.017
      },
      {
        "t": 1.3,
        "torquePct": 45,
        "velPct": 74,
        "latencyMs": 4.3,
        "trackingErr": 0.018
      },
      {
        "t": 1.35,
        "torquePct": 45,
        "velPct": 78,
        "latencyMs": 4.2,
        "trackingErr": 0.017
      },
      {
        "t": 1.4,
        "torquePct": 71,
        "velPct": 54,
        "latencyMs": 6,
        "trackingErr": 0.031
      },
      {
        "t": 1.45,
        "torquePct": 61,
        "velPct": 61,
        "latencyMs": 4.8,
        "trackingErr": 0.024
      },
      {
        "t": 1.5,
        "torquePct": 52,
        "velPct": 66,
        "latencyMs": 4.2,
        "trackingErr": 0.016
      },
      {
        "t": 1.55,
        "torquePct": 78,
        "velPct": 77,
        "latencyMs": 4.8,
        "trackingErr": 0.035
      },
      {
        "t": 1.6,
        "torquePct": 79,
        "velPct": 84,
        "latencyMs": 6,
        "trackingErr": 0.038
      },
      {
        "t": 1.65,
        "torquePct": 71,
        "velPct": 80,
        "latencyMs": 7.8,
        "trackingErr": 0.044
      },
      {
        "t": 1.7,
        "torquePct": 65,
        "velPct": 61,
        "latencyMs": 4.6,
        "trackingErr": 0.031
      },
      {
        "t": 1.75,
        "torquePct": 55,
        "velPct": 63,
        "latencyMs": 5.2,
        "trackingErr": 0.027
      },
      {
        "t": 1.8,
        "torquePct": 53,
        "velPct": 78,
        "latencyMs": 5.5,
        "trackingErr": 0.024
      },
      {
        "t": 1.85,
        "torquePct": 55,
        "velPct": 63,
        "latencyMs": 5.1,
        "trackingErr": 0.024
      },
      {
        "t": 1.9,
        "torquePct": 50,
        "velPct": 63,
        "latencyMs": 5.2,
        "trackingErr": 0.022
      },
      {
        "t": 1.95,
        "torquePct": 48,
        "velPct": 63,
        "latencyMs": 4.9,
        "trackingErr": 0.02
      },
      {
        "t": 2,
        "torquePct": 47,
        "velPct": 61,
        "latencyMs": 5.4,
        "trackingErr": 0.02
      },
      {
        "t": 2.05,
        "torquePct": 46,
        "velPct": 76,
        "latencyMs": 5.1,
        "trackingErr": 0.019
      },
      {
        "t": 2.1,
        "torquePct": 52,
        "velPct": 63,
        "latencyMs": 4.8,
        "trackingErr": 0.018
      },
      {
        "t": 2.15,
        "torquePct": 45,
        "velPct": 63,
        "latencyMs": 4.9,
        "trackingErr": 0.018
      },
      {
        "t": 2.2,
        "torquePct": 46,
        "velPct": 61,
        "latencyMs": 4.6,
        "trackingErr": 0.016
      },
      {
        "t": 2.25,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.7,
        "trackingErr": 0.017
      },
      {
        "t": 2.3,
        "torquePct": 71,
        "velPct": 59,
        "latencyMs": 6.1,
        "trackingErr": 0.025
      },
      {
        "t": 2.35,
        "torquePct": 61,
        "velPct": 63,
        "latencyMs": 4.4,
        "trackingErr": 0.017
      },
      {
        "t": 2.4,
        "torquePct": 46,
        "velPct": 68,
        "latencyMs": 4.6,
        "trackingErr": 0.017
      },
      {
        "t": 2.45,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.2,
        "trackingErr": 0.017
      },
      {
        "t": 2.5,
        "torquePct": 45,
        "velPct": 77,
        "latencyMs": 4.3,
        "trackingErr": 0.016
      },
      {
        "t": 2.55,
        "torquePct": 69,
        "velPct": 59,
        "latencyMs": 5.4,
        "trackingErr": 0.023
      },
      {
        "t": 2.6,
        "torquePct": 60,
        "velPct": 63,
        "latencyMs": 4.2,
        "trackingErr": 0.018
      },
      {
        "t": 2.65,
        "torquePct": 46,
        "velPct": 68,
        "latencyMs": 4,
        "trackingErr": 0.016
      },
      {
        "t": 2.7,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.7,
        "trackingErr": 0.017
      },
      {
        "t": 2.75,
        "torquePct": 45,
        "velPct": 77,
        "latencyMs": 4.4,
        "trackingErr": 0.018
      },
      {
        "t": 2.8,
        "torquePct": 71,
        "velPct": 59,
        "latencyMs": 5.3,
        "trackingErr": 0.025
      },
      {
        "t": 2.85,
        "torquePct": 60,
        "velPct": 63,
        "latencyMs": 4.2,
        "trackingErr": 0.016
      },
      {
        "t": 2.9,
        "torquePct": 46,
        "velPct": 69,
        "latencyMs": 4.2,
        "trackingErr": 0.017
      },
      {
        "t": 2.95,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.2,
        "trackingErr": 0.017
      },
      {
        "t": 3,
        "torquePct": 45,
        "velPct": 77,
        "latencyMs": 4.8,
        "trackingErr": 0.016
      },
      {
        "t": 3.05,
        "torquePct": 70,
        "velPct": 59,
        "latencyMs": 5.4,
        "trackingErr": 0.024
      },
      {
        "t": 3.1,
        "torquePct": 59,
        "velPct": 64,
        "latencyMs": 4.3,
        "trackingErr": 0.018
      },
      {
        "t": 3.15,
        "torquePct": 47,
        "velPct": 68,
        "latencyMs": 4,
        "trackingErr": 0.017
      },
      {
        "t": 3.2,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4,
        "trackingErr": 0.016
      },
      {
        "t": 3.25,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.5,
        "trackingErr": 0.017
      },
      {
        "t": 3.3,
        "torquePct": 69,
        "velPct": 61,
        "latencyMs": 5.9,
        "trackingErr": 0.023
      },
      {
        "t": 3.35,
        "torquePct": 61,
        "velPct": 65,
        "latencyMs": 4.1,
        "trackingErr": 0.017
      },
      {
        "t": 3.4,
        "torquePct": 45,
        "velPct": 69,
        "latencyMs": 4.7,
        "trackingErr": 0.016
      },
      {
        "t": 3.45,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 3.9,
        "trackingErr": 0.017
      },
      {
        "t": 3.5,
        "torquePct": 46,
        "velPct": 77,
        "latencyMs": 4.2,
        "trackingErr": 0.017
      },
      {
        "t": 3.55,
        "torquePct": 69,
        "velPct": 60,
        "latencyMs": 6,
        "trackingErr": 0.023
      }
    ],
    "faultInjection": {
      "label": "Foot-Slip Friction Drop & State-Estimator Stall",
      "description": "Simulates low-friction wet-floor slip (mu=0.18) combined with state-estimator inference lag from t=1.55s to t=2.15s.",
      "startIdx": 31,
      "endIdx": 43,
      "drPenaltyPct": 21,
      "recoveryPenaltyMs": 185,
      "deltas": [
        {
          "torquePct": 14,
          "velPct": 12,
          "latencyMs": 4.5,
          "trackingErr": 0.019
        },
        {
          "torquePct": 18,
          "velPct": 14,
          "latencyMs": 7.8,
          "trackingErr": 0.034
        },
        {
          "torquePct": 20,
          "velPct": 17,
          "latencyMs": 9.6,
          "trackingErr": 0.048
        },
        {
          "torquePct": 22,
          "velPct": 19,
          "latencyMs": 10.4,
          "trackingErr": 0.051
        },
        {
          "torquePct": 21,
          "velPct": 21,
          "latencyMs": 8.9,
          "trackingErr": 0.044
        },
        {
          "torquePct": 19,
          "velPct": 18,
          "latencyMs": 7.2,
          "trackingErr": 0.036
        },
        {
          "torquePct": 17,
          "velPct": 15,
          "latencyMs": 5.9,
          "trackingErr": 0.029
        },
        {
          "torquePct": 15,
          "velPct": 13,
          "latencyMs": 4.7,
          "trackingErr": 0.023
        },
        {
          "torquePct": 12,
          "velPct": 10,
          "latencyMs": 3.6,
          "trackingErr": 0.018
        },
        {
          "torquePct": 10,
          "velPct": 8,
          "latencyMs": 2.8,
          "trackingErr": 0.013
        },
        {
          "torquePct": 8,
          "velPct": 6,
          "latencyMs": 2,
          "trackingErr": 0.009
        },
        {
          "torquePct": 5,
          "velPct": 4,
          "latencyMs": 1.2,
          "trackingErr": 0.006
        },
        {
          "torquePct": 3,
          "velPct": 2,
          "latencyMs": 0.6,
          "trackingErr": 0.003
        }
      ]
    }
  },
  "amr": {
    "id": "amr",
    "name": "Differential-Drive AMR",
    "actuatorModelLabel": "Hub-Drive In-Wheel BLDC Servo (2x Traction + Casters)",
    "ratedTorqueNm": 22,
    "velLimitRadS": 18.5,
    "drCoveragePct": 91,
    "recoveryMs": 75,
    "controlFreqHz": 100,
    "sampleDtSec": 0.05,
    "scenarioDescription": "Pallet-loaded aisle traversal (180 kg payload) over a 12 mm dock threshold bump, obstacle S-turn, and precision dock stop.",
    "nominalSeries": [
      {
        "t": 0,
        "torquePct": 33,
        "velPct": 5,
        "latencyMs": 4.6,
        "trackingErr": 0.009
      },
      {
        "t": 0.05,
        "torquePct": 33,
        "velPct": 8,
        "latencyMs": 4.7,
        "trackingErr": 0.01
      },
      {
        "t": 0.1,
        "torquePct": 54,
        "velPct": 13,
        "latencyMs": 4.5,
        "trackingErr": 0.01
      },
      {
        "t": 0.15,
        "torquePct": 51,
        "velPct": 19,
        "latencyMs": 4.9,
        "trackingErr": 0.016
      },
      {
        "t": 0.2,
        "torquePct": 48,
        "velPct": 28,
        "latencyMs": 4.7,
        "trackingErr": 0.016
      },
      {
        "t": 0.25,
        "torquePct": 45,
        "velPct": 38,
        "latencyMs": 4.3,
        "trackingErr": 0.017
      },
      {
        "t": 0.3,
        "torquePct": 37,
        "velPct": 48,
        "latencyMs": 4.5,
        "trackingErr": 0.016
      },
      {
        "t": 0.35,
        "torquePct": 37,
        "velPct": 57,
        "latencyMs": 4.3,
        "trackingErr": 0.011
      },
      {
        "t": 0.4,
        "torquePct": 38,
        "velPct": 63,
        "latencyMs": 4.3,
        "trackingErr": 0.009
      },
      {
        "t": 0.45,
        "torquePct": 38,
        "velPct": 68,
        "latencyMs": 4.5,
        "trackingErr": 0.009
      },
      {
        "t": 0.5,
        "torquePct": 40,
        "velPct": 71,
        "latencyMs": 4.2,
        "trackingErr": 0.009
      },
      {
        "t": 0.55,
        "torquePct": 40,
        "velPct": 72,
        "latencyMs": 4.3,
        "trackingErr": 0.009
      },
      {
        "t": 0.6,
        "torquePct": 35,
        "velPct": 75,
        "latencyMs": 4.8,
        "trackingErr": 0.01
      },
      {
        "t": 0.65,
        "torquePct": 35,
        "velPct": 74,
        "latencyMs": 4.2,
        "trackingErr": 0.009
      },
      {
        "t": 0.7,
        "torquePct": 37,
        "velPct": 74,
        "latencyMs": 4.2,
        "trackingErr": 0.011
      },
      {
        "t": 0.75,
        "torquePct": 35,
        "velPct": 76,
        "latencyMs": 5.1,
        "trackingErr": 0.01
      },
      {
        "t": 0.8,
        "torquePct": 35,
        "velPct": 76,
        "latencyMs": 4.4,
        "trackingErr": 0.009
      },
      {
        "t": 0.85,
        "torquePct": 37,
        "velPct": 76,
        "latencyMs": 4.3,
        "trackingErr": 0.01
      },
      {
        "t": 0.9,
        "torquePct": 36,
        "velPct": 75,
        "latencyMs": 4.9,
        "trackingErr": 0.009
      },
      {
        "t": 0.95,
        "torquePct": 36,
        "velPct": 75,
        "latencyMs": 4.7,
        "trackingErr": 0.009
      },
      {
        "t": 1,
        "torquePct": 37,
        "velPct": 74,
        "latencyMs": 4.8,
        "trackingErr": 0.01
      },
      {
        "t": 1.05,
        "torquePct": 36,
        "velPct": 76,
        "latencyMs": 4.2,
        "trackingErr": 0.009
      },
      {
        "t": 1.1,
        "torquePct": 37,
        "velPct": 74,
        "latencyMs": 4.5,
        "trackingErr": 0.01
      },
      {
        "t": 1.15,
        "torquePct": 36,
        "velPct": 75,
        "latencyMs": 4.9,
        "trackingErr": 0.009
      },
      {
        "t": 1.2,
        "torquePct": 35,
        "velPct": 74,
        "latencyMs": 4.7,
        "trackingErr": 0.018
      },
      {
        "t": 1.25,
        "torquePct": 72,
        "velPct": 61,
        "latencyMs": 6.2,
        "trackingErr": 0.032
      },
      {
        "t": 1.3,
        "torquePct": 60,
        "velPct": 67,
        "latencyMs": 7.3,
        "trackingErr": 0.025
      },
      {
        "t": 1.35,
        "torquePct": 47,
        "velPct": 74,
        "latencyMs": 4.9,
        "trackingErr": 0.012
      },
      {
        "t": 1.4,
        "torquePct": 35,
        "velPct": 73,
        "latencyMs": 4.8,
        "trackingErr": 0.013
      },
      {
        "t": 1.45,
        "torquePct": 35,
        "velPct": 74,
        "latencyMs": 4.8,
        "trackingErr": 0.011
      },
      {
        "t": 1.5,
        "torquePct": 37,
        "velPct": 74,
        "latencyMs": 4.9,
        "trackingErr": 0.012
      },
      {
        "t": 1.55,
        "torquePct": 36,
        "velPct": 74,
        "latencyMs": 4.9,
        "trackingErr": 0.011
      },
      {
        "t": 1.6,
        "torquePct": 36,
        "velPct": 74,
        "latencyMs": 4.4,
        "trackingErr": 0.012
      },
      {
        "t": 1.65,
        "torquePct": 36,
        "velPct": 75,
        "latencyMs": 4.9,
        "trackingErr": 0.011
      },
      {
        "t": 1.7,
        "torquePct": 44,
        "velPct": 78,
        "latencyMs": 5,
        "trackingErr": 0.015
      },
      {
        "t": 1.75,
        "torquePct": 50,
        "velPct": 77,
        "latencyMs": 5.1,
        "trackingErr": 0.017
      },
      {
        "t": 1.8,
        "torquePct": 54,
        "velPct": 74,
        "latencyMs": 4.5,
        "trackingErr": 0.02
      },
      {
        "t": 1.85,
        "torquePct": 58,
        "velPct": 73,
        "latencyMs": 5.5,
        "trackingErr": 0.021
      },
      {
        "t": 1.9,
        "torquePct": 62,
        "velPct": 69,
        "latencyMs": 5.2,
        "trackingErr": 0.023
      },
      {
        "t": 1.95,
        "torquePct": 62,
        "velPct": 65,
        "latencyMs": 5.6,
        "trackingErr": 0.022
      },
      {
        "t": 2,
        "torquePct": 62,
        "velPct": 62,
        "latencyMs": 5.3,
        "trackingErr": 0.022
      },
      {
        "t": 2.05,
        "torquePct": 59,
        "velPct": 59,
        "latencyMs": 4.4,
        "trackingErr": 0.021
      },
      {
        "t": 2.1,
        "torquePct": 55,
        "velPct": 57,
        "latencyMs": 4.7,
        "trackingErr": 0.019
      },
      {
        "t": 2.15,
        "torquePct": 50,
        "velPct": 56,
        "latencyMs": 5.5,
        "trackingErr": 0.017
      },
      {
        "t": 2.2,
        "torquePct": 45,
        "velPct": 55,
        "latencyMs": 6,
        "trackingErr": 0.014
      },
      {
        "t": 2.25,
        "torquePct": 49,
        "velPct": 55,
        "latencyMs": 5.4,
        "trackingErr": 0.016
      },
      {
        "t": 2.3,
        "torquePct": 55,
        "velPct": 56,
        "latencyMs": 4.7,
        "trackingErr": 0.02
      },
      {
        "t": 2.35,
        "torquePct": 59,
        "velPct": 60,
        "latencyMs": 5.6,
        "trackingErr": 0.021
      },
      {
        "t": 2.4,
        "torquePct": 61,
        "velPct": 64,
        "latencyMs": 5.6,
        "trackingErr": 0.022
      },
      {
        "t": 2.45,
        "torquePct": 63,
        "velPct": 67,
        "latencyMs": 5.5,
        "trackingErr": 0.024
      },
      {
        "t": 2.5,
        "torquePct": 60,
        "velPct": 69,
        "latencyMs": 5.8,
        "trackingErr": 0.023
      },
      {
        "t": 2.55,
        "torquePct": 59,
        "velPct": 72,
        "latencyMs": 4.5,
        "trackingErr": 0.022
      },
      {
        "t": 2.6,
        "torquePct": 55,
        "velPct": 75,
        "latencyMs": 4.7,
        "trackingErr": 0.02
      },
      {
        "t": 2.65,
        "torquePct": 50,
        "velPct": 76,
        "latencyMs": 4.8,
        "trackingErr": 0.016
      },
      {
        "t": 2.7,
        "torquePct": 44,
        "velPct": 77,
        "latencyMs": 5.1,
        "trackingErr": 0.014
      },
      {
        "t": 2.75,
        "torquePct": 51,
        "velPct": 72,
        "latencyMs": 4.7,
        "trackingErr": 0.02
      },
      {
        "t": 2.8,
        "torquePct": 48,
        "velPct": 66,
        "latencyMs": 4.5,
        "trackingErr": 0.017
      },
      {
        "t": 2.85,
        "torquePct": 45,
        "velPct": 61,
        "latencyMs": 4.7,
        "trackingErr": 0.015
      },
      {
        "t": 2.9,
        "torquePct": 42,
        "velPct": 55,
        "latencyMs": 4.6,
        "trackingErr": 0.013
      },
      {
        "t": 2.95,
        "torquePct": 39,
        "velPct": 50,
        "latencyMs": 4.3,
        "trackingErr": 0.012
      },
      {
        "t": 3,
        "torquePct": 36,
        "velPct": 45,
        "latencyMs": 4.2,
        "trackingErr": 0.01
      },
      {
        "t": 3.05,
        "torquePct": 34,
        "velPct": 40,
        "latencyMs": 4.2,
        "trackingErr": 0.009
      },
      {
        "t": 3.1,
        "torquePct": 31,
        "velPct": 35,
        "latencyMs": 4.6,
        "trackingErr": 0.008
      },
      {
        "t": 3.15,
        "torquePct": 29,
        "velPct": 31,
        "latencyMs": 4.4,
        "trackingErr": 0.007
      },
      {
        "t": 3.2,
        "torquePct": 28,
        "velPct": 26,
        "latencyMs": 4.5,
        "trackingErr": 0.007
      },
      {
        "t": 3.25,
        "torquePct": 25,
        "velPct": 22,
        "latencyMs": 4.6,
        "trackingErr": 0.006
      },
      {
        "t": 3.3,
        "torquePct": 24,
        "velPct": 18,
        "latencyMs": 4.3,
        "trackingErr": 0.005
      },
      {
        "t": 3.35,
        "torquePct": 22,
        "velPct": 15,
        "latencyMs": 4.3,
        "trackingErr": 0.006
      },
      {
        "t": 3.4,
        "torquePct": 21,
        "velPct": 10,
        "latencyMs": 4.1,
        "trackingErr": 0.005
      },
      {
        "t": 3.45,
        "torquePct": 19,
        "velPct": 7,
        "latencyMs": 4,
        "trackingErr": 0.004
      },
      {
        "t": 3.5,
        "torquePct": 16,
        "velPct": 3,
        "latencyMs": 4,
        "trackingErr": 0.004
      },
      {
        "t": 3.55,
        "torquePct": 16,
        "velPct": 0,
        "latencyMs": 4.4,
        "trackingErr": 0.004
      }
    ],
    "faultInjection": {
      "label": "Caster Jam & LiDAR Odometry Dropout",
      "description": "Simulates debris-induced caster drag torque step and Nav2 costmap stall during obstacle avoidance S-turn (t=1.75s-2.30s).",
      "startIdx": 35,
      "endIdx": 46,
      "drPenaltyPct": 25,
      "recoveryPenaltyMs": 130,
      "deltas": [
        {
          "torquePct": 24,
          "velPct": 11,
          "latencyMs": 6.2,
          "trackingErr": 0.022
        },
        {
          "torquePct": 31,
          "velPct": 16,
          "latencyMs": 9.8,
          "trackingErr": 0.041
        },
        {
          "torquePct": 35,
          "velPct": 21,
          "latencyMs": 12.4,
          "trackingErr": 0.056
        },
        {
          "torquePct": 36,
          "velPct": 24,
          "latencyMs": 13.1,
          "trackingErr": 0.061
        },
        {
          "torquePct": 33,
          "velPct": 20,
          "latencyMs": 11.2,
          "trackingErr": 0.052
        },
        {
          "torquePct": 28,
          "velPct": 17,
          "latencyMs": 9.1,
          "trackingErr": 0.042
        },
        {
          "torquePct": 23,
          "velPct": 14,
          "latencyMs": 7.3,
          "trackingErr": 0.033
        },
        {
          "torquePct": 18,
          "velPct": 11,
          "latencyMs": 5.6,
          "trackingErr": 0.025
        },
        {
          "torquePct": 14,
          "velPct": 8,
          "latencyMs": 4.1,
          "trackingErr": 0.018
        },
        {
          "torquePct": 10,
          "velPct": 6,
          "latencyMs": 2.8,
          "trackingErr": 0.012
        },
        {
          "torquePct": 6,
          "velPct": 4,
          "latencyMs": 1.7,
          "trackingErr": 0.007
        },
        {
          "torquePct": 3,
          "velPct": 2,
          "latencyMs": 0.8,
          "trackingErr": 0.004
        }
      ]
    }
  }
};

  global.SIMGATE_PROFILES = SIMGATE_PROFILES;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = SIMGATE_PROFILES;
  }
})(typeof window !== "undefined" ? window : globalThis);
