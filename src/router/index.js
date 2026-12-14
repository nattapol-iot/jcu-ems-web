import { createRouter, createWebHistory } from 'vue-router'
import { useSessionStore } from '../stores/session.js'
function firstMenuPath(e) {
  for (let t of e) {
    if (t.path) return t.path
    const e = firstMenuPath(t.children ?? [])
    if (e) return e
  }
  return null
}
function installRouterGuards(e) {
  e.beforeEach(async (e) => {
    const t = useSessionStore()
    if ((t.loaded || (await t.fetchMe()), e.meta.public))
      return e.name === 'login' && t.isLoggedIn
        ? {
            path: '/',
          }
        : true
    if (!t.isLoggedIn)
      return {
        name: 'login',
        query: {
          redirect: e.fullPath,
        },
      }
    if (e.name === 'home') {
      const e = firstMenuPath(t.menus)
      return e && e !== '/'
        ? {
            path: e,
            replace: true,
          }
        : {
            name: 'forbidden',
            replace: true,
          }
    }
    return e.meta.menu && !t.can(e.meta.menu, e.meta.action ?? 'view')
      ? {
          name: 'forbidden',
        }
      : true
  })
}
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: {
        public: true,
        layout: 'auth',
        title: 'login.title',
      },
    },
    {
      path: '/',
      name: 'home',
      component: () => import('../views/ForbiddenView.vue'),
    },
    {
      path: '/monitoring/overview',
      component: () => import('../views/OverviewView.vue'),
      meta: {
        menu: 'bms-overview',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/monitoring/floor-plan',
      component: () => import('../views/FactoryPlan2DView.vue'),
      meta: {
        menu: 'floor-plan',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/monitoring/floor-plan-3d',
      component: () => import('../views/FactoryPlan3DView.vue'),
      meta: {
        menu: 'floor-plan-3d',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/monitoring/alarm-center',
      component: () => import('../views/AlarmCenterView.vue'),
      meta: {
        menu: 'alarm-center',
        bare: true,
      },
    },
    {
      path: '/monitoring/equipment',
      component: () => import('../views/DevicesView.vue'),
      meta: {
        menu: 'equipment',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/monitoring/network',
      component: () => import('../views/CommunicationView.vue'),
      meta: {
        menu: 'network',
        bare: true,
      },
    },
    {
      path: '/air-conditioner/ac-monitor',
      component: () => import('../views/AcMonitorView.vue'),
      meta: {
        menu: 'hvac',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/air-conditioner/zone-control',
      component: () => import('../views/ZoneControlView.vue'),
      meta: {
        menu: 'ac-zone',
        bare: true,
      },
    },
    {
      path: '/air-conditioner/schedule',
      component: () => import('../views/AcScheduleView.vue'),
      meta: {
        menu: 'ac-schedule',
        bare: true,
      },
    },
    {
      path: '/air-conditioner/holiday',
      component: () => import('../views/HolidayCalendarView.vue'),
      meta: {
        menu: 'ac-holiday',
        bare: true,
      },
    },
    {
      path: '/air-conditioner/rotation',
      component: () => import('../views/RotationSettingView.vue'),
      meta: {
        menu: 'ac-rotation',
        bare: true,
      },
    },
    {
      path: '/air-conditioner/energy-report',
      component: () => import('../views/AcEnergyReportView.vue'),
      meta: {
        menu: 'ac-energy',
        bare: true,
      },
    },
    {
      path: '/analytics/energy-summary',
      component: () => import('../views/EnergySummaryView.vue'),
      meta: {
        menu: 'energy-summary',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/analytics/energy-analysis',
      component: () => import('../views/EnergyAnalysisView.vue'),
      meta: {
        menu: 'energy-analysis',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/analytics/power-meter',
      component: () => import('../views/PowerMetersView.vue'),
      meta: {
        menu: 'power-meter',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/analytics/consumption-group',
      component: () => import('../views/ConsumptionGroupView.vue'),
      meta: {
        menu: 'consumption-group',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/analytics/trend',
      component: () => import('../views/TrendsView.vue'),
      meta: {
        menu: 'trend',
        bare: true,
        noHead: true,
      },
    },
    {
      path: '/master/ac-group',
      component: () => import('../views/AcGroupMasterView.vue'),
      meta: {
        menu: 'ac-group',
        bare: true,
      },
    },
    {
      path: '/master/zone',
      component: () => import('../views/ZoneSettingView.vue'),
      meta: {
        menu: 'ac-zone-setting',
        bare: true,
      },
    },
    {
      path: '/system/activity-log',
      component: () => import('../views/ActivityLogView.vue'),
      meta: {
        menu: 'activity-log',
        bare: true,
      },
    },
    {
      path: '/system/settings',
      component: () => import('../views/SettingsView.vue'),
      meta: {
        menu: 'monitoring-setting',
        bare: true,
      },
    },
    {
      path: '/setting/user',
      component: () => import('../views/UsersView.vue'),
      meta: {
        menu: 'user',
        bare: true,
      },
    },
    {
      path: '/setting/position',
      component: () => import('../views/PositionsView.vue'),
      meta: {
        menu: 'position',
        bare: true,
      },
    },
    {
      path: '/setting/department',
      component: () => import('../views/DepartmentsView.vue'),
      meta: {
        menu: 'department',
        bare: true,
      },
    },
    {
      path: '/setting/menu',
      component: () => import('../views/MenusView.vue'),
      meta: {
        menu: 'menu',
        bare: true,
      },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/ProfileView.vue'),
      meta: {
        title: 'user.profile',
      },
    },
    {
      path: '/403',
      name: 'forbidden',
      component: () => import('../views/ForbiddenView.vue'),
      meta: {
        title: 'forbidden.title',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        title: 'notFound.title',
      },
    },
  ],
})
installRouterGuards(router)
export { router }
