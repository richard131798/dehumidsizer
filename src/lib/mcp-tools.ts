import type { McpToolDef } from '@mf/core/mcp';
import {
  DEHUMIDIFIERS,
  calculateDehumidifierSizing,
  getModelById,
  type DampnessLevel,
  type DrainageMode,
} from '../data/dehumidifiers';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  'Calculate the exact 2019 DOE dehumidifier pint capacity for a 1,500 sq ft damp basement at 55°F',
  'Compare Midea Cube 50-Pint vs Frigidaire 50-Pint Pump (FFAP5034W1) on IEF, noise, and pump lift',
  'Find the best crawlspace dehumidifier with 33°F hot-gas defrost',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_dehumidifier_pints',
    description:
      'Calculate recommended 2019 DOE pints/day, legacy pre-2019 AHAM equivalent pints, cold-basement derating multiplier (<60°F), monthly electricity cost, and top-matched dehumidifier model for a basement, crawlspace, or whole-home space.',
    inputSchema: {
      type: 'object',
      properties: {
        sqft: {
          type: 'number',
          description: 'Floor area in square feet (300 to 4500).',
        },
        ceilingFt: {
          type: 'number',
          description: 'Ceiling height in feet (7 to 12, default 8).',
        },
        dampness: {
          type: 'string',
          enum: ['moderate', 'very', 'wet', 'extreme'],
          description:
            'Dampness severity: moderate (55-65% RH), very (65-75% RH), wet (75-85% RH), extreme (>85% RH).',
        },
        tempF: {
          type: 'number',
          description: 'Ambient space temperature in °F (45 to 80, default 62). Below 60°F flags low-temp defrost need.',
        },
        drainage: {
          type: 'string',
          enum: ['bucket', 'gravity', 'pump'],
          description: 'Preferred condensate drainage method: bucket, gravity hose, or built-in pump.',
        },
        kwhRate: {
          type: 'number',
          description: 'Local electricity rate in USD per kWh (0.10 to 0.45, default 0.17).',
        },
      },
      required: ['sqft', 'dampness'],
    },
    async execute(args: Record<string, unknown>) {
      const res = calculateDehumidifierSizing({
        sqft: Number(args.sqft) || 1500,
        ceilingFt: Number(args.ceilingFt) || 8,
        dampness: (String(args.dampness || 'very') as DampnessLevel),
        tempF: Number(args.tempF) || 62,
        drainage: (String(args.drainage || 'gravity') as DrainageMode),
        kwhRate: Number(args.kwhRate) || 0.17,
      });

      return {
        input: res.input,
        volumeCuFt: res.volumeCuFt,
        recommendedDoePints: res.recommendedDoePints,
        legacyPre2019Pints: res.legacyPre2019Pints,
        coldDerateMultiplier: res.coldDerateMultiplier,
        lowTempWarning: res.lowTempWarning,
        desiccantAdvisory: res.desiccantAdvisory,
        recommendedClass: res.recommendedClass,
        topMatch: {
          id: res.topMatch.id,
          name: res.topMatch.name,
          doePints: res.topMatch.doePints,
          ief: res.topMatch.ief,
          minTempF: res.topMatch.minTempF,
          pumpLiftFt: res.topMatch.pumpLiftFt,
          noiseDba: res.topMatch.noiseDba,
          watts: res.topMatch.watts,
          priceTier: res.topMatch.priceTier,
        },
        runnerUp: {
          id: res.runnerUp.id,
          name: res.runnerUp.name,
          doePints: res.runnerUp.doePints,
          ief: res.runnerUp.ief,
        },
        estimatedMonthlyKwh: res.estimatedMonthlyKwh,
        estimatedMonthlyCostUsd: res.estimatedMonthlyCostUsd,
        calculatorUrl: `https://dehumidsizer.com/?sqft=${res.input.sqft}&ceiling=${res.input.ceilingFt}&damp=${res.input.dampness}&temp=${res.input.tempF}&drain=${res.input.drainage}`,
      };
    },
  },
  {
    name: 'compare_dehumidifier_models',
    description:
      'Compare two verified 2026 DOE-rated dehumidifier models side-by-side on 2019 DOE pints, legacy equivalent pints, IEF (L/kWh), min operating temp, pump lift, noise (dBA), wattage, and best-fit scenario. Omit model IDs to list all 10 available models.',
    inputSchema: {
      type: 'object',
      properties: {
        modelA: {
          type: 'string',
          description:
            'First model ID (e.g. midea-cube-50, frigidaire-ffap5034w1, alorair-sentinel-hd55, aprilaire-e080, santa-fe-compact70).',
        },
        modelB: {
          type: 'string',
          description: 'Second model ID to compare against modelA.',
        },
      },
    },
    async execute(args: Record<string, unknown>) {
      const aId = String(args.modelA || '').trim();
      const bId = String(args.modelB || '').trim();
      if (!aId && !bId) {
        return {
          availableModels: DEHUMIDIFIERS.map((m) => ({
            id: m.id,
            name: m.name,
            unitClass: m.unitClass,
            doePints: m.doePints,
            ief: m.ief,
            minTempF: m.minTempF,
            pumpLiftFt: m.pumpLiftFt,
            noiseDba: m.noiseDba,
          })),
          compareDirectoryUrl: 'https://dehumidsizer.com/compare/',
        };
      }
      const mA = getModelById(aId) || DEHUMIDIFIERS[0];
      const mB = getModelById(bId) || DEHUMIDIFIERS[2];
      return {
        modelA: mA,
        modelB: mB,
        deltas: {
          doePintsDiff: mA.doePints - mB.doePints,
          iefDiff: Number((mA.ief - mB.ief).toFixed(2)),
          noiseDbaDiff: mA.noiseDba - mB.noiseDba,
          wattsDiff: mA.watts - mB.watts,
          pumpLiftDiffFt: mA.pumpLiftFt - mB.pumpLiftFt,
        },
        compareDirectoryUrl: 'https://dehumidsizer.com/compare/',
      };
    },
  },
];
