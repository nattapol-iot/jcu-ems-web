const ps = 'mixed'
const ms = [
  {
    id: 'mixed',
    sc: {
      temp: {
        'TH-105': 35.6,
        'TH-112': 31.2,
      },
      rh: {
        'TH-203': 63,
      },
      alarm: {
        'AL-N2': true,
      },
      util: {
        'CMP-02': {
          state: 'fault',
          code: 'SIM-A31',
          kw: 0,
        },
      },
      acFault: {
        'AC-209': 'SIM-E01',
      },
      fire: {
        'FZ-2': 'trouble',
      },
      mach: {
        'FM-6': 'alarm',
      },
      offline: {
        'AC-203': 25,
      },
      staleData: {
        'TH-104': 4,
      },
    },
    behavior: 'success',
    since: {
      'AL-N2': 47,
      'CMP-02': 22,
      'AC-209': 96,
      'FZ-2': 9,
      'FM-6': 14,
    },
    acked: {
      'AL-N2': {
        by: 'operator',
        afterMin: 3,
      },
      'AC-209': {
        by: 'somchai',
        afterMin: 6,
      },
      'TH-105': {
        by: 'operator',
        afterMin: 4,
      },
    },
    go: {
      path: '/monitoring/overview',
    },
  },
  {
    id: 'normal',
    sc: {},
    behavior: 'success',
    go: {
      path: '/monitoring/overview',
    },
  },
  {
    id: 'hightemp',
    sc: {
      temp: {
        'TH-105': 35.6,
        'TH-112': 31.2,
      },
      rh: {
        'TH-203': 63,
      },
    },
    go: {
      path: '/monitoring/floor-plan',
      floor: 'F1',
    },
  },
  {
    id: 'tbalarm',
    sc: {
      alarm: {
        'AL-N2': true,
        'AL-WWT': true,
      },
      util: {
        'CMP-02': {
          state: 'fault',
          code: 'SIM-A31',
          kw: 0,
        },
      },
    },
    go: {
      path: '/monitoring/floor-plan',
      floor: 'F1',
    },
  },
  {
    id: 'pmgap',
    sc: {
      pmGap: {
        meter: 'DPM-01',
        startH: 4,
        endH: 1,
      },
    },
    go: {
      path: '/analytics/power-meter',
    },
  },
  {
    id: 'fire',
    sc: {
      fire: {
        'FZ-6': 'fire',
      },
    },
    go: {
      path: '/monitoring/floor-plan-3d',
    },
  },
  {
    id: 'offline',
    sc: {
      offline: {
        'AC-203': 25,
        'TH-109': 25,
      },
    },
    go: {
      path: '/monitoring/floor-plan',
      floor: 'F2',
    },
  },
  {
    id: 'pathdown',
    sc: {
      pathDown: {
        DIII: 8,
      },
    },
    go: {
      path: '/monitoring/network',
    },
  },
  {
    id: 'stale',
    sc: {
      staleData: {
        'DPM-03': 4,
        'TH-104': 4,
        'AC-105': 4,
      },
    },
    go: {
      path: '/monitoring/overview',
    },
  },
  {
    id: 'reconnect',
    sc: {
      reconnectFromMin: 6,
    },
    go: {
      path: '/monitoring/overview',
    },
  },
  {
    id: 'gwdown',
    sc: {
      gatewayDownMin: 6,
    },
    go: {
      path: '/monitoring/overview',
    },
  },
  {
    id: 'cmdok',
    sc: {},
    behavior: 'success',
    go: {
      path: '/monitoring/floor-plan',
      floor: 'F2',
      device: 'AC-201',
    },
  },
  {
    id: 'cmdtimeout',
    sc: {},
    behavior: 'timeout',
    go: {
      path: '/monitoring/floor-plan',
      floor: 'F2',
      device: 'AC-201',
    },
  },
  {
    id: 'grouppartial',
    sc: {},
    behavior: 'partial',
    go: {
      group: 'F2',
    },
  },
]
const demos = [
  {
    id: 'qaHumidity',
    sc: { rh: { 'TH-203': 74, 'TH-204': 71 } },
    go: { path: '/monitoring/floor-plan', floor: 'F2' },
  },
  {
    id: 'qaCooling',
    sc: { temp: { 'TH-203': 33 }, acFault: { 'AC-206': 'SIM-E01' } },
    go: { path: '/monitoring/floor-plan', floor: 'F2' },
  },
  {
    id: 'lineFault',
    sc: { mach: { 'FM-2': 'alarm', 'FM-6': 'alarm' } },
    go: { path: '/monitoring/floor-plan', floor: 'F1' },
  },
  {
    id: 'coolingWater',
    sc: { alarm: { 'AL-PCW': true }, util: { 'CHL-01': { state: 'fault', code: 'SIM-C01', kw: 0 } } },
    go: { path: '/monitoring/alarm-center' },
  },
  {
    id: 'meterQuality',
    sc: { offline: { 'DPM-02': 18 }, staleData: { 'DPM-03': 6 } },
    go: { path: '/monitoring/equipment' },
  },
  {
    id: 'officeAc',
    sc: { offline: { 'AC-203': 12 }, acFault: { 'AC-201': 'SIM-E01' } },
    go: { path: '/monitoring/floor-plan', floor: 'F2' },
  },
  {
    id: 'cmdfailed',
    sc: {},
    behavior: 'failed',
    go: { path: '/monitoring/floor-plan', floor: 'F2', device: 'AC-201' },
  },
  {
    id: 'triage',
    sc: { alarm: { 'AL-N2': true, 'AL-WWT': true }, rh: { 'TH-203': 63 }, mach: { 'FM-3': 'alarm' } },
    go: { path: '/monitoring/alarm-center' },
  },
  {
    id: 'repeatAlarm',
    sc: { rh: { 'TH-203': 74 }, acFault: { 'AC-206': 'SIM-E01' } },
    go: { path: '/monitoring/alarm-center?tab=trends' },
  },
]
ms.push(...demos)
export { ms, ps, demos }
