<script>
var id = 45.5,
  ad = 34,
  od = 9,
  sd = (e) => getComputedStyle(document.documentElement).getPropertyValue(e).trim() || '#888',
  cd = () => document.documentElement.classList.contains('dark')
function ld() {
  return {
    ok: sd('--st-ok'),
    warn: sd('--st-warn'),
    alarm: sd('--st-alarm'),
    off: sd('--st-off'),
    offline: sd('--st-offline'),
    unknown: sd('--st-unknown'),
    stale: sd('--st-stale'),
    run: sd('--st-ok'),
    room: sd('--plan-room'),
    storage: sd('--plan-storage'),
    process: sd('--plan-process'),
    outdoor: sd('--plan-outdoor'),
    roof: sd('--plan-pv-bg'),
    sel: sd('--focus'),
    wall: sd('--plan-wall'),
    bg: sd('--plan-bg'),
    body: sd('--plan-body'),
    pv: sd('--plan-pv'),
    shelf: sd('--plan-shelf'),
    wall3d: sd('--plan-wall-3d'),
    site: sd('--plan-site'),
    tree: sd('--plan-tree'),
    trunk: sd('--plan-trunk'),
  }
}
var ud = (e, t, n) =>
    n === 'fire' || n === 'alarm'
      ? e.alarm
      : n === 'warn'
        ? e.warn
        : n === 'offline'
          ? e.offline
          : n === 'unknown'
            ? e.unknown
            : e[t] || e.room,
  dd = (e, t) => {
    const n = ge(t.status)
    return t.quality === 'stale' && ['ok', 'run', 'off', 'unknown'].includes(n) ? e.stale : e[n] || e.unknown
  },
  fd = (e, t) => [e - id, t - ad],
  pd = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  md = {
    fast: 140,
    spatial: 380,
    fly: 440,
    confirm: 360,
  },
  hd = 1.5,
  gd = 33,
  _d = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  vd = ['theta', 'phi', 'r', 'tx', 'ty', 'tz'],
  yd = {
    iso: {
      theta: -0.72,
      phi: 0.95,
      r: 160,
    },
    top: {
      theta: 0,
      phi: 0.02,
      r: 135,
    },
    front: {
      theta: 0,
      phi: 1.2,
      r: 140,
    },
    east: {
      theta: Math.PI / 2,
      phi: 1.1,
      r: 120,
    },
  },
  bd = (e) => {
    const t = e.status
    return t === 'fire'
      ? 900
      : t === 'alarm' || t === 'fault'
        ? 800
        : t === 'warning' || t === 'trouble' || t === 'supervisory'
          ? 600
          : t === 'offline' || t === 'unknown'
            ? 500
            : e.quality === 'good'
              ? 100
              : 450
  },
  xd = 300,
  Sd = 440,
  Cd = 150,
  wd = [
    {
      dn: 112,
      up: 132,
    },
    {
      dn: 62,
      up: 76,
    },
  ]
function Td(e, t) {
  let n = t
  for (let t = 0; t < 3; t++)
    n === 0 && e < wd[0].dn
      ? (n = 1)
      : n === 1 && e > wd[0].up
        ? (n = 0)
        : n === 1 && e < wd[1].dn
          ? (n = 2)
          : n === 2 && e > wd[1].up && (n = 1)
  return n
}
var Ed = 3,
  Dd = ['alarm', 'fault', 'fire']
function Od(e, t) {
  const n = t.v3d
  const r = e.querySelector('.v3d-canvas')
  const i = e.querySelector('.v3d-labels')
  const a = i.querySelector('.ld.nrm')
  const o = i.querySelector('.ld.hot')
  const s = i.querySelector('.ld.sel')
  const c = (e) => (e === 'F1' ? 0 : P[e].elev + (n.explode ? od : 0))
  const l = (e) => {
    const t = M[e.areaId]
    const n = c(e.floorId) + (t && t.kind === 'roof' ? 4.2 : 0)
    return e.type === 'ac'
      ? n + 3.1
      : e.type === 'mach'
        ? n + (e.kind === 'tank' ? 4.1 : 2.6)
        : e.type === 'util'
          ? n + 3
          : n + 2.4
  }
  const u = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  u.setPixelRatio(Math.min(window.devicePixelRatio || 1, hd))
  u.shadowMap.enabled = true
  u.shadowMap.type = 2
  u.shadowMap.autoUpdate = false
  r.prepend(u.domElement)
  u.domElement.setAttribute('aria-label', t.text.canvasAria)
  u.domElement.setAttribute('role', 'img')
  const d = new Scene()
  const f = new PerspectiveCamera(40, 1, 0.5, 2000)
  d.add(new HemisphereLight(16777215, 8952234, 0.78))
  const p = new DirectionalLight(16777215, 0.6)
  p.position.set(-60, 120, 80)
  p.castShadow = true
  p.shadow.mapSize.set(2048, 2048)
  p.shadow.camera.left = -80
  p.shadow.camera.right = 80
  p.shadow.camera.top = 80
  p.shadow.camera.bottom = -80
  p.shadow.camera.near = 10
  p.shadow.camera.far = 320
  p.shadow.bias = -6e-4
  p.shadow.radius = 3
  d.add(p)
  const m = new DirectionalLight(14411775, 0.22)
  m.position.set(80, 60, -70)
  d.add(m)
  let h = ld()
  const g = new Color()
  let _ = cd()
  const v = document.createElement('canvas')
  v.width = v.height = 1024
  const y = new CanvasTexture(v)
  y.anisotropy = Math.min(8, u.capabilities.getMaxAnisotropy())
  function b() {
    const e = v.getContext('2d')
    if (!e) return
    const t = v.width
    e.clearRect(0, 0, t, t)
    e.fillStyle = h.bg
    e.fillRect(0, 0, t, t)
    e.strokeStyle = h.wall
    e.globalAlpha = _ ? 0.22 : 0.16
    e.lineWidth = 1.2
    const n = (t / 320) * 5
    e.beginPath()
    for (let r = (t / 2) % n; r < t; r += n) (e.moveTo(r, 0), e.lineTo(r, t), e.moveTo(0, r), e.lineTo(t, r))
    e.stroke()
    e.globalAlpha = 1
    e.globalCompositeOperation = 'destination-in'
    const r = e.createRadialGradient(t / 2, t / 2, t * 0.18, t / 2, t / 2, t / 2)
    r.addColorStop(0, 'rgba(0,0,0,1)')
    r.addColorStop(1, 'rgba(0,0,0,0)')
    e.fillStyle = r
    e.fillRect(0, 0, t, t)
    e.globalCompositeOperation = 'source-over'
    y.needsUpdate = true
  }
  b()
  const x = new Mesh(
    new PlaneGeometry(320, 320),
    new MeshLambertMaterial({
      map: y,
      transparent: true,
      depthWrite: false,
    }),
  )
  x.rotation.x = -Math.PI / 2
  x.position.y = -0.4
  x.receiveShadow = true
  x.renderOrder = -2
  d.add(x)
  const S = {
    areas: {},
    devs: {},
    floors: {},
    statics: [],
    cam: {
      theta: -0.72,
      phi: 0.95,
      r: 160,
      tx: 0,
      ty: 4,
      tz: 0,
    },
    camReq: -1,
    explode: null,
    floorsShown: '',
    raf: 0,
    dirty: true,
    shadow: true,
    lastAmb: 0,
    dprCap: hd,
    ft: 0,
    nf: 0,
    lastDirty: 0,
    pick: [],
    lbl: new Map(),
    chips: [],
    fy: {},
    off: [],
    hoverId: null,
    selId: null,
    pop: null,
    lod: 0,
    tween: null,
    w: 0,
    h: 0,
    dpr: 0,
    measure: true,
    freeze: false,
    hoverFreeze: false,
    pendingRefresh: false,
    camKey: '',
    obstacles: [],
    selPulse: 0,
    lodHidden: 0,
    layerHidden: 0,
    statsKey: '',
    beginDrag: null,
    disposed: false,
  }
  const C = {
    tile: new BoxGeometry(1, 1, 1),
    sphere: new SphereGeometry(0.62, 18, 12),
    pin: new CylinderGeometry(0.06, 0.06, 1, 6),
    ac: new BoxGeometry(1.5, 0.45, 0.9),
    cone: new ConeGeometry(0.7, 1.2, 4),
    tank: new CylinderGeometry(1.25, 1.25, 3.6, 24),
    box: new BoxGeometry(1, 1, 1),
    halo: new RingGeometry(1.1, 1.7, 40),
  }
  I.forEach((e) => {
    const t = new Group()
    t.userData.floor = e.id
    d.add(t)
    S.floors[e.id] = t
  })
  ;['F1', 'F2'].forEach((e) => {
    const t = (z[e] ?? []).find((e) => e.kind === 'outline')
    if (!t) return
    const [n, r, i, a] = t.m
    const [o, s] = fd(n + i / 2, r + a / 2)
    const c = new Mesh(
      C.tile,
      new MeshLambertMaterial({
        color: h.body,
        transparent: true,
        opacity: e === 'F1' ? 0.9 : 0.55,
      }),
    )
    c.scale.set(i, 0.3, a)
    c.position.set(o, -0.18, s)
    c.userData.kind = 'slab'
    c.receiveShadow = true
    c.castShadow = e === 'F2'
    S.floors[e].add(c)
    const l = new LineSegments(
      new EdgesGeometry(C.tile),
      new LineBasicMaterial({
        color: h.wall,
      }),
    )
    l.scale.copy(c.scale)
    l.position.copy(c.position)
    l.userData.kind = 'wall'
    S.floors[e].add(l)
  })
  const w = (z.F1 ?? []).find((e) => e.kind === 'outline')
  const T = new MeshLambertMaterial({
    color: h.site,
  })
  const E = new MeshPhongMaterial({
    color: h.tree,
    flatShading: true,
    shininess: 0,
  })
  const D = new MeshLambertMaterial({
    color: h.trunk,
  })
  if (w) {
    const [e, t, n, r] = w.m
    const [i, a] = fd(e + n / 2, t + r / 2)
    const o = new Mesh(C.tile, T)
    o.scale.set(n + 18, 0.1, r + 18)
    o.position.set(i, -0.36, a)
    o.receiveShadow = true
    o.userData.kind = 'site'
    d.add(o)
    const s = new IcosahedronGeometry(1.9, 0)
    const c = new CylinderGeometry(0.22, 0.3, 1.6, 6)
    const l = []
    for (let i = e - 9 - 3; i <= e + n + 9 + 3; i += 8.5) l.push([i, t + r + 9 + 3.2])
    for (let i = t + 4; i <= t + r + 9; i += 9) l.push([e - 9 - 3.2, i], [e + n + 9 + 3.2, i])
    for (let r = e - 9 - 3; r <= e + n + 9 + 3; r += 11) l.push([r, t - 9 - 3.2])
    const u = N.filter((e) => e.floorId === 'F1' && e.kind === 'outdoor')
    l.filter(
      ([e, t]) =>
        !u.some(
          (n) => e > n.m[0] - 3 && e < n.m[0] + n.m[2] + 3 && t > n.m[1] - 3 && t < n.m[1] + n.m[3] + 3,
        ),
    ).forEach(([e, t], n) => {
      const [r, i] = fd(e, t)
      const a = 0.8 + ((n * 37) % 10) / 25
      const o = new Mesh(c, D)
      o.position.set(r, 0.4 * a, i)
      o.scale.setScalar(a)
      const l = new Mesh(s, E)
      l.position.set(r, 2.6 * a, i)
      l.scale.set(a, a * 1.15, a)
      l.rotation.y = n
      l.castShadow = o.castShadow = true
      o.userData.kind = l.userData.kind = 'tree'
      d.add(o, l)
    })
  }
  const ee = new MeshLambertMaterial({
    color: h.wall3d,
  })
  const te = (e, t, n, r, i, a, o, s = ee) => {
    const [c, l] = fd(t, n)
    const [u, d] = fd(r, i)
    const f = new Mesh(C.box, s)
    f.scale.set(Math.max(o, Math.abs(u - c)), a, Math.max(o, Math.abs(d - l)))
    f.position.set((c + u) / 2, a / 2, (l + d) / 2)
    f.castShadow = true
    f.receiveShadow = true
    f.userData.kind = 'wall3d'
    S.floors[e].add(f)
    return f
  }
  ;['F1', 'F2'].forEach((e) => {
    const t = (z[e] ?? []).find((e) => e.kind === 'outline')
    if (!t) return
    const [n, r, i, a] = t.m
    const o = e === 'F1' ? 1.9 : 1.6
    te(e, n, r, n + i, r, o, 0.45)
    te(e, n, r + a, n + i, r + a, o, 0.45)
    te(e, n, r, n, r + a, o, 0.45)
    te(e, n + i, r, n + i, r + a, o, 0.45)
  })
  N.forEach((e) => {
    const [t, n, r, i] = e.m
    const [a, o] = fd(t + r / 2, n + i / 2)
    const s = e.kind === 'roof' ? 4.2 : 0
    const c = new Mesh(
      C.tile,
      new MeshLambertMaterial({
        color: h[e.kind] || h.room,
        emissive: 0,
      }),
    )
    c.scale.set(Math.max(0.2, r - 0.25), 0.14, Math.max(0.2, i - 0.25))
    c.position.set(a, 0.07 + s, o)
    c.userData = {
      kind: 'area',
      id: e.id,
    }
    c.receiveShadow = true
    S.floors[e.floorId].add(c)
    S.pick.push(c)
    let l = null
    let u = null
    if (!['outdoor', 'roof'].includes(e.kind)) {
      const s = e.h3d
      l = new Mesh(
        C.tile,
        new MeshLambertMaterial({
          color: h.wall,
          transparent: true,
          opacity: 0.07,
          depthWrite: false,
        }),
      )
      l.scale.set(r, s, i)
      l.position.set(a, s / 2, o)
      l.userData.kind = 'wallbox'
      u = new LineSegments(
        new EdgesGeometry(C.tile),
        new LineBasicMaterial({
          color: h.wall,
          transparent: true,
          opacity: 0.55,
        }),
      )
      u.scale.copy(l.scale)
      u.position.copy(l.position)
      u.userData.kind = 'wall'
      S.floors[e.floorId].add(l, u)
      const c = e.floorId === 'F1' ? 1.3 : 1.1
      te(e.floorId, t, n, t + r, n, c, 0.18)
      te(e.floorId, t, n + i, t + r, n + i, c, 0.18)
      te(e.floorId, t, n, t, n + i, c, 0.18)
      te(e.floorId, t + r, n, t + r, n + i, c, 0.18)
    }
    S.areas[e.id] = {
      a: e,
      tile: c,
      walls: l,
      edges: u,
    }
  })
  ;['F1', 'F2'].forEach((e) =>
    (z[e] ?? []).forEach((t) => {
      const [n, r, i, a] = t.m
      const [o, s] = fd(n + i / 2, r + a / 2)
      if (t.kind === 'shelf') {
        const t = new Mesh(
          C.box,
          new MeshLambertMaterial({
            color: h.shelf,
          }),
        )
        t.scale.set(i, 6.5, a)
        t.position.set(o, 3.25, s)
        t.userData.kind = 'static'
        t.castShadow = true
        t.receiveShadow = true
        S.floors[e].add(t)
        S.statics.push(t)
      } else if (t.kind === 'rack') {
        const t = new Mesh(
          C.box,
          new MeshLambertMaterial({
            color: h.wall,
          }),
        )
        t.scale.set(0.8, 2.1, 0.8)
        t.position.set(o, 1.05, s)
        t.userData.kind = 'static'
        S.floors[e].add(t)
      }
    }),
  )
  const O = M['2F-ROOF']
  if (O) {
    const [e, t, n, r] = O.m
    const i = new MeshLambertMaterial({
      color: h.pv,
    })
    for (let a = t + 2; a < t + r - 2; a += 3.2) {
      const [t, r] = fd(e + n / 2, a + 1.1)
      const o = new Mesh(C.box, i)
      o.scale.set(n - 5, 0.12, 2.2)
      o.position.set(t, 4.45, r)
      o.rotation.x = -0.12
      o.userData.kind = 'static'
      S.floors.F2.add(o)
    }
  }
  F.filter((e) => e.type !== 'fire_zone').forEach((e) => {
    const [t, n] = fd(e.posM[0], e.posM[1])
    const r = new Group()
    r.userData = {
      kind: 'dev',
      id: e.id,
    }
    const i = new MeshLambertMaterial({
      color: h.ok,
      emissive: 0,
    })
    let a
    if (e.type === 'ac') {
      a = new Mesh(C.ac, i)
    } else
      e.type === 'alarm'
        ? (a = new Mesh(C.cone, i))
        : e.type === 'pm'
          ? ((a = new Mesh(C.box, i)), a.scale.set(0.9, 1.1, 0.5))
          : (a = new Mesh(C.sphere, i))
    a.userData = {
      kind: 'dev',
      id: e.id,
    }
    r.add(a)
    let o = null
    const s = () =>
      new MeshLambertMaterial({
        color: h.body,
      })
    if (
      (e.type === 'mach' && e.kind === 'tank'
        ? ((o = new Mesh(C.tank, s())), (o.position.y = -2.3))
        : e.type === 'mach' && e.kind === 'fm'
          ? ((o = new Mesh(C.box, s())), o.scale.set(2.4, 1.6, 2.2), (o.position.y = -1.7))
          : e.type === 'mach' && (e.kind === 'scr' || e.kind === 'pal')
            ? ((o = new Mesh(C.box, s())), o.scale.set(2.8, 2.2, 2.4), (o.position.y = -1.4))
            : e.type === 'util' &&
              e.kind !== 'solar' &&
              ((o = new Mesh(C.box, s())), o.scale.set(2.6, 2, 1.8), (o.position.y = -2)),
      (a.castShadow = true),
      o &&
        ((o.castShadow = true),
        (o.receiveShadow = true),
        (o.userData = {
          kind: 'dev',
          id: e.id,
        }),
        r.add(o),
        S.pick.push(o)),
      !o && e.type !== 'ac')
    ) {
      const e = new Mesh(
        C.pin,
        new MeshBasicMaterial({
          color: h.wall,
        }),
      )
      e.scale.y = 2.3
      e.position.y = -1.2
      r.add(e)
    }
    const c = new Mesh(
      C.halo,
      new MeshBasicMaterial({
        color: h.warn,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: 2,
      }),
    )
    c.rotation.x = -Math.PI / 2
    c.visible = false
    c.renderOrder = 2
    r.add(c)
    r.position.set(t, 0, n)
    S.floors[e.floorId].add(r)
    S.pick.push(a)
    S.devs[e.id] = {
      d: e,
      grp: r,
      marker: a,
      mat: i,
      body: o,
      base: a.scale.clone(),
      halo: c,
    }
  })
  const k = new Mesh(
    new TorusGeometry(1.25, 0.09, 8, 48),
    new MeshBasicMaterial({
      color: h.sel,
      transparent: true,
      opacity: 0.95,
      depthTest: false,
    }),
  )
  k.rotation.x = Math.PI / 2
  k.renderOrder = 999
  k.visible = false
  const ne = () => ({
    tx: 0,
    tz: 0,
    ty: n.floors === 'F2' ? c('F2') + 4 : n.floors === 'both' && n.explode ? 8 : 4,
  })
  function A() {
    const e = S.cam
    const t = Math.sin(e.phi)
    f.position.set(
      e.tx + e.r * t * Math.sin(e.theta),
      e.ty + e.r * Math.cos(e.phi),
      e.tz + e.r * t * Math.cos(e.theta),
    )
    f.lookAt(e.tx, e.ty, e.tz)
    S.dirty = true
  }
  function re(e, t) {
    const n = {
      ...S.cam,
      ...e,
    }
    const r = n.theta - S.cam.theta
    n.theta = S.cam.theta + Math.atan2(Math.sin(r), Math.cos(r))
    if (!t || pd()) {
      S.tween = null
      Object.assign(S.cam, n)
      A()
    } else {
      S.tween = {
        from: {
          ...S.cam,
        },
        to: n,
        t0: performance.now(),
        dur: t,
      }
      S.dirty = true
    }
  }
  function ie(e) {
    const t = S.tween
    if (!t) return false
    const n = Math.min(1, (e - t.t0) / t.dur)
    const r = _d(n)
    vd.forEach((e) => (S.cam[e] = t.from[e] + (t.to[e] - t.from[e]) * r))
    A()
    if (n >= 1) S.tween = null
    return true
  }
  function ae(e = false) {
    if (e || S.camReq !== n.camReq) {
      re(
        {
          ...(yd[n.cam] ?? yd.iso),
          ...ne(),
        },
        e ? 0 : md.spatial,
      )
      S.camReq = n.camReq
    } else A()
  }
  function oe() {
    if (!t.faceplate()) return 0
    const e = r.getBoundingClientRect()
    const n = document.querySelector('.drawer')
    const i = n ? n.getBoundingClientRect().left : window.innerWidth - 420
    const a = Math.max(0, Math.min(e.width, e.right - i))
    return a > e.width * 0.7 ? 0 : a
  }
  function j(e) {
    const t = S.devs[e]
    if (!t) return
    const n = Math.min(S.tween ? S.tween.to.r : S.cam.r, 95)
    const i = S.tween ? S.tween.to.theta : S.cam.theta
    const a = S.w || r.clientWidth || 1
    const o = 2 * n * Math.tan((f.fov * Math.PI) / 360) * (f.aspect || 1)
    const s = (oe() / 2 / a) * o
    re(
      {
        tx: t.grp.position.x + Math.cos(i) * s,
        ty: l(t.d) - 1.5,
        tz: t.grp.position.z - Math.sin(i) * s,
        r: n,
      },
      md.fly,
    )
  }
  const L = (e, t, n, r) => {
    e.addEventListener(t, n, r)
    S.off.push(() => e.removeEventListener(t, n, r))
  }
  {
    const e = u.domElement
    let t = null
    let n = 0
    const r = new Map()
    const i = () => {
      const e = [...r.values()]
      return e.length < 2 ? 0 : Math.hypot(e[0].x - e[1].x, e[0].y - e[1].y)
    }
    L(e, 'contextmenu', (e) => e.preventDefault())
    L(e, 'pointerdown', (a) => {
      try {
        e.setPointerCapture(a.pointerId)
      } catch {}
      r.set(a.pointerId, {
        x: a.clientX,
        y: a.clientY,
      })
      S.tween = null
      V()
      t = {
        x: a.clientX,
        y: a.clientY,
        btn: a.button,
        shift: a.shiftKey,
        cam: {
          ...S.cam,
        },
        pinch: r.size === 2 ? i() : 0,
      }
      n = 0
    })
    S.beginDrag = (i, a, o, s, c, l) => {
      try {
        e.setPointerCapture(i)
      } catch {}
      r.set(i, {
        x: a,
        y: o,
      })
      S.tween = null
      S.freeze = false
      V()
      t = {
        x: a,
        y: o,
        btn: s,
        shift: c,
        cam: {
          ...S.cam,
        },
        pinch: 0,
      }
      n = 6
      if (l)
        e.dispatchEvent(
          new PointerEvent('pointermove', {
            pointerId: i,
            clientX: l.clientX,
            clientY: l.clientY,
            buttons: l.buttons,
            bubbles: true,
          }),
        )
    }
    L(e, 'pointermove', (e) => {
      if (!t) {
        fe(e)
        return
      }
      r.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
      })
      const a = e.clientX - t.x
      const o = e.clientY - t.y
      if (((n = Math.max(n, Math.abs(a) + Math.abs(o))), r.size === 2 && t.pinch))
        ((S.cam.r = R((t.cam.r * t.pinch) / Math.max(20, i()), 25, 320)), A())
      else {
        if (t.btn === 2 || t.shift) {
          const e = S.cam.r / 600
          const n = Math.cos(S.cam.theta)
          const r = Math.sin(S.cam.theta)
          S.cam.tx = t.cam.tx - (a * n + o * r) * e
          S.cam.tz = t.cam.tz + (a * r - o * n) * e
        } else ((S.cam.theta = t.cam.theta - a * 0.006), (S.cam.phi = R(t.cam.phi - o * 0.005, 0.02, 1.45)))
        A()
      }
    })
    const a = (e) => {
      r.delete(e.pointerId)
      if (t && n < 5 && e.button === 0) de(e)
      if (!r.size) t = null
    }
    L(e, 'pointerup', a)
    L(e, 'pointercancel', a)
    L(e, 'pointerleave', () => {
      if (!t) pe(null)
    })
    L(
      e,
      'wheel',
      (e) => {
        e.preventDefault()
        S.tween = null
        S.cam.r = R(S.cam.r * (e.deltaY > 0 ? 1.1 : 1 / 1.1), 25, 320)
        A()
      },
      {
        passive: false,
      },
    )
  }
  const ce = (e) => {
    let t = e
    for (; t;) {
      if (!t.visible) return false
      t = t.parent
    }
    return true
  }
  const le = new Raycaster()
  function ue(e) {
    const t = u.domElement.getBoundingClientRect()
    const n = new Vector2(((e.clientX - t.left) / t.width) * 2 - 1, -((e.clientY - t.top) / t.height) * 2 + 1)
    le.setFromCamera(n, f)
    const r = le.intersectObjects(
      S.pick.filter((e) => ce(e)),
      false,
    )
    return r.find((e) => e.object.userData.kind === 'dev') ?? r[0] ?? null
  }
  function de(e) {
    const n = ue(e)
    if (!n) return
    const r = n.object.userData
    if (r.kind === 'dev') {
      t.openFp(r.id)
    } else r.kind === 'area' && t.toggleArea(r.id)
  }
  function fe(e) {
    const t = ue(e)
    const n = t && t.object.userData.kind === 'dev' ? t.object.userData.id : null
    u.domElement.style.cursor = t ? 'pointer' : 'grab'
    pe(n)
  }
  function pe(e) {
    if (S.hoverId !== e) {
      S.hoverId = e
      ve()
      be()
    }
  }
  function he(e) {
    const t = performance.now()
    I.forEach((r) => {
      const i = S.floors[r.id]
      const a = c(r.id)
      i.visible = n.floors === 'both' || n.floors === r.id
      if (e || pd() || Math.abs(i.position.y - a) < 0.01) {
        i.position.y = a
        delete S.fy[r.id]
      } else
        S.fy[r.id] = {
          from: i.position.y,
          to: a,
          t0: t,
        }
    })
    S.dirty = true
    S.shadow = true
  }
  function _e() {
    const e = t.data()
    if (!e) return
    S.shadow = true
    const r = t.layers()
    if (cd() !== _) {
      _ = cd()
      h = ld()
      S.statics.forEach((e) => e.material.color.set(h.shelf))
      k.material.color.set(h.sel)
      b()
      ee.color.set(h.wall3d)
      T.color.set(h.site)
      E.color.set(h.tree)
      D.color.set(h.trunk)
    }
    const i = performance.now()
    Object.values(S.areas).forEach((t) => {
      const r = ye(e.model, t.a.id)
      if (r.cls === 'fire' && t.cls !== void 0 && t.cls !== 'fire') t.fireUntil = i + 3200
      t.cls = r.cls
      t.tile.material.color.set(h[t.a.kind] || h.room)
      if (r.cls !== 'ok' && r.cls !== 'fire') {
        t.tile.material.color.lerp(g.set(ud(h, t.a.kind, r.cls)), _ ? 0.5 : 0.6)
      } else t.tile.material.color.set(ud(h, t.a.kind, r.cls))
      const a = r.cls === 'fire'
      t.tile.material.emissive.set(a ? h.alarm : n.area === t.a.id ? h.wall : 0)
      if (!(a && (t.fireUntil ?? 0) > i))
        t.tile.material.emissiveIntensity = a ? 0.35 : n.area === t.a.id ? 0.25 : 0
      if (t.edges) {
        t.edges.material.color.set(
          ['fire', 'alarm'].includes(r.cls) ? h.alarm : r.cls === 'warn' ? h.warn : h.wall,
        )
        t.edges.material.opacity = ['fire', 'alarm', 'warn'].includes(r.cls) || n.area === t.a.id ? 0.95 : 0.5
      }
      if (t.walls) {
        t.walls.material.color.set(['fire', 'alarm'].includes(r.cls) ? h.alarm : h.wall)
        t.walls.material.opacity = ['fire', 'alarm'].includes(r.cls) ? 0.14 : 0.06
      }
    })
    const a = t.faceplate()
    Object.values(S.devs).forEach((t) => {
      const n = e.model.state(t.d.id)
      t.st = n
      t.mat.color.set(dd(h, n))
      const o = a === t.d.id
      t.grp.visible = r.has(se(t.d)) || o
      const [s, u] = fd(t.d.posM[0], t.d.posM[1])
      if (t.grp.parent !== S.floors[t.d.floorId]) S.floors[t.d.floorId].add(t.grp)
      t.grp.position.set(s, l(t.d) - c(t.d.floorId), u)
      t.grp.scale.setScalar(o ? 1.6 : 1)
      t.hot = Dd.includes(n.status)
      const d = ['warning', 'trouble', 'supervisory'].includes(n.status)
      t.halo.visible = (t.hot || d) && t.grp.visible
      if (t.halo.visible) {
        t.halo.material.color.set(t.hot ? h.alarm : h.warn)
        t.halo.position.y = -(l(t.d) - c(t.d.floorId)) + 0.24 + (M[t.d.areaId]?.kind === 'roof' ? 4.2 : 0)
      }
      if (t.prevSt !== n.status) {
        if (t.prevSt !== void 0 && (t.hot || ['warning', 'trouble'].includes(n.status)))
          t.pulseUntil = i + 2100
        t.prevSt = n.status
      }
    })
    ve()
  }
  function ve() {
    const e = t.faceplate()
    Object.values(S.devs).forEach((t) => {
      const n = t.d.id === e
      const r = t.d.id === S.hoverId
      t.mat.emissive.set(n || r ? h.sel : 0)
      t.mat.emissiveIntensity = n ? 0.55 : r ? 0.3 : 0
    })
    const n = e ? S.devs[e] : void 0
    if (n) {
      if (k.parent !== n.grp) n.grp.add(k)
      k.visible = true
    } else k.visible = false
    S.dirty = true
  }
  function be() {
    if (S.freeze) {
      S.pendingRefresh = true
      return
    }
    S.pendingRefresh = false
    const e = t.data()
    if (!e) return
    const r = t.labelMode()
    const a = t.faceplate()
    const o = S.lod
    const s = new Map()
    let c = 0
    let l = 0
    const u = document.activeElement
    const d = u?.classList?.contains('v3d-lbl') ? (u.dataset.id ?? null) : null
    if (n.names)
      Object.values(S.areas).forEach((e) => {
        if ((e.a.key || n.area === e.a.id) && S.floors[e.a.floorId].visible)
          s.set('a:' + e.a.id, {
            kind: 'area',
            id: e.a.id,
            obj: e.tile,
            off: 0.35,
            text: e.a.name.split(' (')[0],
            cls: 'v3d-area a-' + e.cls + (a ? ' is-dim' : ''),
            prio: n.area === e.a.id ? 160 : 120,
          })
      })
    Object.values(S.devs).forEach((i) => {
      if (!S.floors[i.d.floorId].visible || !i.st) return
      if (!i.grp.visible) {
        l++
        return
      }
      const u = a === i.d.id
      const f = S.hoverId === i.d.id || d === i.d.id
      const p = bd(i.st)
      const m = p > 100
      const h = !!(n.area && n.area === i.d.areaId)
      let g = false
      if (!(u || f || m)) {
        if (!(r === 'all' || h)) return
        if (o === 0 && !h) {
          c++
          return
        }
        g = o < 2
      }
      const _ = u ? 1000 : m ? p : f ? xd : h ? Cd : 100
      const v = me(i.d, e.model, e.snap, t.tr, `${t.floorName(i.d.floorId)} › ${t.areaName(i.d.areaId)}`)
      const y = g ? v.short : v.text
      const b = a && !u && p < 800 ? ' is-dim' : ''
      const x = `v3d-lbl st-${ge(i.st.status)}${i.st.quality === 'good' ? '' : ' is-stale'}${u ? ' is-sel' : ''}${f ? ' is-hov' : ''}${p >= 800 ? ' is-hot' : p >= 600 ? ' is-warm' : ''}${g ? ' is-cmp' : ''}${b}`
      s.set('d:' + i.d.id, {
        kind: 'dev',
        id: i.d.id,
        obj: i.grp,
        off: u ? 1.7 : 1.1,
        text: y,
        cls: x,
        prio: _,
        sel: u,
        label: v.aria,
      })
    })
    S.lodHidden = c
    S.layerHidden = l
    i.classList.toggle('has-sel', !!a)
    S.lbl.forEach((e, t) => {
      if (!s.has(t)) {
        if (e.el.matches(':hover')) S.hoverFreeze = false
        e.el.remove()
        S.lbl.delete(t)
      }
    })
    s.forEach((e, t) => {
      let n = S.lbl.get(t)
      if (!n) {
        const r = document.createElement(e.kind === 'area' ? 'span' : 'button')
        if (e.kind === 'dev') {
          r.type = 'button'
          r.dataset.id = e.id
        }
        r.style.visibility = 'hidden'
        i.appendChild(r)
        n = {
          key: t,
          el: r,
          kind: e.kind,
          id: e.id,
          w: 0,
          h: 0,
          tx: null,
          slot: null,
          obj: e.obj,
          off: e.off,
          prio: e.prio,
          ax: 0,
          ay: 0,
          z: 0,
          p: 0,
        }
        S.lbl.set(t, n)
        S.measure = true
      }
      if (n.text !== e.text) {
        n.el.textContent = e.text
        n.text = e.text
        S.measure = true
      }
      if (n.cls !== e.cls) {
        n.el.className = e.cls
        n.cls = e.cls
        S.measure = true
      }
      if (e.kind === 'dev' && n.sel !== e.sel) {
        n.el.setAttribute('aria-pressed', e.sel ? 'true' : 'false')
        n.sel = e.sel
      }
      if (e.kind === 'dev' && n.aria !== e.label) {
        n.el.setAttribute('aria-label', e.label)
        n.el.title = e.label
        n.aria = e.label
      }
      n.obj = e.obj
      n.off = e.off
      n.prio = e.prio
    })
    S.dirty = true
  }
  const xe = (e) => {
    const t = e.w / 2 + 12
    const n = e.h + 8
    return [
      [0, 0],
      [0, -n],
      [t, n / 2 + 2],
      [-t, n / 2 + 2],
      [0, n + 10],
      [t, -n / 2],
      [-t, -n / 2],
      [0, -2 * n],
      [t, n + 8],
      [-t, n + 8],
      [2 * t, 0],
      [-2 * t, 0],
    ]
  }
  const Se = new Vector3()
  function Ce() {
    if (S.freeze) return
    const e = S.w || r.clientWidth
    const n = S.h || r.clientHeight
    const c =
      vd.map((e) => S.cam[e].toFixed(3)).join(',') +
      `|${e}x${n}|` +
      I.map((e) => S.floors[e.id].position.y.toFixed(2)).join(',')
    if (S.hoverFreeze && c === S.camKey) return
    S.camKey = c
    S.measure &&=
      (S.lbl.forEach((e) => {
        e.w = Math.ceil(e.el.offsetWidth / 12) * 12
        e.h = e.el.offsetHeight
      }),
      false)
    const l = document.activeElement
    const u = []
    S.lbl.forEach((t) => {
      t.obj.getWorldPosition(Se)
      Se.y += t.off
      Se.project(f)
      t.on = !(Se.z > 1 || Se.x < -1.02 || Se.x > 1.02 || Se.y < -1.02 || Se.y > 1.02)
      t.shown = false
      const r = l === t.el
      if (t.on || r) {
        t.ax = ((Se.x + 1) / 2) * e
        t.ay = ((1 - Se.y) / 2) * n
        t.z = Se.z
        if (!t.on) {
          if (Se.z > 1) {
            t.ax = e - t.ax
            t.ay = n - t.ay
          }
          t.ax = R(t.ax, 16, e - 16)
          t.ay = R(t.ay, t.h + 12, n - 8)
        }
        t.p = r ? Math.max(t.prio, Sd) : t.prio
        u.push(t)
      }
    })
    u.sort((e, t) => t.p - e.p || e.z - t.z || (e.key < t.key ? -1 : 1))
    const d = S.obstacles.slice()
    const p = (t) =>
      t.x >= 2 &&
      t.y >= 2 &&
      t.x2 <= e - 2 &&
      t.y2 <= n - 2 &&
      !d.some((e) => t.x < e.x2 + Ed && e.x < t.x2 + Ed && t.y < e.y2 + Ed && e.y < t.y2 + Ed)
    const m = []
    u.forEach((t) => {
      let r = null
      const i = t.kind === 'dev' && t.p < xd
      const a = i ? 5 : 0
      const o = t.kind === 'area' || i ? [[0, 0]] : xe(t)
      const s = t.slot != null && t.slot < o.length ? [t.slot, ...o.keys()] : [...o.keys()]
      t.slotNew = null
      t.forced = false
      for (let e of s) {
        const [n, i] = o[e]
        const s = t.ax - t.w / 2 + n
        const c = t.ay - 4 - t.h + i
        const l = {
          x: s,
          y: c,
          x2: s + t.w,
          y2: c + t.h,
        }
        if (
          p(
            a
              ? {
                  x: s - a,
                  y: c - a,
                  x2: l.x2 + a,
                  y2: l.y2 + a,
                }
              : l,
          )
        ) {
          r = l
          t.lead = !!(n || i)
          t.slotNew = e
          break
        }
      }
      if (((t.slot = t.slotNew ?? null), !r && t.p >= 1000)) {
        const i = R(t.ax - t.w / 2, 2, e - t.w - 2)
        const a = R(t.ay - 4 - t.h, 2, n - t.h - 2)
        r = {
          x: i,
          y: a,
          x2: i + t.w,
          y2: a + t.h,
        }
        t.lead = true
      } else if (!r && t.el === l) {
        const i = R(t.ax - t.w / 2, 2, e - t.w - 2)
        const a = R(t.ay - 4 - t.h, 2, n - t.h - 2)
        r = {
          x: i,
          y: a,
          x2: i + t.w,
          y2: a + t.h,
        }
        t.lead = false
        t.forced = true
      }
      if (r) {
        d.push(r)
        t.rect = r
        t.shown = true
      } else t.kind === 'dev' && m.push(t)
    })
    const h = []
    m.forEach((e) => {
      let t = h.find((t) => Math.hypot(t.ax - e.ax, t.ay - e.ay) < 60)
      if (!t) {
        t = {
          ax: e.ax,
          ay: e.ay,
          m: [],
        }
        h.push(t)
      }
      t.m.push(e)
    })
    const g = (e) => 30 + 7 * (String(e).length - 1)
    const _ = []
    h.forEach((e) => {
      const t = g(e.m.length)
      for (let [n, r] of [
        [0, 0],
        [0, -28],
        [t + 6, 0],
        [-t - 6, 0],
        [0, 28],
        [t + 6, -28],
        [-t - 6, -28],
        [t + 6, 28],
        [-t - 6, 28],
      ]) {
        const i = e.ax - t / 2 + n
        const a = e.ay - 11 + r
        const o = {
          x: i,
          y: a,
          x2: i + t + 8,
          y2: a + 22,
        }
        if (p(o)) {
          e.rect = o
          d.push(o)
          _.push(e)
          break
        }
      }
    })
    h.filter((e) => !e.rect).forEach((t) => {
      let r = null
      let i = 1 / 0
      if (
        (_.forEach((e) => {
          const n = Math.hypot(e.ax - t.ax, e.ay - t.ay)
          if (n < i) {
            i = n
            r = e
          }
        }),
        r)
      )
        r.m.push(...t.m)
      else {
        for (let r = 8; r < n - 22 && !t.rect; r += 24)
          for (let n = 8; n < e - 60 && !t.rect; n += 24) {
            const e = {
              x: n,
              y: r,
              x2: n + 48,
              y2: r + 22,
            }
            if (p(e)) {
              t.rect = e
              d.push(e)
              _.push(t)
            }
          }
        if (!t.rect) {
          t.rect = {
            x: 8,
            y: 8,
            x2: 56,
            y2: 30,
          }
          _.push(t)
        }
      }
    })
    let v = ''
    let y = ''
    let b = ''
    S.lbl.forEach((e) => {
      if (!e.shown) {
        if (e.vis !== false) {
          e.el.style.visibility = 'hidden'
          e.vis = false
        }
        return
      }
      const t = Math.round(e.rect.x)
      const n = Math.round(e.rect.y)
      if (
        ((e.tx !== t || e.ty !== n) &&
          ((e.el.style.transform = `translate(${t}px,${n}px)`), (e.tx = t), (e.ty = n)),
        e.vis !== true && ((e.el.style.visibility = ''), (e.vis = true)),
        e.isForced !== e.forced &&
          (e.el.classList.toggle('is-fcs-forced', !!e.forced), (e.isForced = e.forced)),
        e.lead && e.kind === 'dev')
      ) {
        const t = R(e.ax, e.rect.x, e.rect.x2)
        const n = R(e.ay, e.rect.y, e.rect.y2)
        const r = `M${e.ax.toFixed(1)} ${e.ay.toFixed(1)}L${t.toFixed(1)} ${n.toFixed(1)}m-0 0M${(e.ax - 2).toFixed(1)} ${e.ay.toFixed(1)}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`
        if (e.p >= 1000) {
          y += r
        } else e.p >= 600 ? (b += r) : (v += r)
      }
    })
    if (a.getAttribute('d') !== v) a.setAttribute('d', v)
    if (s.getAttribute('d') !== y) s.setAttribute('d', y)
    if (o.getAttribute('d') !== b) o.setAttribute('d', b)
    _.forEach((e, n) => {
      let r = S.chips[n]
      if (!r) {
        r = document.createElement('button')
        r.type = 'button'
        r.className = 'v3d-cl'
        r.setAttribute('aria-haspopup', 'dialog')
        i.appendChild(r)
        S.chips[n] = r
      }
      e.m.sort((e, t) => t.prio - e.prio || (e.id < t.id ? -1 : 1))
      const a = e.m.map((e) => e.id).join(',')
      const o = e.m[0].cls?.match(/st-(\w+)/)
      const s = `v3d-cl st-${o ? o[1] : 'ok'}${e.m.some((e) => e.prio >= 800) ? ' is-hot' : ''}${e.m.every((e) => e.prio < xd) ? ' is-nrm' : ''}`
      if (r.dataset.ids !== a) {
        r.dataset.ids = a
        r.textContent = `+${e.m.length}`
        r.setAttribute(
          'aria-label',
          t.text.clusterAria(
            e.m.length,
            e.m
              .slice(0, 6)
              .map((e) => e.id)
              .join(', ') + (e.m.length > 6 ? ' …' : ''),
          ),
        )
        r.title = e.m.map((e) => e.id).join(', ')
      }
      if (r.className !== s) r.className = s
      const c = g(e.m.length)
      const l = `translate(${Math.round(e.rect.x)}px,${Math.round(e.rect.y)}px)`
      if (r.style.transform !== l) r.style.transform = l
      if (r.style.width !== c + 'px') r.style.width = c + 'px'
      r.style.visibility = ''
    })
    for (let e = _.length; e < S.chips.length; e++)
      S.chips[e].style.visibility !== 'hidden' &&
        ((S.chips[e].style.visibility = 'hidden'), (S.chips[e].dataset.ids = ''))
    const x = {
      shown: u.filter((e) => e.shown && e.kind === 'dev').length,
      clustered: m.length,
      clusters: _.length,
      lod: S.lod,
      lodHidden: S.lodHidden,
      layerHidden: S.layerHidden,
    }
    const C = JSON.stringify(x)
    if (C !== S.statsKey) {
      S.statsKey = C
      t.onStats(x)
    }
  }
  function B(e) {
    const n = (e.dataset.ids || '').split(',').filter(Boolean)
    if (!n.length) return
    const i = r.getBoundingClientRect()
    const a = e.getBoundingClientRect()
    S.pop = {
      ids: n,
      x: a.left - i.left,
      y: a.bottom - i.top,
      top: a.top - i.top,
      chip: e,
    }
    t.onPop(S.pop)
  }
  function V(e = false) {
    if (!S.pop) return
    const n = S.pop.chip
    S.pop = null
    t.onPop(null)
    if (e && n && n.style.visibility !== 'hidden') n.focus()
  }
  function H() {
    const t = Math.min(window.devicePixelRatio || 1, S.dprCap)
    if (S.dpr !== t) {
      S.dpr = t
      u.setPixelRatio(t)
      S.w = 0
    }
    const n = r.clientWidth
    const i = r.clientHeight
    if (!n || !i || (S.w === n && S.h === i)) return
    S.w = n
    S.h = i
    u.setSize(n, i, false)
    f.aspect = n / i
    f.updateProjectionMatrix()
    const a = e.querySelector('.plan-zoom')
    if (a) {
      const e = r.getBoundingClientRect()
      const t = a.getBoundingClientRect()
      S.obstacles = [
        {
          x: t.left - e.left,
          y: t.top - e.top,
          x2: t.right - e.left,
          y2: t.bottom - e.top,
        },
      ]
    }
    S.measure = true
    S.dirty = true
  }
  function we(e) {
    const t = e - S.lastDirty
    S.lastDirty = e
    if (!(t > 120)) {
      S.ft = S.nf ? S.ft * 0.85 + t * 0.15 : t
      S.nf++
      if (S.nf >= 24 && S.ft > 45 && S.dprCap > 1) {
        S.dprCap = Math.max(1, S.dprCap - 0.25)
        S.nf = 0
        H()
      }
    }
  }
  function Te() {
    if (S.disposed || ((S.raf = requestAnimationFrame(Te)), document.hidden)) return
    const e = pd()
    const t = performance.now()
    const n = t / 1000
    ie(t)
    let r = false
    Object.keys(S.fy).forEach((e) => {
      const n = S.fy[e]
      const r = Math.min(1, (t - n.t0) / md.spatial)
      S.floors[e].position.y = n.from + (n.to - n.from) * _d(r)
      if (r >= 1) delete S.fy[e]
      S.dirty = true
      S.shadow = true
    })
    Object.values(S.devs).forEach((i) => {
      const a = i.hot ? 1.22 : 1
      if (!e && (i.pulseUntil ?? 0) > t && i.grp.visible) {
        i.marker.scale.copy(i.base).multiplyScalar(a * (1 + 0.3 * (0.5 + 0.5 * Math.sin(n * 6))))
        i.scaled = true
        r = true
      } else
        (i.scaled || i.k !== a) &&
          (i.marker.scale.copy(i.base).multiplyScalar(a),
          (i.scaled = false),
          (i.k = a),
          (S.dirty = true),
          (S.shadow = true))
    })
    let i = false
    if (
      (Object.values(S.devs).forEach((t) => {
        if (!t.halo.visible) return
        i = true
        const r = e ? 1 : 1 + 0.35 * (0.5 + 0.5 * Math.sin(n * (t.hot ? 5 : 3)))
        t.halo.scale.setScalar(r)
        t.halo.material.opacity = e ? 0.5 : 0.65 - (0.3 * (r - 1)) / 0.35
      }),
      i && !e && (r = true),
      Object.values(S.areas).forEach((i) => {
        if (i.cls === 'fire')
          !e && (i.fireUntil ?? 0) > t
            ? ((i.tile.material.emissiveIntensity = 0.3 + 0.25 * Math.sin(n * 4)),
              (i.firePulse = true),
              (r = true))
            : i.firePulse &&
              ((i.tile.material.emissiveIntensity = 0.35), (i.firePulse = false), (S.dirty = true))
      }),
      S.selPulse)
    ) {
      const n = (t - S.selPulse) / md.confirm
      if (n < 1 && !e) {
        k.scale.setScalar(1 + 0.9 * (1 - _d(n)))
        k.material.opacity = 0.35 + 0.6 * _d(n)
        r = true
      } else {
        k.scale.setScalar(1)
        k.material.opacity = 0.95
        S.selPulse = 0
        S.dirty = true
      }
    }
    const a = Td(S.cam.r, S.lod)
    if (a !== S.lod) {
      S.lod = a
      be()
    }
    if (!(!S.dirty && (!r || t - S.lastAmb < gd))) {
      S.shadow &&= ((u.shadowMap.needsUpdate = true), false)
      u.render(d, f)
      S.lastAmb = t
      if (S.dirty) {
        Ce()
        we(t)
      }
      S.dirty = false
    }
  }
  {
    L(
      e,
      'pointerdown',
      (e) => {
        if (e.target.closest('.v3d-labels, .v3d-pop')) S.freeze = true
      },
      true,
    )
    const n = () => {
      if (S.freeze)
        setTimeout(() => {
          if (!S.disposed) {
            S.freeze = false
            S.dirty = true
            if (S.pendingRefresh) Ee()
          }
        }, 0)
    }
    L(window, 'pointerup', n, true)
    L(window, 'pointercancel', n, true)
    L(i, 'pointerdown', (e) => {
      if (!e.target.closest('.v3d-lbl, .v3d-cl') || (e.button !== 0 && e.button !== 2)) return
      S.tween &&= null
      const t = e.clientX
      const n = e.clientY
      const r = e.pointerId
      const i = e.button
      const a = e.shiftKey
      const o = (e) => {
        if (!(e.pointerId !== r || Math.abs(e.clientX - t) + Math.abs(e.clientY - n) < 6)) {
          s()
          S.beginDrag?.(r, t, n, i, a, e)
        }
      }
      const s = () => {
        window.removeEventListener('pointermove', o, true)
        window.removeEventListener('pointerup', s, true)
        window.removeEventListener('pointercancel', s, true)
      }
      window.addEventListener('pointermove', o, true)
      window.addEventListener('pointerup', s, true)
      window.addEventListener('pointercancel', s, true)
    })
    L(i, 'pointerover', (e) => {
      const t = e.target.closest('.v3d-lbl, .v3d-cl')
      if (t) {
        S.hoverFreeze = true
        pe(t.dataset.id || null)
      }
    })
    L(i, 'pointerout', (e) => {
      const t = e.relatedTarget
      const n = t?.closest ? t.closest('.v3d-lbl, .v3d-cl') : null
      if (n) {
        pe(n.dataset.id || null)
      } else {
        S.hoverFreeze = false
        S.dirty = true
        pe(null)
      }
    })
    L(i, 'focusin', (e) => {
      const t = e.target.closest('.v3d-lbl')
      if (t) pe(t.dataset.id ?? null)
    })
    L(i, 'focusout', (e) => {
      const t = e.relatedTarget
      if (!S.hoverFreeze && !t?.closest?.('.v3d-lbl')) pe(null)
      setTimeout(() => {
        if (!S.disposed) be()
      }, 0)
    })
    L(i, 'click', (e) => {
      const n = e.target.closest('.v3d-cl')
      if (n) {
        e.stopPropagation()
        if (S.pop && S.pop.chip === n) {
          V(true)
        } else B(n)
        return
      }
      const r = e.target.closest('.v3d-lbl')
      if (r?.dataset.id) t.openFp(r.dataset.id)
    })
    const a = new ResizeObserver(() => {
      if (!S.disposed) {
        H()
        S.dirty = true
      }
    })
    a.observe(r)
    S.off.push(() => a.disconnect())
    L(document, 'visibilitychange', () => {
      if (!document.hidden) S.dirty = true
    })
  }
  function Ee() {
    if (S.disposed || S.freeze) {
      S.pendingRefresh = true
      return
    }
    const e = t.faceplate()
    const r = e && S.devs[e] ? e : null
    if (r && r !== S.selId) {
      const e = S.devs[r].d
      if (n.floors !== 'both' && n.floors !== e.floorId) n.floors = e.floorId
    }
    if (S.explode !== n.explode || S.floorsShown !== n.floors) {
      const e = S.explode === null
      S.explode = n.explode
      S.floorsShown = n.floors
      he(e)
      if (!e && (!r || r === S.selId))
        re(
          {
            ty: ne().ty,
          },
          md.spatial,
        )
    }
    if (S.camReq !== n.camReq) ae()
    n.zoomReq &&=
      (re(
        {
          r: R((S.tween ? S.tween.to.r : S.cam.r) * (n.zoomReq === 'in' ? 0.8 : 1.25), 25, 320),
        },
        220,
      ),
      null)
    H()
    _e()
    if (r !== S.selId) {
      S.selId = r
      V()
      if (r) {
        j(r)
        S.selPulse = performance.now()
      }
    }
    be()
  }
  function De() {
    if (!S.disposed) {
      S.disposed = true
      cancelAnimationFrame(S.raf)
      y.dispose()
      S.off.forEach((e) => e())
      S.lbl.forEach((e) => e.el.remove())
      S.chips.forEach((e) => e.remove())
      d.traverse((e) => {
        const t = e
        if (t.geometry) t.geometry.dispose()
        const n = t.material
        if (Array.isArray(n)) {
          n.forEach((e) => e.dispose())
        } else n?.dispose()
      })
      try {
        u.dispose()
        u.forceContextLoss()
      } catch {}
      u.domElement.remove()
    }
  }
  S.explode = null
  Ee()
  ae(true)
  H()
  Te()
  return {
    update: Ee,
    dispose: De,
    closePop: () => V(true),
    refreshLabels: be,
  }
}
</script>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import {
  BoxGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  RingGeometry,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import BmsStatusChip from '../components/bms/BmsStatusChip.vue'
import BmsValue from '../components/bms/BmsValue.vue'
import {
  IconCheckCircle,
  IconCube,
  IconEye,
  IconFit,
  IconFloor,
  IconLayers,
  IconPin,
  IconRotate,
  IconSearch_ as IconSearch,
  IconX,
  IconZoomIn,
  IconZoomOut,
  defineIcon,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import {
  _ as F,
  ae as P,
  c as I,
  d as N,
  e as oe,
  ee as z,
  ge as L,
  he as R,
  ie as M,
  ve as se,
  w as j,
} from '../lib/bms.js'
import { Xl as ge, Zl as ue, _u as me, du as ye, fu as Se, ku as _e, nu as pe } from '../lib/bmsStatus.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
const { t } = useI18n()
const { snapshot, model, tr, bt, floorName, areaName } = useBms()
const B = useBmsUiStore()
const V = B.v3d
const H = B.floor
const we = useBmsActions()
const Te = () => L.slice()
const Ee = {
  all: {
    layers: Te,
    labels: 'all',
  },
  hvac: {
    layers: () => ['ac', 'temp'],
    labels: 'all',
  },
  energy: {
    layers: () => ['pm', 'util'],
    labels: 'all',
  },
  alarm: {
    layers: Te,
    labels: 'auto',
  },
}
const De = computed(() => {
  const e = H.layers
  return (
    Object.keys(Ee).find((t_) => {
      const n = Ee[t_]
      const r = n.layers()
      return n.labels === H.labels && r.length === e.size && r.every((t_2) => e.has(t_2))
    }) ?? 'custom'
  )
})
function Oe(e) {
  const t_3 = Ee[e]
  if (t_3) {
    H.layers = new Set(t_3.layers())
    H.labels = t_3.labels
  }
}
const ke = (e) => t(`plan3d.preset.${e}`)
function Ae(e) {
  if (H.layers.has(e)) {
    H.layers.delete(e)
  } else H.layers.add(e)
}
const je = computed(() =>
  model.value
    ? L.map((e) => ({
        sy: e,
        icon: defineIcon(pe[e]),
        bad: F.filter((t_4) => se(t_4) === e && ue(model.value.state(t_4.id).status) > 0).length,
      }))
    : [],
)
const Me = ['iso', 'top', 'front', 'east']
function Ne(e) {
  V.cam = e
  V.camReq++
}
const Pe = computed(() => (V.area ? M[V.area] : null))
const Fe = computed(() => (Pe.value && model.value ? ye(model.value, Pe.value.id) : null))
const Ie = computed(() => {
  const e = model.value
  return e
    ? F.filter((e) => e.type !== 'fire_zone')
        .map((t_5) => ({
          d: t_5,
          st: e.state(t_5.id),
        }))
        .filter((e) => ue(e.st.status) > 0 || e.st.quality !== 'good')
        .sort((e, t_6) => ue(t_6.st.status) - ue(e.st.status))
    : []
})
const Le = ref('')
const Re = ref(false)
const ze = ref(-1)
const Be = ref(null)
const Ve = F.filter((e) => e.type !== 'fire_zone')
const He = computed(() => {
  const e = Le.value.trim().toLowerCase()
  return e
    ? Ve.filter((t_7) =>
        `${t_7.id} ${t_7.name} ${t_7.tag ?? ''} ${areaName(t_7.areaId)}`.toLowerCase().includes(e),
      ).slice(0, 8)
    : []
})
function Ue(e) {
  const t_8 = j[e]
  if (t_8) {
    if (V.floors !== 'both' && V.floors !== t_8.floorId) V.floors = t_8.floorId
    V.area = t_8.areaId
    Be.value = e
    B.openFp(e)
  }
}
function We(e) {
  const t_9 = He.value[e]
  if (t_9) {
    Le.value = t_9.id
    Re.value = false
    Ue(t_9.id)
  }
}
function Ge() {
  ze.value = 0
  Re.value = !!Le.value.trim()
  if (!Le.value.trim() && Je.value?.via) B.closeFp()
}
function Ke() {
  setTimeout(() => (Re.value = false), 120)
}
function qe(e) {
  const t_10 = He.value.length
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if ((e.preventDefault(), !Re.value)) {
      ze.value = 0
      Re.value = !!Le.value.trim()
      return
    }
    ze.value = t_10 ? (ze.value + (e.key === 'ArrowDown' ? 1 : t_10 - 1)) % t_10 : -1
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const t_11 = He.value[ze.value]
      ? ze.value
      : He.value.findIndex((e) => e.id.toLowerCase() === Le.value.trim().toLowerCase())
    if (t_11 >= 0) We(t_11)
  } else e.key === 'Escape' && Re.value && (e.stopPropagation(), (Re.value = false))
}
const Je = computed(() => {
  const e = B.faceplate
  const t_12 = e ? j[e] : void 0
  if (!t_12 || t_12.type === 'fire_zone') return null
  const n = se(t_12)
  if (H.layers.has(n)) return null
  const r = De.value
  return {
    id: t_12.id,
    sys: n,
    sysLabel: tr(`bms.system.${n}`),
    filter: r === 'custom' ? t('plan3d.customFilter') : ke(r),
    via: Be.value === t_12.id,
  }
})
watch(
  () => B.faceplate,
  (e) => {
    if (e !== Be.value) Be.value = null
  },
)
const host = ref()
const Xe = shallowRef(null)
const Ze = ref(false)
const Qe = ref(null)
const $e = shallowRef(null)
const popEl = ref()
const tt = ref({
  x: 0,
  y: 0,
})
const nt = ['far', 'mid', 'near']
onMounted(() => {
  if (host.value)
    try {
      Xe.value = Od(host.value, {
        v3d: V,
        layers: () => H.layers,
        labelMode: () => H.labels,
        faceplate: () => B.faceplate,
        data: () =>
          snapshot.value && model.value
            ? {
                snap: snapshot.value,
                model: model.value,
              }
            : null,
        tr,
        areaName,
        floorName,
        openFp: (e) => B.openFp(e),
        toggleArea: (e) => (V.area = V.area === e ? null : e),
        onStats: (e) => (Qe.value = e),
        onPop: (e) => {
          $e.value = e
          if (e) rt(true)
        },
        text: {
          canvasAria: t('plan3d.canvasAria'),
          clusterAria: (e, t_13) =>
            t('plan3d.clusterAria', {
              n: e,
              ids: t_13,
            }),
        },
      })
    } catch {
      Ze.value = true
    }
})
onBeforeUnmount(() => {
  Xe.value?.dispose()
  Xe.value = null
})
watch(
  [
    () => snapshot.value,
    () => ({
      ...V,
    }),
    () => H.layers.size,
    () => [...H.layers].join(),
    () => H.labels,
    () => B.faceplate,
    () => t('plan3d.canvasAria'),
  ],
  () => Xe.value?.update(),
  {
    flush: 'post',
  },
)
async function rt(e) {
  await nextTick()
  const t_14 = popEl.value
  const n = $e.value
  const r = host.value?.querySelector('.v3d-canvas')
  if (!t_14 || !n || !r) return
  const i = r.clientWidth
  const a = r.clientHeight
  const o = t_14.offsetWidth
  const s = t_14.offsetHeight
  tt.value = {
    x: R(n.x, 8, Math.max(8, i - o - 8)),
    y: n.y + 6 + s <= a - 8 ? n.y + 6 : Math.max(8, n.top - 6 - s),
  }
  if (e) t_14.querySelector('button[data-id]')?.focus()
}
function it(e) {
  if (e.key === 'Escape') (e.stopPropagation(), Xe.value?.closePop())
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    const t_15 = [...(popEl.value?.querySelectorAll('button[data-id]') ?? [])]
    t_15[
      (t_15.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : t_15.length - 1)) % t_15.length
    ]?.focus()
  }
}
const at = computed(
  () =>
    !(snapshot.value?.gateway.connected ?? true) ||
    (model.value?.currentAlarms() ?? []).some((e) => e.severity === 'critical'),
)
</script>

<template>
  <div class="page-head">
    <div>
      <h1>{{ t('plan3d.title') }}</h1>
      <p>
        {{ oe.name }} · {{ oe.note }} · {{ t('plan3d.sub') }}<span data-demo-only=""> · </span>
        <span class="tag mock">{{ t('topbar.simulated') }}</span>
      </p>
    </div>
    <div class="right row">
      <button type="button" class="btn" @click="we.gotoPath('/monitoring/floor-plan')">
        <IconFloor class="ic ic-sm" aria-hidden="true" />{{ t('hvac.plan2d') }}</button>
    </div>
  </div>
  <div ref="host" class="fv v3d" :class="{ &quot;has-banner&quot;: at }">
    <section class="card plan-wrap">
      <div class="plan-tools">
        <div class="v3d-tools-dyn">
          <div class="seg sm v3d-preset" role="group" :aria-label="t('plan3d.presetAria')">
            <button
              v-for="t_18 in Object.keys(Ee)"
              :key="t_18"
              type="button"
              :aria-pressed="De === t_18"
              :title="t(`plan3d.presetHint.${t_18}`)"
              @click="Oe(t_18)"
            >
              {{ ke(t_18) }}</button>
            <button type="button" :aria-pressed="De === 'custom'" :title="t('plan3d.presetHint.custom')">{{ ke('custom') }}</button>
          </div>
          <div class="seg-tabs" role="group" :aria-label="t('plan3d.floorsAria')">
            <button
              v-for="t_19 in ['both', 'F1', 'F2']"
              :key="t_19"
              type="button"
              :aria-pressed="V.floors === t_19"
              @click="V.floors = t_19"
            >
              {{ t_19 === 'both' ? '1F + 2F' : floorName(t_19) }}</button>
          </div>
          <div class="seg sm" role="group" :aria-label="t('plan3d.camAria')">
            <button v-for="t_20 in Me" :key="t_20" type="button" :aria-pressed="V.cam === t_20" @click="Ne(t_20)">{{ t(`plan3d.cam.${t_20}`) }}</button>
          </div>
          <label class="row small" style="gap: 6px">
            <input v-model="V.explode" type="checkbox"> {{ t('plan3d.explode') }}</label>
          <label class="row small" style="gap: 6px">
            <input v-model="V.names" type="checkbox"> {{ t('plan3d.names') }}</label>
          <div class="seg sm" role="group" :aria-label="t('plan2d.labelsAria')">
            <button type="button" :aria-pressed="H.labels === 'auto'" @click="H.labels = 'auto'">{{ t('plan3d.labelsAbn') }}</button>
            <button type="button" :aria-pressed="H.labels === 'all'" @click="H.labels = 'all'">{{ t('plan2d.labelsAll') }}</button>
          </div>
          <div class="chips" role="group" :aria-label="t('plan2d.layerAria')">
            <button
              v-for="t_25 in je"
              :key="t_25.sy"
              type="button"
              class="chip"
              :class="{ on: H.layers.has(t_25.sy) }"
              :aria-pressed="H.layers.has(t_25.sy)"
              @click="Ae(t_25.sy)"
            >
              <component :is="t_25.icon" class="ic ic-sm" aria-hidden="true" />{{ tr(`bms.system.${t_25.sy}`) }}<span v-if="t_25.bad" class="pill-n">{{ t_25.bad }}</span>
            </button>
          </div>
        </div>
        <div class="v3d-find" role="search">
          <span class="v3d-find-ic">
            <IconSearch class="ic ic-sm" aria-hidden="true" />
          </span>
          <input
            v-model="Le"
            type="search"
            autocomplete="off"
            spellcheck="false"
            :placeholder="t('plan3d.findPh')"
            :aria-label="t('plan3d.findAria')"
            role="combobox"
            :aria-expanded="Re"
            aria-controls="v3d-qlist"
            aria-autocomplete="list"
            :aria-activedescendant="Re &amp;&amp; ze >= 0 ? `v3d-opt-${ze}` : undefined"
            @input="Ge"
            @focus="Re = !!Le.trim()"
            @blur="Ke"
            @keydown="qe"
          >
          <ul v-if="Re" id="v3d-qlist" class="v3d-qlist" role="listbox" :aria-label="t('plan3d.findResults')">
            <li
              v-for="(t_26, r) in He"
              :id="`v3d-opt-${r}`"
              :key="t_26.id"
              role="option"
              :aria-selected="r === ze"
              :class="{ act: r === ze }"
              @mousedown.prevent="We(r)"
            >
              <component :is="_e(t_26)" class="ic ic-sm" aria-hidden="true" />
              <span class="grow">
                <span class="t1">
                  <b class="mono">{{ t_26.id }}</b> · {{ t_26.name }}</span>
                <span class="t2">{{ floorName(t_26.floorId) }} › {{ areaName(t_26.areaId) }}</span>
              </span>
              <BmsStatusChip v-if="model" :status="model.state(t_26.id).status" />
            </li>
            <template v-if="He.length"></template>
            <li v-else class="empty" role="option" aria-disabled="true">{{ t('plan3d.notFound') }}</li>
          </ul>
        </div>
      </div>
      <div v-if="Je" class="v3d-exc" role="note">
        <IconEye class="ic ic-sm" aria-hidden="true" />
        <span class="grow">{{ t(Je.via ? 'plan3d.excVia' : 'plan3d.excSel', { id: Je.id, filter: Je.filter, sys: Je.sysLabel }) }}</span>
        <button type="button" class="btn btn-sm" @click="Ae(Je.sys)">{{ t('plan3d.openLayer', { sys: Je.sysLabel }) }}</button>
        <button type="button" class="btn btn-sm" @click="B.closeFp()">{{ t('plan3d.cancelExc') }}</button>
      </div>
      <div class="v3d-canvas">
        <div v-if="Ze" class="v3d-fallback">
          <div class="empty">
            <IconCube class="ic" aria-hidden="true" />
            <b>{{ t('plan3d.noWebgl') }}</b>
            <span>{{ t('plan3d.noWebglText') }}</span>
            <button type="button" class="btn btn-primary" @click="we.gotoPath('/monitoring/floor-plan')">{{ t('plan3d.open2d') }}</button>
          </div>
        </div>
        <div class="v3d-labels" :aria-label="t('plan3d.labelsAria')">
          <svg class="v3d-lead" aria-hidden="true">
            <path class="ld nrm"></path>
            <path class="ld hot"></path>
            <path class="ld sel"></path>
          </svg>
        </div>
        <div
          v-if="$e"
          ref="popEl"
          class="v3d-pop"
          role="dialog"
          :aria-label="t('plan3d.popAria')"
          :style="{ transform: `translate(${Math.round(tt.x)}px,${Math.round(tt.y)}px)` }"
          @keydown="it"
        >
          <div class="v3d-pop-h">
            <b>{{ t('plan3d.popTitle', { n: $e.ids.length }) }}</b>
            <span class="small muted">{{ t('plan3d.popSub') }}</span>
            <button type="button" class="icon-btn" :aria-label="t('plan3d.popClose')" @click="Xe?.closePop()">
              <IconX class="ic ic-sm" aria-hidden="true" />
            </button>
          </div>
          <ul class="mini-list">
            <li v-for="t_29 in $e.ids" :key="t_29">
              <button v-if="j[t_29] &amp;&amp; model" type="button" :data-id="t_29" @click="B.openFp(t_29)">
                <component :is="_e(j[t_29])" class="ic ic-sm" aria-hidden="true" />
                <span class="grow">
                  <div class="t1">{{ t_29 }} · {{ j[t_29].name }}</div>
                  <div class="t2">
                    <IconPin class="ic ic-sm" aria-hidden="true" />{{ floorName(j[t_29].floorId) }} › {{ areaName(j[t_29].areaId) }} · <BmsValue :state="model.state(t_29)" />
                  </div>
                </span>
                <BmsStatusChip :status="model.state(t_29).status" />
              </button>
            </li>
          </ul>
        </div>
        <div v-if="Qe" class="v3d-stat" aria-live="off">
          <span class="v3s-p">
            <IconLayers class="ic ic-sm" aria-hidden="true" />
            <b>{{ ke(De) }}</b> · Layer {{ H.layers.size }}/{{ L.length }}</span>
          <span>
            {{ t('plan3d.stat.shown') }} <b>{{ Qe.shown }}</b>
          </span>
          <span v-if="Qe.clustered">
            {{ t('plan3d.stat.grouped') }} <b>{{ Qe.clustered }}</b> · <b>{{ Qe.clusters }}</b> {{ t('plan3d.stat.spots') }}</span>
          <span v-if="Qe.lodHidden" class="v3s-z">
            <IconZoomIn class="ic ic-sm" aria-hidden="true" />{{ t('plan3d.stat.lodHidden') }} <b>{{ Qe.lodHidden }}</b> — {{ t('plan3d.stat.zoomIn') }}</span>
          <span v-if="Qe.layerHidden">
            {{ t('plan3d.stat.layerHidden') }} <b>{{ Qe.layerHidden }}</b>
          </span>
          <span class="v3s-l">{{ t('plan3d.stat.zoom') }}: {{ t(`plan3d.lod.${nt[Qe.lod]}`) }}</span>
        </div>
        <div class="plan-zoom">
          <button type="button" class="icon-btn" :aria-label="t('chart.zoomIn')" @click="V.zoomReq = 'in'">
            <IconZoomIn class="ic" aria-hidden="true" />
          </button>
          <button type="button" class="icon-btn" :aria-label="t('chart.zoomOut')" @click="V.zoomReq = 'out'">
            <IconZoomOut class="ic" aria-hidden="true" />
          </button>
          <button type="button" class="icon-btn" :aria-label="t('plan3d.resetCam')" @click="Ne(V.cam)">
            <IconFit class="ic" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
    <div class="fv-side">
      <section v-if="Pe &amp;&amp; Fe &amp;&amp; model" class="card">
        <div class="card-h">
          <h3>{{ Pe.name }}</h3>
          <button type="button" class="icon-btn right" :aria-label="t('plan2d.clearArea')" @click="V.area = null">
            <IconX class="ic ic-sm" aria-hidden="true" />
          </button>
        </div>
        <div class="card-b small">
          {{ floorName(Pe.floorId) }} · {{ t('plan2d.nDevices', { n: Fe.devs.length }) }} · {{ t('plan3d.status') }} <b>{{ Se(Fe.cls, tr) }}</b>
          <button type="button" class="link-btn" @click="we.gotoArea(Pe.floorId, Pe.id)">{{ t('plan3d.open2dArea') }}</button>
        </div>
        <ul class="mini-list" style="max-height: 260px; overflow: auto">
          <li v-for="t_35 in Fe.devs" :key="t_35.id">
            <button
              type="button"
              :class="{ &quot;is-sel&quot;: B.faceplate === t_35.id }"
              :aria-current="B.faceplate === t_35.id ? 'true' : undefined"
              @click="B.openFp(t_35.id)"
            >
              <component :is="_e(t_35)" class="ic ic-sm" aria-hidden="true" />
              <span class="grow">
                <div class="t1">{{ t_35.id }} · {{ t_35.name }}</div>
                <div class="t2">
                  <BmsValue :state="model.state(t_35.id)" />
                </div>
              </span>
              <BmsStatusChip :status="model.state(t_35.id).status" />
            </button>
          </li>
          <template v-if="Fe.devs.length"></template>
          <li v-else class="small muted" style="padding: 10px 16px">{{ t('plan2d.noDevicesShort') }}</li>
        </ul>
      </section>
      <section class="card">
        <div class="card-h">
          <h3>{{ t('plan3d.abnTitle') }}</h3>
          <span class="pill-n" :class="{ z: !Ie.length }">{{ Ie.length }}</span>
        </div>
        <ul v-if="Ie.length" class="mini-list" style="max-height: 340px; overflow: auto">
          <li v-for="t_36 in Ie.slice(0, 40)" :key="t_36.d.id">
            <button
              type="button"
              :class="{ &quot;is-sel&quot;: B.faceplate === t_36.d.id }"
              :aria-current="B.faceplate === t_36.d.id ? 'true' : undefined"
              @click="B.openFp(t_36.d.id)"
            >
              <component :is="_e(t_36.d)" class="ic ic-sm" aria-hidden="true" />
              <span class="grow">
                <div class="t1">{{ t_36.d.id }} · {{ t_36.d.name }}</div>
                <div class="t2">{{ floorName(t_36.d.floorId) }} › {{ areaName(t_36.d.areaId) }} · {{ bt(t_36.st.detail) }}</div>
              </span>
              <BmsStatusChip :status="t_36.st.status" />
            </button>
          </li>
        </ul>
        <div v-else class="card-b">
          <div class="empty">
            <IconCheckCircle class="ic" aria-hidden="true" />
            <b>{{ t('plan3d.allOk') }}</b>
            <span>{{ t('plan3d.allOkText') }}</span>
          </div>
        </div>
      </section>
      <section class="card">
        <div class="card-h">
          <h3>{{ t('plan3d.howTitle') }}</h3>
        </div>
        <div class="card-b small stack" style="gap: 4px">
          <div>
            <IconRotate class="ic ic-sm" aria-hidden="true" /> {{ t('plan3d.how1') }}</div>
          <div>
            <IconPin class="ic ic-sm" aria-hidden="true" /> {{ t('plan3d.how2') }}</div>
          <div>
            <IconSearch class="ic ic-sm" aria-hidden="true" /> {{ t('plan3d.how3') }}</div>
          <div>
            <IconZoomIn class="ic ic-sm" aria-hidden="true" /> {{ t('plan3d.how4') }}</div>
          <div class="row wrap legend-inline" style="margin-top: 6px">
            <span v-for="t_37 in ['fire', 'alarm', 'warn', 'offline', 'unknown']" :key="t_37" class="lg-sw">
              <i class="sw" :class="`a-${t_37}`"></i>{{ Se(t_37, tr) }}</span>
            <span class="lg-sw">
              <i class="sw dot st"></i>Last known</span>
          </div>
          <div class="muted">{{ t('plan3d.approx') }}</div>
        </div>
      </section>
    </div>
  </div>
</template>
