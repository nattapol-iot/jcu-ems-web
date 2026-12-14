<script setup>
import { withBase } from '../../lib/env.js'
const t = typeof location !== 'undefined' && n(location.pathname)
function n(e) {
  const t = withBase('/')
  const n = e.startsWith(t) ? e.slice(t.length - 1) : e
  return /^\/login\/?$/.test(n)
}
</script>

<template>
  <div v-if="t" class="boot-login" role="status" aria-busy="true">
    <div class="bl-brand bg-brand-700">
      <span class="bl-logo">
        <img :src="withBase('/favicon.ico')" alt>
      </span>
      <span class="bl-ln" style="width: 62%; height: 34px"></span>
      <span class="bl-ln" style="width: 44%; height: 34px"></span>
    </div>
    <div class="bl-form">
      <div class="bl-card">
        <span class="sk-b" style="height:26px;width:45%;"></span>
        <span class="sk-b" style="height:12px;width:30%;margin-top:10px;"></span>
        <span class="sk-b" style="height:42px;"></span>
        <span class="sk-b" style="height:12px;width:30%;margin-top:4px;"></span>
        <span class="sk-b" style="height:42px;"></span>
        <span class="sk-b" style="height:44px;margin-top:10px;"></span>
      </div>
    </div>
  </div>
  <div v-else class="app boot" role="status" aria-busy="true">
    <aside class="sidebar">
      <div class="brandbar">
        <span class="brand-icon">
          <img :src="withBase('/favicon.ico')" alt>
        </span>
      </div>
      <div class="boot-nav">
        <span v-for="e in 12" :key="e" class="sk-b" :style="{ width: `${[70, 55, 62, 48, 66, 58][e % 6]}%` }"></span>
      </div>
    </aside>
    <div class="shell">
      <header class="topbar">
        <span class="sk-b" style="width: 180px; height: 14px"></span>
        <span class="sk-b ml-auto" style="width: 260px; height: 30px"></span>
      </header>
      <main class="main boot-main">
        <span class="sk-b" style="height: 22px; width: 220px"></span>
        <div class="boot-row">
          <span v-for="e in 4" :key="e" class="card sk-b" style="height: 104px"></span>
        </div>
        <div class="boot-split">
          <span class="card sk-b" style="height: 340px"></span>
          <span class="card sk-b" style="height: 340px"></span>
        </div>
      </main>
    </div>
  </div>
</template>
