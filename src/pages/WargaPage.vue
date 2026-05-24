<script setup>
const warga = [
   {
      id: 1,
      nama: 'Budi Santoso',
      nik: '320112xxxx',
      alamat: 'Blok A1',
      status: 'Aktif',
   },
   {
      id: 2,
      nama: 'Andi Saputra',
      nik: '320113xxxx',
      alamat: 'Blok B2',
      status: 'Aktif',
   },
   {
      id: 3,
      nama: 'Siti Nurhaliza',
      nik: '320114xxxx',
      alamat: 'Blok C3',
      status: 'Nonaktif',
   },
   {
      id: 4,
      nama: 'Dewi Lestari',
      nik: '320115xxxx',
      alamat: 'Blok D1',
      status: 'Aktif',
   },
]
</script>

<template>
   <div class="space-y-6">

      <!-- HEADER -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

         <div>
            <h1 class="text-3xl font-bold text-slate-800">
               Data Warga
            </h1>

            <p class="text-slate-500 mt-1">
               Management data warga RT
            </p>
         </div>

         <button class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition">
            + Tambah Warga
         </button>

      </div>

      <!-- FILTER -->
      <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">

         <div class="flex flex-col lg:flex-row gap-4">

            <input type="text" placeholder="Cari warga..."
               class="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />

            <select class="border border-slate-200 rounded-xl px-4 py-3 outline-none">
               <option>Semua Status</option>
               <option>Aktif</option>
               <option>Nonaktif</option>
            </select>

         </div>

      </div>

      <!-- TABLE -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

         <div class="overflow-x-auto">

            <table class="w-full min-w-[700px]">

               <thead class="bg-slate-50">
                  <tr>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Nama
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        NIK
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Alamat
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Status
                     </th>

                     <th class="text-center px-6 py-4 text-sm font-semibold text-slate-600">
                        Aksi
                     </th>

                  </tr>
               </thead>

               <tbody>

                  <tr v-for="item in warga" :key="item.id"
                     class="border-t border-slate-100 hover:bg-slate-50 transition">

                     <td class="px-6 py-4 font-medium text-slate-800">
                        {{ item.nama }}
                     </td>

                     <td class="px-6 py-4 text-slate-600">
                        {{ item.nik }}
                     </td>

                     <td class="px-6 py-4 text-slate-600">
                        {{ item.alamat }}
                     </td>

                     <td class="px-6 py-4">
                        <span :class="[
                           'px-3 py-1 rounded-full text-xs font-semibold',
                           item.status === 'Aktif'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-red-100 text-red-600'
                        ]">
                           {{ item.status }}
                        </span>
                     </td>

                     <td class="px-6 py-4">
                        <div class="flex items-center justify-center gap-2">

                           <button
                              class="px-4 py-2 rounded-lg bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition text-sm font-medium">
                              Edit
                           </button>

                           <button
                              class="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition text-sm font-medium">
                              Hapus
                           </button>

                        </div>
                     </td>

                  </tr>

               </tbody>

            </table>

         </div>

         <!-- PAGINATION -->
         <div class="flex flex-col lg:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-100">

            <p class="text-sm text-slate-500">
               Menampilkan 1-4 dari 4 data
            </p>

            <div class="flex items-center gap-2">

               <button class="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">
                  Prev
               </button>

               <button class="px-4 py-2 rounded-lg bg-blue-600 text-white">
                  1
               </button>

               <button class="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">
                  Next
               </button>

            </div>

         </div>

      </div>

   </div>
</template>