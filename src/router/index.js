import { createRouter, createWebHistory } from 'vue-router'

import AdminLayout from '@/layouts/AdminLayout.vue'

import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'

import WargaPage from '@/pages/WargaPage.vue'

import KeuanganPage from '@/pages/KeuanganPage.vue'
import PengumumanPage from '@/pages/PengumumanPage.vue'
import SuratPage from '@/pages/SuratPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
    },

    {
      path: '/',
      component: AdminLayout,

      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardPage,
        },
        {
          path: 'warga',
          name: 'warga',
          component: WargaPage,
        },
        {
          path: 'keuangan',
          name: 'keuangan',
          component: KeuanganPage,
        },
        {
          path: 'pengumuman',
          name: 'pengumuman',
          component: PengumumanPage,
        },
        {
          path: 'surat',
          name: 'surat',
          component: SuratPage,
        },
      ],
    },
    
  ],
})

export default router