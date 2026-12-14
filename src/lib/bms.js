const e = {
  id: 'JCU',
  name: 'JCU Factory',
  note: '2-storey factory building 103 × 63.5 m (Grid 1–9 / A–H)',
  project: 'PJ260000',
  drawings: 'S002, S003, S004, S009, S010',
}
const t = 8.4
const n = 13
const r = 4
const i = {
  w: 1000,
  h: 640,
  K: t,
  OX: n,
  OY: r,
}
const a = (e) => Math.round(e * 10) / 10
const o = (e, i) => [a((e + n) * t), a((i + r) * t)]
const s = (e) => [...o(e[0], e[1]), a(e[2] * t), a(e[3] * t)]
const c = [
  {
    id: 'F1',
    name: '1F',
    order: 1,
    elev: 0,
    drawing: 'S009 / S003',
  },
  {
    id: 'F2',
    name: '2F',
    order: 2,
    elev: 5,
    drawing: 'S010 / S004',
  },
]
const l = (e) => (e.startsWith('2F') ? 'F2' : 'F1')
const u = (e, t, n, r, i = {}) => ({
  id: e,
  floorId: t,
  name: n,
  m: r,
  rect: s(r),
  kind: i.kind ?? 'room',
  h3d: i.h3d ?? (t === 'F1' ? 4.2 : 3.6),
  key: !!i.key,
  sys: i.sys ?? '',
})
const d = [
  u('1F-REC', 'F1', 'Reception / Entrance Hall', [0, 7.5, 13, 8.5], {
    key: true,
  }),
  u('1F-MTG', 'F1', 'Meeting Room 1', [13, 7.5, 13, 8.5]),
  u('1F-PDEQ', 'F1', 'PD Equipment / Equipment Storage', [26, 7.5, 16, 8.5], {
    kind: 'storage',
  }),
  u('1F-PUMP', 'F1', 'Pump Room', [42, 7.5, 9, 8.5], {
    key: true,
    sys: 'water',
  }),
  u('1F-CONF', 'F1', 'Conference Room', [0, 16, 12, 9]),
  u('1F-CAN', 'F1', 'Canteen', [0, 25, 12, 10]),
  u('1F-SUP', 'F1', 'First Aid / Locker / Pantry', [12, 16, 8, 19]),
  u('1F-PROD', 'F1', 'Production Area (Filling FM-1~8)', [20, 17, 38, 31], {
    kind: 'process',
    key: true,
    h3d: 5,
  }),
  u('1F-PILOT', 'F1', 'Pilot Plant / Plasma', [0, 35, 20, 12], {
    kind: 'process',
  }),
  u('1F-WSHOP', 'F1', 'Workshop / Meeting · WC (Pilot)', [-12, 40, 12, 23.5]),
  u('1F-STO2', 'F1', 'Storage 2', [0, 47, 20, 9], {
    kind: 'storage',
  }),
  u('1F-MECH', 'F1', 'Mechanical Room', [0, 56, 7, 7.5]),
  u('1F-ELEC', 'F1', 'Electrical Room (MDB)', [7, 56, 13, 7.5], {
    key: true,
    sys: 'power',
  }),
  u('1F-WASTE', 'F1', 'Waste Storage 1–3', [20, 48, 7, 15.5], {
    kind: 'storage',
  }),
  u('1F-WWT', 'F1', 'Waste Water Treatment', [27, 48, 11, 15.5], {
    kind: 'process',
    key: true,
    sys: 'water',
  }),
  u('1F-PW', 'F1', 'Pure Water Treatment', [38, 48, 8, 15.5], {
    kind: 'process',
    key: true,
    sys: 'water',
  }),
  u('1F-PAL', 'F1', 'Palletizer / Dispatch', [46, 48, 12, 15.5], {
    kind: 'process',
  }),
  u('1F-RAW', 'F1', 'Raw Material Storage (270 pallets)', [58, 7.5, 33, 17.5], {
    kind: 'storage',
    key: true,
    h3d: 9,
  }),
  u('1F-SHIP', 'F1', 'Shipping Room / Corridor', [58, 25, 33, 9.5], {
    kind: 'storage',
    h3d: 9,
  }),
  u('1F-PST', 'F1', 'Product Storage (664 pallets)', [58, 34.5, 33, 29], {
    kind: 'storage',
    key: true,
    h3d: 9,
  }),
  u('1F-EAST', 'F1', 'Raw Material Registration / Dock', [91, 7.5, 12, 27], {
    kind: 'storage',
    h3d: 9,
  }),
  u('1F-N2', 'F1', 'N2 Cylinder Room', [91, 34.5, 12, 6], {
    kind: 'storage',
    h3d: 6,
  }),
  u('1F-HAZ3', 'F1', 'Hazardous Material Store 3', [91, 40.5, 12, 7], {
    kind: 'storage',
    key: true,
    h3d: 6,
  }),
  u('1F-HAZ1', 'F1', 'Hazardous Material Store 1', [91, 47.5, 12, 7], {
    kind: 'storage',
    key: true,
    h3d: 6,
  }),
  u('1F-HAZ2', 'F1', 'Hazardous Material Store 2', [91, 54.5, 12, 9], {
    kind: 'storage',
    key: true,
    h3d: 6,
  }),
  u('1F-YARD', 'F1', 'Utility Yard (outdoor, north side)', [26, -3, 77, 10.5], {
    kind: 'outdoor',
    key: true,
    sys: 'utility',
    h3d: 0.3,
  }),
  u('1F-TR', 'F1', 'Transformer Yard', [8, 64.5, 12, 6.5], {
    kind: 'outdoor',
    sys: 'power',
    h3d: 0.3,
  }),
  u('2F-VP', 'F2', 'VP Room / Storage 3', [0, 7.5, 10, 8]),
  u('2F-MTG3', 'F2', 'Meeting Room 3', [10, 7.5, 8, 8]),
  u('2F-SAMP', 'F2', 'Sample Stock Room', [20, 7.5, 7, 8], {
    kind: 'storage',
  }),
  u('2F-QA', 'F2', 'QA Room', [27, 7.5, 13, 8], {
    key: true,
  }),
  u('2F-GEN', 'F2', 'Room 2F (name TBC)', [40, 7.5, 18, 8]),
  u('2F-OFF', 'F2', 'Office 2F', [0, 15.5, 14, 14.5], {
    key: true,
  }),
  u('2F-PAN', 'F2', 'Pantry / Toilet 2F', [14, 15.5, 6, 14.5]),
  u('2F-CVS', 'F2', 'CVS Area', [0, 30, 7, 7]),
  u('2F-SRV', 'F2', 'Server Room (F2R1)', [7, 30, 7, 7], {
    key: true,
  }),
  u('2F-MTG2', 'F2', 'Meeting Room 2', [14, 30, 6, 7]),
  u('2F-LAB', 'F2', 'Laboratory', [0, 37, 14, 10], {
    key: true,
  }),
  u('2F-CHEM', 'F2', 'Chemical Storage', [14, 37, 6, 10], {
    kind: 'storage',
  }),
  u('2F-PREC1', 'F2', 'Precision Room 1', [0, 47, 7, 8]),
  u('2F-PREC2', 'F2', 'Precision Room 2', [7, 47, 7, 8]),
  u('2F-STO4', 'F2', 'Storage 4', [14, 47, 6, 8], {
    kind: 'storage',
  }),
  u('2F-SCR', 'F2', 'Scrubber Area', [0, 55, 20, 8.5], {
    kind: 'process',
    key: true,
  }),
  u('2F-PROC', 'F2', 'Processing Room (Fixed Tank ×12)', [20, 17.5, 38, 27.5], {
    kind: 'process',
    key: true,
    h3d: 4.5,
  }),
  u('2F-ROOF', 'F2', 'Warehouse Roof — Solar PV', [58, 7.5, 45, 56], {
    kind: 'roof',
    sys: 'utility',
    h3d: 0.2,
  }),
]
const f = (e, t, n = '') => ({
  kind: e,
  m: t,
  rect: s(t),
  label: n,
})
const p = [10, 12, 18.5, 20.5].map((e) => f('shelf', [61, e, 26, 1.2]))
const m = [37, 39, 44.5, 46.5, 52, 54, 60].map((e) => f('shelf', [61, e, 23, 1.2]))
const ee = {
  F1: [
    f('outline', [-12, 7.5, 115, 56]),
    f('corridor', [20, 15.8, 38, 1.2], 'Visitor Corridor 1'),
    f('corridor', [32, 63.5, 10, 3.5], 'Drain Tank Room'),
    ...p,
    ...m,
    f('rack', [12.4, 31.6, 1, 1], 'F1R1 (OA)'),
    f('rack', [37.7, 15.7, 1, 1], 'F1R2 (OA)'),
    f('rack', [88.3, 27.9, 1, 1], 'F1R3 (OA)'),
  ],
  F2: [
    f('outline', [0, 7.5, 103, 56]),
    f('corridor', [20, 15.5, 38, 2], 'Visitor Corridor 2 · Cable ladder FL+4.6'),
    f('void', [20, 45, 38, 18.5], 'Open to 1F (double height)'),
    f('rack', [10.2, 34.7, 1, 1], 'F2R1 (OA core)'),
    f('rack', [41.3, 16.5, 1, 1], 'F2R2 (OA)'),
  ],
}
const h = [
  {
    id: 'OA',
    name: 'EMS server PEGASUS ↔ SB OA network',
    short: 'EMS network',
    protocol: 'Ethernet (VLAN TBD)',
    parent: null,
    location: 'Server room 2F · racks F1R1 / F1R2 / F2R1 / F2R2',
    note: 'Network by others (JCU / SB Telecom)',
  },
  {
    id: 'PLC',
    name: 'BMS panel — KEYENCE KV-8000',
    short: 'KV-8000',
    protocol: 'KV-XLE02 ETH-1 (EMS) / ETH-2 (PMS)',
    parent: 'OA',
    location: 'BMS (JCU) panel, Server room 2F',
  },
  {
    id: 'PUC',
    name: 'TB-2F PUC Module (Alarm Monitoring Panel)',
    short: 'PUC Module',
    protocol: 'BACnet/IP',
    parent: 'PLC',
    location: 'Alarm Monitoring Panel 2F',
    note: 'Dry contacts from TB-1…TB-6 and the FCP relay module',
  },
  {
    id: 'DIII',
    name: 'Daikin DMS502B51 + DAM411B51 (BACnet/IP)',
    short: 'Daikin BACnet',
    protocol: 'BACnet/IP (EMS server = client)',
    parent: 'OA',
    location: 'BMS (JCU) panel, Server room 2F',
  },
  {
    id: 'EDGE',
    name: 'Edge Control Gateway (DPM ×28)',
    short: 'Edge Gateway',
    protocol: 'Modbus RTU → IP',
    parent: 'PLC',
    location: 'Electrical Room (TBC)',
  },
  {
    id: 'GW40',
    name: 'Atlas Copco Gateway 4.0 (Compressor + Chiller)',
    short: 'Gateway 4.0',
    protocol: 'RS485 → EtherNet/IP',
    parent: 'OA',
    location: 'Near F1R2',
  },
  {
    id: 'CONV',
    name: 'JB-F1R3 / JB-F2R2 converter — T&H sensors (RS-485 Loop 1–3)',
    short: 'Converter',
    protocol: 'RS-485 → Ethernet',
    parent: 'OA',
    location: 'Next to DA rack',
  },
  {
    id: 'PMS',
    name: 'PMS Network (VLAN TBD)',
    short: 'PMS VLAN',
    protocol: 'SLMP / KV-8000',
    parent: 'PLC',
    location: 'DA racks F1R2 / F2R2',
  },
]
const g = {
  storage: {
    warnHi: 30,
    alarmHi: 35,
    warnLo: 15,
    alarmLo: 10,
    rhWarnHi: 70,
    rhAlarmHi: 80,
  },
  hazard: {
    warnHi: 30,
    alarmHi: 33,
    warnLo: 15,
    alarmLo: 10,
    rhWarnHi: 70,
    rhAlarmHi: 80,
  },
  process: {
    warnHi: 30,
    alarmHi: 34,
    warnLo: 16,
    alarmLo: 12,
    rhWarnHi: 75,
    rhAlarmHi: 85,
  },
  lab: {
    warnHi: 25,
    alarmHi: 27,
    warnLo: 18,
    alarmLo: 16,
    rhWarnHi: 60,
    rhAlarmHi: 65,
  },
}
const _ = []
const v = (e) =>
  _.push({
    ...e,
    pos: o(e.posM[0], e.posM[1]),
  })
for (let [e, t, n, r, i, a, o, s] of [
  ['TH-101', 'T&H Product Storage NW', '1F-PST', [60.6, 37.2], 'storage', 27.2, 'L2'],
  ['TH-102', 'T&H Product Storage W', '1F-PST', [60.6, 48.3], 'storage', 27.5, 'L2'],
  ['TH-103', 'T&H Product Storage SW', '1F-PST', [60.6, 59.6], 'storage', 27.8, 'L2'],
  ['TH-104', 'T&H Product Storage NE', '1F-PST', [88.6, 37.2], 'storage', 27.3, 'L2'],
  ['TH-105', 'T&H Product Storage E', '1F-PST', [88.6, 48.3], 'storage', 27.6, 'L2'],
  ['TH-106', 'T&H Product Storage SE', '1F-PST', [88.6, 59.6], 'storage', 28, 'L2'],
  ['TH-107', 'T&H Raw Material W', '1F-RAW', [60.6, 17.2], 'storage', 27.6, 'L1'],
  ['TH-108', 'T&H Raw Material E', '1F-RAW', [88.6, 18.1], 'storage', 27.9, 'L1'],
  ['TH-109', 'T&H Production N', '1F-PROD', [37.9, 18.6], 'process', 27.2, 'L1'],
  ['TH-110', 'T&H Production S', '1F-PROD', [37.9, 45.3], 'process', 27.6, 'L1'],
  ['TH-111', 'T&H Hazardous Store 3 (Ex)', '1F-HAZ3', [97, 43.5], 'hazard', 27.3, 'L2', true],
  ['TH-112', 'T&H Hazardous Store 1 (Ex)', '1F-HAZ1', [97, 50.5], 'hazard', 27.5, 'L2', true],
  ['TH-113', 'T&H Hazardous Store 2 (Ex)', '1F-HAZ2', [97, 58.5], 'hazard', 27.2, 'L2', true],
  ['TH-201', 'T&H Processing Room N', '2F-PROC', [37.8, 19.6], 'process', 27.8, 'L3'],
  ['TH-202', 'T&H Processing Room S', '2F-PROC', [37.8, 43.4], 'process', 28.1, 'L3'],
  ['TH-203', 'T&H QA Room', '2F-QA', [33.1, 12.4], 'lab', 23.4, 'L3'],
  ['TH-204', 'T&H Sample Stock Room', '2F-SAMP', [24.3, 12.4], 'lab', 23.9, 'L3'],
])
  v({
    id: e,
    type: 'temp',
    name: t,
    floorId: l(n),
    areaId: n,
    posM: r,
    via: 'CONV',
    loop: o,
    ex: !!s,
    thresholds: {
      ...g[i],
    },
    sim: {
      base: a,
      rh: i === 'lab' ? 52 : 63,
    },
  })
for (let [e, t, n, r, i, a, o] of [
  ['DPM-01', 'Main Incomer MDB (TR)', '1F-ELEC', [10, 59], 'main', 'Whole factory (utility supply)'],
  ['DPM-02', 'Air Compressor 1 (SF 8+)', '1F-YARD', [57, 3.5], 'comp1', 'Air compressor 1'],
  ['DPM-03', 'Air Compressor 2 (SF 11+)', '1F-YARD', [63, 3.5], 'comp2', 'Air compressor 2'],
  ['DPM-04', 'Chiller AMPC 30', '1F-YARD', [50.5, 3.5], 'chiller', 'Chiller + CHW pump'],
  ['DPM-05', 'PCW Pump', '1F-PUMP', [48.5, 10], 'pcw', 'Process cooling water'],
  ['DPM-06', 'HVAC 1F (Daikin)', '1F-YARD', [32, 3.5], 'hvacF1', 'All air conditioners 1F'],
  ['DPM-07', 'HVAC 2F (Daikin)', '1F-YARD', [38, 3.5], 'hvacF2', 'All air conditioners 2F'],
  ['DPM-08', 'Filling Machines FM-1~8', '1F-PROD', [24, 22], 'fill', 'Filling machine ×8'],
  ['DPM-09', 'Filling & Conveyor Panel', '1F-PROD', [24, 30], 'conv', 'Conveyor + KV-8000 panel'],
  ['DPM-10', 'Palletizer', '1F-PAL', [55, 52], 'pal', 'Palletizer'],
  [
    'DPM-11',
    'Fixed Tank / Processing 2F',
    '2F-PROC',
    [24, 22],
    'tank',
    'Fixed tank ×12 (agitator, load cell)',
  ],
  ['DPM-12', 'Scrubber ×3', '2F-SCR', [18, 61], 'scr', 'Scrubber 1–3'],
  ['DPM-13', 'Pure Water Treatment', '1F-PW', [44.5, 51], 'pw', 'Pure water plant'],
  ['DPM-14', 'Waste Water Treatment', '1F-WWT', [29, 51], 'ww', 'Waste water plant'],
  ['DPM-15', 'Pump Room (BT/JP/SWP)', '1F-PUMP', [44, 13.5], 'pump', 'Booster / jockey / sump pumps'],
  ['DPM-16', 'Lighting & Socket 1F Office', '1F-REC', [11, 14], 'lp1', 'Lighting / sockets, 1F office'],
  ['DPM-17', 'Lighting & Socket 2F Office', '2F-OFF', [12.5, 28], 'lp2', 'Lighting / sockets, 2F office'],
  ['DPM-18', 'Lighting Raw Material Storage', '1F-RAW', [75, 9.5], 'lraw', 'Lighting, raw material storage'],
  ['DPM-19', 'Lighting Product Storage', '1F-PST', [75, 62], 'lpst', 'Lighting, product storage'],
  ['DPM-20', 'Shipping / Auto Wrapper / Dock', '1F-SHIP', [86, 29.5], 'ship', 'Auto wrapper, dock leveller'],
  ['DPM-21', 'Server Room UPS', '2F-SRV', [12.5, 35.5], 'srv', 'Server room UPS (1-phase)', 1],
  ['DPM-22', 'Laboratory', '2F-LAB', [12.5, 45.5], 'lab', 'Laboratory'],
  ['DPM-23', 'QA / Precision Rooms', '2F-QA', [38.5, 14], 'qa', 'QA + Precision rooms'],
  ['DPM-24', 'Pilot Plant / Plasma', '1F-PILOT', [18, 45.5], 'pilot', 'Pilot plant'],
  ['DPM-25', 'Workshop', '1F-WSHOP', [-2, 61.5], 'wsh', 'Workshop'],
  ['DPM-26', 'Canteen / Kitchen', '1F-CAN', [10.5, 33.5], 'can', 'Canteen'],
  [
    'DPM-27',
    'Hazardous Stores Exhaust',
    '1F-HAZ1',
    [101.5, 49],
    'haz',
    'Exhaust fans + lighting, hazardous stores',
  ],
  ['DPM-28', 'Exterior Lighting / Misc', '1F-YARD', [100, 4.5], 'ext', 'Exterior lighting / misc.'],
]) {
  const s = i === 'main'
  v({
    id: e,
    type: 'pm',
    name: t,
    floorId: l(n),
    areaId: n,
    posM: r,
    via: 'EDGE',
    meter: {
      role: s ? 'main' : 'sub',
      parent: s ? null : 'DPM-01',
      scope: a,
      phases: o ?? 3,
      profile: i,
    },
  })
}
for (let [e, t, n, r, i, a] of [
  ['AL-PWP1', 'TB-1', 'PWP-1', 'Pure Water Pump 1 (TBC)', '1F-PW', [40, 58]],
  ['AL-PWP2', 'TB-1', 'PWP-2', 'Pure Water Pump 2 (TBC)', '1F-PW', [42.5, 58]],
  ['AL-PWP3', 'TB-1', 'PWP-3', 'Pure Water Pump 3 (TBC)', '1F-PW', [45, 58]],
  ['AL-PW', 'TB-1', 'PW', 'Pure Water System (TBC)', '1F-PW', [42, 61.5]],
  ['AL-WWT', 'TB-2', 'WWT', 'Waste Water Treatment', '1F-WWT', [33, 61]],
  ['AL-FWWT', 'TB-2', 'FWWT', 'Waste Fire Water Tank (TBC)', '1F-YARD', [84, 1]],
  ['AL-BT', 'TB-2', 'BT', 'BT — Booster/Buffer Tank (TBC)', '1F-PUMP', [44, 9.5]],
  ['AL-JP', 'TB-2', 'JP', 'JP — Jockey Pump (TBC)', '1F-PUMP', [46.5, 9.5]],
  ['AL-SWP', 'TB-2', 'SWP', 'SWP — Sump/Submersible Pump (TBC)', '1F-PUMP', [49, 13.5]],
  ['AL-STP', 'TB-2', 'STP', 'STP — Sewage Treatment / Septic (TBC)', '1F-YARD', [72, 1]],
  ['AL-HAZ1', 'TB-3', 'HAZ-AL1', 'Hazardous Material Store 1', '1F-HAZ1', [93.5, 50.5]],
  ['AL-HAZ2', 'TB-3', 'HAZ-AL2', 'Hazardous Material Store 2', '1F-HAZ2', [93.5, 58.5]],
  ['AL-HAZ3', 'TB-3', 'HAZ-AL3', 'Hazardous Material Store 3', '1F-HAZ3', [93.5, 43.5]],
  ['AL-N2', 'TB-3', 'N2-AL', 'N2 Cylinder Room', '1F-N2', [97, 37.5]],
  ['AL-SCR1', 'TB-4', 'SCRUBBER-1', 'Scrubber 1', '2F-SCR', [3, 57.5]],
  ['AL-SCR2', 'TB-4', 'SCRUBBER-2', 'Scrubber 2', '2F-SCR', [8, 57.5]],
  ['AL-SCR3', 'TB-4', 'SCRUBBER-3', 'Scrubber 3', '2F-SCR', [13, 57.5]],
  ['AL-SCR4', 'TB-4', 'SCRUBBER-4', 'Scrubber 4 (TBC — PMS has 3 units)', '2F-SCR', [18, 57.5]],
  ['AL-MDBTR', 'TB-5', 'MDB TRANSFORMER', 'MDB Transformer', '1F-TR', [14, 67.5]],
  ['AL-CMP1', 'TB-6', 'AIR COMPRESSOR-1', 'Air Compressor 1', '1F-YARD', [57, 0]],
  ['AL-CMP2', 'TB-6', 'AIR COMPRESSOR-2', 'Air Compressor 2', '1F-YARD', [63, 0]],
  ['AL-PCW', 'TB-6', 'PCW', 'PCW — Process Cooling Water', '1F-PUMP', [49, 10]],
])
  v({
    id: e,
    type: 'alarm',
    name: `${n} Alarm`,
    tag: n,
    desc: r,
    tb: t,
    floorId: l(i),
    areaId: i,
    posM: a,
    via: 'PUC',
  })
v({
  id: 'FACP-01',
  type: 'fire_panel',
  name: 'FCP (Addressable) — Relay Module',
  floorId: 'F1',
  areaId: '1F-REC',
  posM: [2.5, 9.5],
  via: 'PUC',
})
for (let [e, t, n, r, i, a] of [
  [
    'FZ-1',
    1,
    'Zone 1 – 1F Office / Canteen',
    'F1',
    ['1F-REC', '1F-MTG', '1F-CONF', '1F-CAN', '1F-SUP'],
    [1, 17],
  ],
  [
    'FZ-2',
    2,
    'Zone 2 – 1F Production / Pilot',
    'F1',
    ['1F-PROD', '1F-PILOT', '1F-WSHOP', '1F-PDEQ', '1F-PUMP'],
    [21, 18],
  ],
  ['FZ-3', 3, 'Zone 3 – 1F Warehouse', 'F1', ['1F-RAW', '1F-SHIP', '1F-PST', '1F-EAST'], [59, 26]],
  [
    'FZ-4',
    4,
    'Zone 4 – 1F Utility / Hazardous',
    'F1',
    [
      '1F-STO2',
      '1F-MECH',
      '1F-ELEC',
      '1F-WASTE',
      '1F-WWT',
      '1F-PW',
      '1F-PAL',
      '1F-N2',
      '1F-HAZ3',
      '1F-HAZ1',
      '1F-HAZ2',
    ],
    [21, 49],
  ],
  [
    'FZ-5',
    5,
    'Zone 5 – 2F Office / Lab',
    'F2',
    [
      '2F-VP',
      '2F-MTG3',
      '2F-OFF',
      '2F-PAN',
      '2F-CVS',
      '2F-SRV',
      '2F-MTG2',
      '2F-LAB',
      '2F-CHEM',
      '2F-PREC1',
      '2F-PREC2',
      '2F-STO4',
    ],
    [1, 16.5],
  ],
  [
    'FZ-6',
    6,
    'Zone 6 – 2F Processing / QA / Scrubber',
    'F2',
    ['2F-PROC', '2F-SAMP', '2F-QA', '2F-GEN', '2F-SCR'],
    [21, 18.5],
  ],
])
  v({
    id: e,
    type: 'fire_zone',
    name: n,
    panel: 'FACP-01',
    zone: t,
    floorId: r,
    areaIds: i,
    areaId: i[0] ?? '',
    posM: a,
    via: 'PUC',
  })
for (let [e, t, n, r, i, a, o, s] of [
  ['AC-101', 'Reception 1', '1F-REC', [4, 11], 3.2, true, 25],
  ['AC-102', 'Reception 2', '1F-REC', [9, 13.5], 3.2, true, 25],
  ['AC-103', 'Conference 1', '1F-CONF', [3.5, 20.5], 3.6, false, 24],
  ['AC-104', 'Conference 2', '1F-CONF', [8.5, 20.5], 3.6, false, 24],
  ['AC-105', 'Canteen 1', '1F-CAN', [3.5, 29.5], 4, true, 25],
  ['AC-106', 'Canteen 2', '1F-CAN', [8.5, 29.5], 4, true, 25],
  ['AC-107', 'Meeting Room 1', '1F-MTG', [19.5, 11.5], 2.8, false, 24],
  ['AC-108', 'Locker / First Aid', '1F-SUP', [16, 22], 2.4, true, 25],
  ['AC-109', 'Pilot Plant', '1F-PILOT', [7, 41], 4.5, true, 25],
  ['AC-110', 'Workshop / Meeting', '1F-WSHOP', [-6, 47], 3, true, 25],
  ['AC-201', 'Office 2F – 1', '2F-OFF', [3.5, 19.5], 3.4, true, 25],
  ['AC-202', 'Office 2F – 2', '2F-OFF', [10, 19.5], 3.4, true, 25],
  ['AC-203', 'Office 2F – 3', '2F-OFF', [6.5, 25.5], 3.4, true, 24.5],
  ['AC-204', 'VP Room', '2F-VP', [4.5, 11.5], 2.4, false, 24],
  ['AC-205', 'Meeting Room 3', '2F-MTG3', [14, 11.5], 2.6, false, 24],
  ['AC-206', 'QA Room 1', '2F-QA', [29.5, 10], 3.2, true, 23],
  ['AC-207', 'QA Room 2', '2F-QA', [37, 10], 3.2, true, 23],
  ['AC-208', 'Server Room', '2F-SRV', [9.5, 32.5], 2.6, true, 22, 'DAIKIN-BASIC-MOCK'],
  ['AC-209', 'Laboratory 1', '2F-LAB', [3.5, 40.5], 3.6, true, 23],
  ['AC-210', 'Laboratory 2', '2F-LAB', [9.5, 43.5], 3.6, false, 23],
  ['AC-211', 'Precision Room 1', '2F-PREC1', [3.5, 51], 2.8, false, 23],
  ['AC-212', 'Precision Room 2', '2F-PREC2', [10.5, 51], 2.8, true, 23],
  ['AC-213', 'Meeting Room 2', '2F-MTG2', [17, 33.5], 2.4, false, 24],
]) {
  const c = {
    power: a,
    setpoint: o,
    mode: 'cool',
    fan: 'high',
    filter: ['AC-105', 'AC-202'].includes(e),
  }
  v({
    id: e,
    type: 'ac',
    name: `Daikin ${t}`,
    floorId: l(n),
    areaId: n,
    posM: r,
    via: 'DIII',
    profile: s ?? 'DAIKIN-VRV-MOCK',
    sim: {
      kw: i,
    },
    init: c,
  })
}
v({
  id: 'SOL-01',
  type: 'util',
  kind: 'solar',
  name: 'Solar PV — Sungrow SG125CX-P2 ×6',
  // 6 × Sungrow SG125CX-P2 (125 kW each) on RS-485 to the Sungrow COM100E Smart Communication Box
  // (communication panel, inverter station); PEGASUS reads the COM100E over Ethernet. kWp of the array: TBC (Q26)
  model: 'Sungrow SG125CX-P2 ×6 (via COM100E)',
  floorId: 'F2',
  areaId: '2F-ROOF',
  posM: [80, 35],
  via: 'OA',
  sim: {
    kwp: 250,
  },
})
v({
  id: 'CMP-01',
  type: 'util',
  kind: 'comp',
  name: 'Air Compressor 1',
  model: 'Atlas Copco SF 8+',
  floorId: 'F1',
  areaId: '1F-YARD',
  posM: [57, 1.5],
  via: 'GW40',
  meterId: 'DPM-02',
  sim: {
    kw: 7.5,
  },
})
v({
  id: 'CMP-02',
  type: 'util',
  kind: 'comp',
  name: 'Air Compressor 2',
  model: 'Atlas Copco SF 11+',
  floorId: 'F1',
  areaId: '1F-YARD',
  posM: [63, 1.5],
  via: 'GW40',
  meterId: 'DPM-03',
  sim: {
    kw: 11,
  },
})
v({
  id: 'CHL-01',
  type: 'util',
  kind: 'chiller',
  name: 'Chiller',
  model: 'AMPLECOOL AMPC 30',
  floorId: 'F1',
  areaId: '1F-YARD',
  posM: [50.5, 1],
  via: 'GW40',
  meterId: 'DPM-04',
  sim: {
    kw: 28,
  },
})
v({
  id: 'PWS-01',
  type: 'util',
  kind: 'purewater',
  name: 'Pure Water System',
  model: 'TBC (via SB LAN socket)',
  floorId: 'F1',
  areaId: '1F-PW',
  posM: [42, 52],
  via: 'OA',
  meterId: 'DPM-13',
})
v({
  id: 'WWS-01',
  type: 'util',
  kind: 'wastewater',
  name: 'Waste Water System',
  model: 'TBC (via SB LAN socket)',
  floorId: 'F1',
  areaId: '1F-WWT',
  posM: [32.5, 52],
  via: 'OA',
  meterId: 'DPM-14',
})
const y = (e, t, n, r, i, a = {}) =>
  v({
    id: e,
    type: 'mach',
    kind: t,
    name: n,
    floorId: l(r),
    areaId: r,
    posM: i,
    via: 'PMS',
    ...a,
  })
y('PAL-01', 'pal', 'Palletizer (KV-8000)', '1F-PAL', [51, 51.5])
y('FCL-01', 'line', 'Filling & Conveyor Line (KV-8000)', '1F-PROD', [51, 42])
;[
  [32, 22],
  [41, 22],
  [32, 28],
  [41, 28],
  [32, 34],
  [41, 34],
  [32, 40],
  [41, 40],
].forEach((e, t) =>
  y(`FM-${t + 1}`, 'fm', `Filling Machine FM-${t + 1}`, '1F-PROD', e, {
    parentId: 'FCL-01',
  }),
)
let b = 0
for (let e of [23, 30, 37])
  for (let t of [27, 33, 39, 45])
    (b++,
      y(`TK-${String(b).padStart(2, '0')}`, 'tank', `Fixed Tank ${b}`, '2F-PROC', [t, e], {
        sim: {
          cap: 5000,
        },
      }))
;[
  [4, 61],
  [9.5, 61],
  [15, 61],
].forEach((e, t) => y(`SCR-0${t + 1}`, 'scr', `Scrubber ${t + 1} (iQ-R R04CPU)`, '2F-SCR', e))
const te = {
  'DAIKIN-VRV-MOCK': {
    label: 'Daikin VRV via BACnet/IP (DMS502B51) — simulated profile',
    mock: true,
    power: {
      write: true,
    },
    setpoint: {
      write: false,
      min: 18,
      max: 30,
      step: 0.5,
      unit: '°C',
      activeModes: ['cool', 'dry', 'auto'],
    },
    mode: {
      write: true,
      options: [
        {
          v: 'cool',
          label: 'Cool',
        },
        {
          v: 'fan',
          label: 'Fan',
        },
        {
          v: 'auto',
          label: 'Auto',
        },
      ],
    },
    fan: {
      write: true,
      options: [
        {
          v: 'low',
          label: 'Low',
        },
        {
          v: 'high',
          label: 'High',
        },
      ],
    },
    filterReset: {
      write: true,
    },
    override: {
      write: false,
      durations: [],
    },
    roomTemp: {
      read: true,
    },
    fault: {
      read: true,
    },
    source: {
      read: true,
    },
    errorCodes: {
      'SIM-E01': 'Example: coil unit abnormality (simulated)',
      'SIM-E02': 'Example: internal communication error (simulated)',
    },
    readbackTimeoutSec: 30,
  },
  'DAIKIN-BASIC-MOCK': {
    label: 'Daikin Basic — simulated profile (On/Off + filter reset only)',
    mock: true,
    power: {
      write: true,
    },
    setpoint: {
      write: false,
      min: 18,
      max: 26,
      step: 1,
      unit: '°C',
      activeModes: ['cool', 'dry', 'auto'],
    },
    mode: {
      write: false,
      options: [
        {
          v: 'cool',
          label: 'Cool',
        },
        {
          v: 'fan',
          label: 'Fan',
        },
      ],
    },
    fan: {
      write: false,
      options: [
        {
          v: 'high',
          label: 'High',
        },
      ],
    },
    filterReset: {
      write: true,
    },
    override: {
      write: false,
      durations: [],
    },
    roomTemp: {
      read: false,
    },
    fault: {
      read: true,
    },
    source: {
      read: false,
    },
    errorCodes: {
      'SIM-E01': 'Example: coil unit abnormality (simulated)',
    },
    readbackTimeoutSec: 30,
  },
}
const ne = {
  temp: [
    {
      point: 'temp',
      label: 'Temperature',
      unit: '°C',
      rw: 'R',
      address: 'TBD (RS-485 Loop → Converter)',
      scale: 'TBD',
    },
    {
      point: 'rh',
      label: 'Relative humidity',
      unit: '%RH',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
  ],
  alarm: [
    {
      point: 'active',
      label: 'Dry contact alarm (TB-x → PUC module, BACnet BI)',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: 'NO/NC TBC',
    },
  ],
  util: [
    {
      point: 'state',
      label: 'Run state (Load/Unload/Standby/Fault)',
      unit: '',
      rw: 'R',
      address: 'TBD (OA / Gateway 4.0)',
      scale: 'enum TBD',
    },
    {
      point: 'kw',
      label: 'Power / PV output',
      unit: 'kW',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'pressure',
      label: 'Compressor outlet pressure',
      unit: 'bar',
      rw: 'R',
      address: 'TBD (EtherNet/IP)',
      scale: 'TBD',
    },
    {
      point: 'supplyT',
      label: 'Chiller supply / return temp',
      unit: '°C',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'cond',
      label: 'Pure water conductivity',
      unit: 'µS/cm',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'ph',
      label: 'Waste water pH',
      unit: 'pH',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
  ],
  mach: [
    {
      point: 'state',
      label: 'Machine state (Run/Idle/Stop/Alarm)',
      unit: '',
      rw: 'R',
      address: 'TBD (SLMP / KV device)',
      scale: 'enum TBD',
    },
    {
      point: 'count',
      label: 'Production counter',
      unit: 'pcs',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
    {
      point: 'levelPct',
      label: 'Tank level / load-cell weight',
      unit: '% / kg',
      rw: 'R',
      address: 'TBD (CC-Link IE FB)',
      scale: 'TBD',
    },
    {
      point: 'dp',
      label: 'Scrubber differential pressure',
      unit: 'Pa',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
  ],
  pm: [
    {
      point: 'kw',
      label: 'Active power (total)',
      unit: 'kW',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'kwhReading',
      label: 'Cumulative energy register',
      unit: 'kWh',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'vLN',
      label: 'Voltage L-N (per phase)',
      unit: 'V',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'vLL',
      label: 'Voltage L-L',
      unit: 'V',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'amp',
      label: 'Current (per phase)',
      unit: 'A',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'pf',
      label: 'Power factor',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'hz',
      label: 'Frequency',
      unit: 'Hz',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'serial',
      label: 'Meter serial / ID (detects meter replacement)',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
  ],
  fire_panel: [
    {
      point: 'comm',
      label: 'Panel communication',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
    {
      point: 'panelTrouble',
      label: 'Panel common trouble',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
  ],
  fire_zone: [
    {
      point: 'state',
      label: 'Zone state (Normal/Fire/Trouble/Supervisory)',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
  ],
  ac: [
    {
      point: 'power',
      label: 'On/Off feedback',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
    {
      point: 'powerCmd',
      label: 'On/Off command',
      unit: '',
      rw: 'W',
      address: 'TBD',
      scale: '-',
    },
    {
      point: 'setpoint',
      label: 'Setpoint feedback',
      unit: '°C',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'setpointCmd',
      label: 'Setpoint command',
      unit: '°C',
      rw: 'W',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'mode',
      label: 'Mode feedback / command',
      unit: '',
      rw: 'RW',
      address: 'TBD',
      scale: 'enum TBD',
    },
    {
      point: 'fan',
      label: 'Fan speed feedback / command',
      unit: '',
      rw: 'RW',
      address: 'TBD',
      scale: 'enum TBD',
    },
    {
      point: 'roomTemp',
      label: 'Room / return air temp',
      unit: '°C',
      rw: 'R',
      address: 'TBD',
      scale: 'TBD',
    },
    {
      point: 'fault',
      label: 'Fault status / Error code',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: 'enum TBD',
    },
    {
      point: 'source',
      label: 'Control source / override',
      unit: '',
      rw: 'R',
      address: 'TBD',
      scale: '-',
    },
  ],
}
const x = {
  id: 'OA',
  name: h[0]?.name ?? 'EMS network',
  model: 'Dell PowerEdge R450 · SB OA network switch',
  protocol: 'BACnet/IP · SLMP · Modbus TCP · EtherNet/IP',
  location: h[0]?.location ?? '',
}
const S = 'DPM-01'
const C = 3.8
function re() {
  const e = new Map()
  for (let t of _) {
    if (t.type === 'fire_zone') continue
    const n = e.get(t.areaId) ?? []
    n.push(t)
    e.set(t.areaId, n)
  }
  for (let [t, n] of e) {
    const e = d.find((e) => e.id === t)
    if (!e || (e.kind === 'outdoor' && n.length < 2)) continue
    const [r, i, s, c] = e.m
    const l = (e) => Math.min(1.4, e / 4)
    const u = c >= 12 && s >= 9 ? 4.6 : c >= 7 && s >= 9 ? 2.6 : l(c)
    const f = [r + l(s), i + u]
    const p = [r + s - l(s), i + c - l(c)]
    const m = n.map((e) => [e.posM[0], e.posM[1]])
    for (let e = 0; e < 80; e++) {
      let e = false
      for (let t = 0; t < m.length; t++)
        for (let n = t + 1; n < m.length; n++) {
          const r = m[t]
          const i = m[n]
          let a = i[0] - r[0]
          let o = i[1] - r[1]
          let l = Math.hypot(a, o)
          if (l >= C) continue
          if (l < 0.01) {
            a = +(s >= c)
            o = s >= c ? 0 : 1
            l = 1
          }
          const u = (C - l) / 2
          const d = a / l
          const f = o / l
          r[0] -= d * u
          r[1] -= f * u
          i[0] += d * u
          i[1] += f * u
          e = true
        }
      for (let e of m)
        ((e[0] = Math.min(p[0], Math.max(f[0], e[0]))), (e[1] = Math.min(p[1], Math.max(f[1], e[1]))))
      if (!e) break
    }
    n.forEach((e, t) => {
      const n = m[t]
      if (!(Math.abs(n[0] - e.posM[0]) < 0.05 && Math.abs(n[1] - e.posM[1]) < 0.05)) {
        e.posM = [a(n[0]), a(n[1])]
        e.pos = o(e.posM[0], e.posM[1])
      }
    })
  }
}
re()
const w = Object.fromEntries(_.map((e) => [e.id, e]))
const ie = Object.fromEntries(d.map((e) => [e.id, e]))
const ae = Object.fromEntries(c.map((e) => [e.id, e]))
const T = Object.fromEntries(h.map((e) => [e.id, e]))
const oe = {
  x0: -12,
  x1: 106,
  y0: -3.5,
  y1: 71,
}
const E = Object.fromEntries(
  _.map((e) => [
    e.id,
    {
      posM: [e.posM[0], e.posM[1]],
      areaId: e.areaId,
    },
  ]),
)
const se = (e) => E[e]
function D(e, t, n) {
  let r = null
  for (let i of d) {
    if (i.floorId !== e || !i.m) continue
    const [a, o, s, c] = i.m
    if (t >= a && t <= a + s && n >= o && n <= o + c && (!r || s * c < r.m[2] * r.m[3])) r = i
  }
  return r
}
function ce(e, t) {
  const n = oe
  return [a(Math.min(n.x1, Math.max(n.x0, e))), a(Math.min(n.y1, Math.max(n.y0, t)))]
}
function O(e, t) {
  e.posM = [t[0], t[1]]
  e.pos = o(t[0], t[1])
  if (e.type !== 'fire_zone') e.areaId = D(e.floorId, t[0], t[1])?.id ?? E[e.id].areaId
}
let k = ''
function le(e) {
  const t = JSON.stringify(e)
  if (t !== k) {
    k = t
    for (let t of _) {
      const n = e[t.id]
      if (n) {
        O(t, n)
      } else
        (t.posM[0] !== E[t.id].posM[0] || t.posM[1] !== E[t.id].posM[1]) &&
          (O(t, E[t.id].posM), (t.areaId = E[t.id].areaId))
    }
  }
}
const A = 25200000
const ue = 60000
const j = 3600000
const M = 24 * j
function N(e) {
  const t = new Date(e + A)
  return {
    y: t.getUTCFullYear(),
    m: t.getUTCMonth() + 1,
    d: t.getUTCDate(),
    h: t.getUTCHours(),
    mi: t.getUTCMinutes(),
    s: t.getUTCSeconds(),
    dow: t.getUTCDay(),
  }
}
const P = (e) => {
  const t = N(e)
  return Date.UTC(t.y, t.m - 1, t.d) - A
}
const F = (e) => {
  const t = N(e)
  return Date.UTC(t.y, t.m - 1, 1) - A
}
const I = (e) => {
  const t = N(e)
  return Date.UTC(t.y, t.m - 2, 1) - A
}
const L = (e, t) => {
  const n = N(e)
  return Date.UTC(n.y, n.m - 1 + t, 1) - A
}
const R = (e) => {
  const t = N(e)
  return new Date(Date.UTC(t.y, t.m, 0)).getUTCDate()
}
const z = (e) => Math.floor(e / j) * j
const B = (e) => String(e).padStart(2, '0')
const V = (e) => {
  const t = N(e)
  return `${t.y}-${B(t.m)}-${B(t.d)}`
}
const H = (e) => {
  const t = N(e)
  return `${B(t.d)}/${B(t.m)}`
}
const U = (e, t = 'en-US') => {
  const n = N(e)
  return new Date(Date.UTC(n.y, n.m - 1, 15)).toLocaleDateString(t, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
const de = (e) => {
  const [t, n, r] = String(e).split('-').map(Number)
  return Date.UTC(t, (n ?? 1) - 1, r ?? 1) - A
}
const W = (e) => {
  if (e == null) return '—'
  const t = N(e)
  return `${B(t.h)}:${B(t.mi)}`
}
const G = (e) => {
  if (e == null) return '—'
  const t = N(e)
  return `${B(t.h)}:${B(t.mi)}:${B(t.s)}`
}
const fe = (e) => {
  if (e == null) return '—'
  const t = N(e)
  return `${t.y}-${B(t.m)}-${B(t.d)} ${G(e)}`
}
const pe = (e) => {
  const t = N(e)
  return `${B(t.d)}/${B(t.m)} ${W(e)}`
}
const K = (e) => (e ? Date.parse(e) : null)
const me = (e) => new Date(e).toISOString()
function q(e, t = 1) {
  return e == null || Number.isNaN(e)
    ? '—'
    : Number(e).toLocaleString('en-US', {
        minimumFractionDigits: t,
        maximumFractionDigits: t,
      })
}
const he = (e, t, n) => Math.min(n, Math.max(t, e))
const ge = ['ac', 'temp', 'pm', 'alarm', 'fire', 'util', 'mach']
const _e = {
  temp: 'temp',
  pm: 'pm',
  alarm: 'alarm',
  fire_panel: 'fire',
  fire_zone: 'fire',
  ac: 'ac',
  util: 'util',
  mach: 'mach',
}
const ve = (e) => _e[e.type]
function ye(e) {
  return e.type === 'util'
    ? `bms.utilKind.${e.kind}`
    : e.type === 'mach'
      ? `bms.machKind.${e.kind}`
      : `bms.type.${e.type}`
}
function J(e) {
  const t = []
  let n = T[e]
  for (; n;) (t.push(n), (n = n.parent ? T[n.parent] : void 0))
  return t
}
const be = {
  normal: 'ok',
  running: 'run',
  idle: 'off',
  off: 'off',
  warning: 'warn',
  trouble: 'warn',
  supervisory: 'warn',
  alarm: 'alarm',
  fault: 'alarm',
  fire: 'alarm',
  offline: 'offline',
  unknown: 'unknown',
}
const xe = {
  normal: 0,
  running: 0,
  idle: 0,
  off: 0,
  warning: 1,
  trouble: 2,
  supervisory: 1,
  alarm: 2,
  fault: 2,
  fire: 3,
  offline: 1,
  unknown: 1,
}
const Se = {
  critical: 3,
  alarm: 2,
  warning: 1,
}
const Y = (e, t) => ({
  key: e,
  params: t,
})
function X(e, t) {
  return e.quality === 'offline'
    ? ((t.status = 'offline'), (t.detail = Y('bms.detail.commLost')), true)
    : e.quality === 'unknown' && ((t.status = 'unknown'), (t.detail = Y('bms.detail.unknownState')), true)
}
const Ce = ['fire', 'trouble', 'supervisory']
function Z(e, t, n) {
  const r = {
    status: 'unknown',
    detail: Y(''),
    value: null,
    unit: '',
    valueText: '—',
    quality: t ? t.quality : 'unknown',
    lastUpdated: t?.lastUpdated ?? null,
  }
  if (!t) return r
  const i = t.values
  const a = t.quality === 'offline' || t.quality === 'unknown'
  if (e.type === 'temp') {
    const o = n.thresholds(e.id) ?? e.thresholds
    if (
      ((r.value = i.temp),
      (r.unit = '°C'),
      (r.valueText = q(i.temp, 1)),
      (r.rh = i.rh),
      (r.rhText = q(i.rh, 0)),
      X(t, r) || i.temp == null || !o)
    )
      return (i.temp == null && !a && (r.status = 'unknown'), r)
    const s = i.temp
    const c = i.rh
    let l = 'normal'
    let u = 'normal'
    if (s >= o.alarmHi) {
      ;[l, u] = ['alarm', 'tempHighAlarm']
    } else
      s <= o.alarmLo
        ? ([l, u] = ['alarm', 'tempLowAlarm'])
        : c != null && c >= o.rhAlarmHi
          ? ([l, u] = ['alarm', 'rhAlarm'])
          : s >= o.warnHi
            ? ([l, u] = ['warning', 'tempHigh'])
            : s <= o.warnLo
              ? ([l, u] = ['warning', 'tempLow'])
              : c != null && c >= o.rhWarnHi && ([l, u] = ['warning', 'rhHigh'])
    r.status = l
    r.detail = Y(`bms.detail.${u}`)
    return r
  }
  if (e.type === 'pm')
    return (
      (r.value = i.kw),
      (r.unit = 'kW'),
      (r.valueText = q(i.kw, 1)),
      X(t, r) || ((r.status = 'normal'), (r.detail = Y('bms.detail.normal'))),
      r
    )
  if (e.type === 'alarm')
    return (
      (r.valueText = i.active == null ? '—' : i.active ? 'ALARM' : 'Normal'),
      X(t, r)
        ? ((r.valueText = t.quality === 'offline' ? 'Offline' : 'Unknown'), r)
        : t.quality === 'stale'
          ? ((r.status = 'unknown'),
            (r.detail = Y('bms.detail.contactStale')),
            (r.valueText = i.active ? 'ALARM (last known)' : 'Unknown'),
            r)
          : ((r.status = i.active ? 'alarm' : 'normal'),
            (r.detail = i.active
              ? Y('bms.detail.contactActive', {
                  tag: e.tag ?? '',
                })
              : Y('bms.detail.contactNormal')),
            r)
    )
  if (e.type === 'fire_zone') {
    const o = e.panel ? n.rtOf(e.panel) : void 0
    if (!o || o.quality !== 'good' || a || t.quality === 'stale')
      return ((r.status = 'unknown'), (r.detail = Y('bms.detail.panelUnknown')), (r.valueText = 'Unknown'), r)
    const s = i.state ?? 'normal'
    r.status = s
    r.detail = Y(`bms.fireState.${s}`)
    r.valueText =
      s === 'normal' ? 'Normal' : s === 'fire' ? 'FIRE' : s === 'trouble' ? 'Trouble' : 'Supervisory'
    return r
  }
  if (e.type === 'fire_panel') {
    if (t.quality !== 'good')
      return (
        (r.status = 'unknown'),
        (r.detail = Y(t.quality === 'stale' ? 'bms.detail.panelStale' : 'bms.detail.panelCommLost')),
        (r.valueText = 'Unknown'),
        r
      )
    const a = _.filter((t) => t.panel === e.id).map((e) => n.rtOf(e.id)?.values.state ?? 'normal')
    const o = Ce.find((e) => a.includes(e))
    r.status = o ?? 'normal'
    r.detail = o
      ? Y('bms.detail.zonesState', {
          state: `@bms.fireState.${o}`,
          n: a.filter((e) => e === o).length,
        })
      : Y('bms.detail.allZonesNormal')
    r.valueText = o ? (o === 'fire' ? 'FIRE' : o === 'trouble' ? 'Trouble' : 'Supervisory') : 'Normal'
    if (i.panelTrouble) {
      if (r.status === 'normal') r.status = 'trouble'
      r.detail = Y('bms.detail.panelTrouble')
    }
    return r
  }
  if (e.type === 'ac')
    return (
      (r.value = i.power),
      (r.valueText = i.power == null ? '—' : i.power ? 'ON' : 'OFF'),
      X(t, r)
        ? r
        : i.fault
          ? ((r.status = 'fault'),
            (r.detail = Y('bms.detail.fault', {
              code: i.fault,
            })),
            r)
          : ((r.status = i.power ? 'running' : 'off'),
            (r.detail = i.power
              ? Y('bms.detail.acOn', {
                  mode: `@bms.acMode.${i.mode ?? 'cool'}`,
                  sp: q(i.setpoint, 1),
                })
              : Y('bms.detail.acOff')),
            r)
    )
  if (e.type === 'util') {
    const n = e.kind
    const a = (e, t, n) => {
      r.value = e
      r.unit = t
      r.valueText = q(e, n)
    }
    if (
      (n === 'solar'
        ? a(i.kw, 'kW', 1)
        : n === 'comp'
          ? a(i.pressure, 'bar', 2)
          : n === 'chiller'
            ? a(i.supplyT, '°C', 1)
            : n === 'purewater'
              ? a(i.cond, 'µS/cm', 2)
              : n === 'wastewater' && a(i.ph, 'pH', 1),
      X(t, r))
    )
      return r
    const o = i.state ?? ''
    r.detail = Y(`bms.utilState.${o}`)
    return o === 'fault'
      ? ((r.status = 'fault'),
        (r.detail = Y('bms.detail.fault', {
          code: i.code ?? '',
        })),
        r)
      : n === 'purewater' && (i.cond ?? 0) > 1.5
        ? ((r.status = 'warning'), (r.detail = Y('bms.detail.condHigh')), r)
        : n === 'wastewater' && i.ph != null && (i.ph < 5.5 || i.ph > 9)
          ? ((r.status = 'warning'), (r.detail = Y('bms.detail.phOut')), r)
          : ((r.status = ['load', 'running', 'generating'].includes(o) ? 'running' : 'idle'), r)
  }
  if (e.type === 'mach') {
    const n = e.kind
    if (
      (n === 'tank'
        ? ((r.value = i.levelPct), (r.unit = '%'), (r.valueText = q(i.levelPct, 0)))
        : n === 'scr'
          ? ((r.value = i.dp), (r.unit = 'Pa'), (r.valueText = q(i.dp, 0)))
          : ((r.value = i.count), (r.unit = n === 'pal' ? 'pallet' : 'pcs'), (r.valueText = q(i.count, 0))),
      X(t, r))
    )
      return r
    const a = i.state ?? ''
    r.detail = Y(`bms.machState.${a}`)
    return a === 'alarm'
      ? ((r.status = 'fault'),
        (r.detail = Y('bms.detail.machineAlarm', {
          code: i.code ?? '',
        })),
        r)
      : ((r.status = ['running', 'filling', 'discharging'].includes(a)
          ? 'running'
          : a === 'stop'
            ? 'off'
            : 'idle'),
        r)
  }
  return r
}
function we(e) {
  const t = {
    thresholds: (t) => e.thresholds[t],
    rtOf: (t) => e.devices[t],
  }
  const n = (t) => {
    if (!t) return null
    if (!e.gateway.connected) return e.gateway.id
    const n = J(t.via).find((t) => t.id !== x.id && e.paths[t.id]?.ownDown)
    return n ? n.id : null
  }
  const r = (n) => {
    const r = w[n]
    return r
      ? Z(r, e.devices[n], t)
      : {
          status: 'unknown',
          detail: Y(''),
          value: null,
          unit: '',
          valueText: '—',
          quality: 'unknown',
          lastUpdated: null,
        }
  }
  const i = (t) => {
    if (!t) return 'nodata'
    if (!e.gateway.connected) return 'gateway'
    if (n(t)) return 'path'
    const r = e.devices[t.id]
    return r
      ? r.quality === 'offline'
        ? 'device'
        : r.awaiting
          ? 'reconnect'
          : r.quality === 'stale'
            ? 'age'
            : r.quality === 'good'
              ? null
              : 'unknown'
      : 'nodata'
  }
  const a = (e, t) => {
    if (t === 'path') {
      const t = n(e)
      return Y('bms.cause.path', {
        name: (t && T[t]?.name) || t || '',
      })
    }
    return t === 'age'
      ? Y('bms.cause.age', {
          sec: Q / 1000,
        })
      : Y(`bms.cause.${t ?? 'unknown'}`)
  }
  const o = (n) => {
    const o = w[n]
    const s = r(n)
    const c = e.devices[n]
    const l = {
      ...s,
      current: false,
      cause: null,
      causeText: null,
      lastStatus: null,
      lastTs: K(c?.lastUpdated),
    }
    if (((l.current = s.quality === 'good' && s.status !== 'unknown' && s.status !== 'offline'), l.current))
      return l
    l.cause = i(o) ?? (s.quality === 'good' ? 'unknown' : null)
    l.causeText = a(o, l.cause)
    let u = null
    if (c && o && Object.keys(c.values).length) {
      if (o.type === 'fire_zone')
        u =
          c.values.state === 'fire' || c.values.state === 'trouble' || c.values.state === 'supervisory'
            ? c.values.state
            : null
      else if (o.type === 'alarm') u = c.values.active ? 'alarm' : null
      else if (o.type !== 'fire_panel') {
        const e = Z(
          o,
          {
            ...c,
            quality: 'good',
          },
          t,
        )
        u = e.status === 'unknown' ? null : e.status
        l.lastValueText = e.valueText
      }
    }
    l.lastStatus = u
    l.status = s.quality === 'offline' ? 'offline' : 'unknown'
    l.detail = l.causeText
    return l
  }
  const s = () => e.alarms.filter((e) => e.active || !e.acked)
  return {
    ctx: t,
    pathDownFor: n,
    rawState: r,
    state: o,
    currentAlarms: s,
    alarmCounts: () => {
      const e = s()
      return {
        total: e.length,
        active: e.filter((e) => e.active).length,
        unacked: e.filter((e) => !e.acked).length,
        critical: e.filter((e) => e.severity === 'critical' && e.active).length,
        alarm: e.filter((e) => e.severity === 'alarm' && e.active).length,
        warning: e.filter((e) => e.severity === 'warning' && e.active).length,
      }
    },
    alarmUnconfirmed: (t) => {
      if (!t.active || /:(comm|unknown)$/.test(t.key)) return false
      const n = w[t.deviceId]
      if (!n) return false
      if (n.type === 'fire_zone') {
        const t = n.panel ? e.devices[n.panel] : void 0
        return !t || t.quality !== 'good'
      }
      const r = e.devices[n.id]
      return !r || r.quality !== 'good'
    },
  }
}
const Q = 30000
const Te = ['abnormal', 'alarm', 'warning', 'offline', 'ok', 'running', 'off', 'stale']
function Ee(e, t, n) {
  return e
    ? e === 'abnormal'
      ? !['normal', 'running', 'off', 'idle'].includes(t) || n !== 'good'
      : e === 'alarm'
        ? ['alarm', 'fault', 'fire'].includes(t)
        : e === 'warning'
          ? ['warning', 'trouble', 'supervisory'].includes(t)
          : e === 'offline'
            ? ['offline', 'unknown'].includes(t)
            : e === 'ok'
              ? ['normal', 'running', 'off', 'idle'].includes(t)
              : e === 'stale'
                ? n === 'stale'
                : t === e
    : true
}
function $(e, t) {
  const n = e.lastTs
  if (e.current && e.quality === 'good') return e.value == null && e.valueText === '—' ? 'nodata' : 'current'
  const r =
    e.cause ??
    (t ? (e.quality === 'stale' ? 'age' : e.quality === 'offline' ? 'device' : 'unknown') : 'gateway')
  return r === 'nodata' || (e.value == null && !n)
    ? 'nodata'
    : r === 'reconnect'
      ? 'awaiting'
      : r === 'age'
        ? 'stale'
        : 'lastknown'
}
const De = 'Asia/Bangkok (UTC+7)'
function Oe(e, t) {
  const n = document.createElement('a')
  n.href = URL.createObjectURL(
    new Blob(
      [
        '﻿' +
          e.join(`
`),
      ],
      {
        type: 'text/csv;charset=utf-8',
      },
    ),
  )
  n.download = t
  document.body.appendChild(n)
  n.click()
  n.remove()
  setTimeout(() => URL.revokeObjectURL(n.href), 1000)
}
const ke = (e) => {
  const t = e == null ? '' : String(e)
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t
}
export {
  $,
  D,
  De,
  Ee,
  F,
  G,
  H,
  I,
  J,
  K,
  L,
  M,
  N,
  Oe,
  P,
  R,
  S,
  Se,
  T,
  Te,
  U,
  V,
  W,
  Z,
  _,
  ae,
  be,
  c,
  ce,
  d,
  de,
  e,
  ee,
  fe,
  ge,
  h,
  he,
  i,
  ie,
  j,
  ke,
  le,
  me,
  ne,
  o,
  pe,
  q,
  se,
  te,
  ue,
  ve,
  w,
  we,
  x,
  xe,
  ye,
  z,
}
