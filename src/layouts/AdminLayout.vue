<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

import {
   LayoutDashboard,
   Users,
   FileText,
   Wallet,
   Bell,
   Menu,
   X,
} from 'lucide-vue-next'

const route = useRoute()

const sidebarOpen = ref(false)

const isActive = (path) => {
   return route.path === path
}

const menus = [
   {
      title: 'Dashboard',
      icon: LayoutDashboard,
      to: '/',
   },
   {
      title: 'Data Warga',
      icon: Users,
      to: '/warga',
   },
   {
      title: 'Surat',
      icon: FileText,
      to: '/surat',
   },
   {
      title: 'Keuangan',
      icon: Wallet,
      to: '/keuangan',
   },
   {
      title: 'Pengumuman',
      icon: Bell,
      to: '/pengumuman',
   },
]
</script>

<template>
   <div class="min-h-screen flex bg-slate-50">

      <!-- OVERLAY MOBILE -->
      <div v-if="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-black/50 z-40 lg:hidden" />

      <!-- SIDEBAR -->
      <aside :class="[
         'fixed lg:static top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300',
         sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]">

         <!-- HEADER -->
         <div class="p-5 border-b border-slate-800 flex items-center justify-between">
            <div>
               <h1 class="text-2xl font-bold">
                  ERTE ADMIN
               </h1>

               <p class="text-slate-400 text-sm mt-1">
                  Management System
               </p>
            </div>

            <!-- CLOSE MOBILE -->
            <button @click="sidebarOpen = false" class="lg:hidden">
               <X class="w-6 h-6" />
            </button>
         </div>

         <!-- MENU -->
         <nav class="flex-1 p-4 space-y-2">

            <RouterLink v-for="menu in menus" :key="menu.to" :to="menu.to" @click="sidebarOpen = false" :class="[
               'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
               isActive(menu.to)
                  ? 'bg-white text-slate-900 font-semibold'
                  : 'hover:bg-slate-800 text-white'
            ]">
               <component :is="menu.icon" class="w-5 h-5" />

               {{ menu.title }}
            </RouterLink>

         </nav>

         <!-- FOOTER -->
         <div class="p-4 border-t border-slate-800">
            <button class="w-full bg-red-500 hover:bg-red-600 transition rounded-xl py-3 font-semibold">
               Logout
            </button>
         </div>

      </aside>

      <!-- MAIN -->
      <div class="flex-1 flex flex-col min-w-0">

         <!-- TOPBAR -->
         <header
            class="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">

            <div class="flex items-center gap-4">

               <!-- HAMBURGER -->
               <button @click="sidebarOpen = true" class="lg:hidden">
                  <Menu class="w-7 h-7 text-slate-700" />
               </button>

               <div>
                  <h2 class="text-xl lg:text-2xl font-bold text-slate-800">
                     Dashboard
                  </h2>

                  <p class="text-slate-500 text-sm hidden md:block">
                     Selamat datang kembali
                  </p>
               </div>

            </div>

            <!-- PROFILE -->
            <div class="flex items-center gap-4">

               <div class="text-right hidden sm:block">
                  <h3 class="font-semibold text-slate-800">
                     Admin RT
                  </h3>

                  <p class="text-sm text-slate-500">
                     Super Admin
                  </p>
               </div>

               <div class="w-11 h-11 rounded-full bg-slate-300"></div>

            </div>

         </header>

         <!-- CONTENT -->
         <main class="flex-1 p-4 lg:p-6 overflow-auto">
            <RouterView />
         </main>

      </div>

   </div>
</template>