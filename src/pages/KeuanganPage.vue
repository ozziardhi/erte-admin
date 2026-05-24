<script setup>
const transaksi = [
   {
      id: 1,
      nama: 'Iuran Bulanan',
      kategori: 'Pemasukan',
      tanggal: '12 Mei 2026',
      nominal: 'Rp100.000',
      status: 'Sukses',
   },
   {
      id: 2,
      nama: 'Perbaikan Lampu',
      kategori: 'Pengeluaran',
      tanggal: '10 Mei 2026',
      nominal: 'Rp250.000',
      status: 'Sukses',
   },
   {
      id: 3,
      nama: 'Iuran Warga',
      kategori: 'Pemasukan',
      tanggal: '08 Mei 2026',
      nominal: 'Rp500.000',
      status: 'Pending',
   },
]
</script>

<template>
   <div class="space-y-6">

      <!-- HEADER -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

         <div>
            <h1 class="text-3xl font-bold text-slate-800">
               Keuangan RT
            </h1>

            <p class="text-slate-500 mt-1">
               Monitoring kas dan transaksi RT
            </p>
         </div>

         <button class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition">
            + Tambah Transaksi
         </button>

      </div>

      <!-- CARD -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

         <!-- SALDO -->
         <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <p class="text-slate-500 text-sm">
               Total Kas RT
            </p>

            <h1 class="text-4xl font-bold mt-3 text-slate-800">
               Rp12JT
            </h1>

            <p class="text-green-600 text-sm mt-3">
               +12% bulan ini
            </p>

         </div>

         <!-- PEMASUKAN -->
         <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <p class="text-slate-500 text-sm">
               Total Pemasukan
            </p>

            <h1 class="text-4xl font-bold mt-3 text-blue-600">
               Rp5JT
            </h1>

            <p class="text-slate-500 text-sm mt-3">
               24 transaksi
            </p>

         </div>

         <!-- PENGELUARAN -->
         <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <p class="text-slate-500 text-sm">
               Total Pengeluaran
            </p>

            <h1 class="text-4xl font-bold mt-3 text-red-500">
               Rp2JT
            </h1>

            <p class="text-slate-500 text-sm mt-3">
               12 transaksi
            </p>

         </div>

      </div>

      <!-- TABLE -->
      <div class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

         <!-- TOP -->
         <div class="p-6 border-b border-slate-100">

            <div class="flex flex-col lg:flex-row gap-4">

               <input type="text" placeholder="Cari transaksi..."
                  class="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />

               <select class="border border-slate-200 rounded-xl px-4 py-3 outline-none">
                  <option>Semua Kategori</option>
                  <option>Pemasukan</option>
                  <option>Pengeluaran</option>
               </select>

            </div>

         </div>

         <!-- TABLE -->
         <div class="overflow-x-auto">

            <table class="w-full min-w-[800px]">

               <thead class="bg-slate-50">

                  <tr>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Transaksi
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Kategori
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Tanggal
                     </th>

                     <th class="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                        Nominal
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

                  <tr v-for="item in transaksi" :key="item.id"
                     class="border-t border-slate-100 hover:bg-slate-50 transition">

                     <td class="px-6 py-4 font-medium text-slate-800">
                        {{ item.nama }}
                     </td>

                     <td class="px-6 py-4">

                        <span :class="[
                           'px-3 py-1 rounded-full text-xs font-semibold',
                           item.kategori === 'Pemasukan'
                              ? 'bg-blue-100 text-blue-600'
                              : 'bg-red-100 text-red-600'
                        ]">
                           {{ item.kategori }}
                        </span>

                     </td>

                     <td class="px-6 py-4 text-slate-600">
                        {{ item.tanggal }}
                     </td>

                     <td class="px-6 py-4 font-semibold text-slate-700">
                        {{ item.nominal }}
                     </td>

                     <td class="px-6 py-4">

                        <span :class="[
                           'px-3 py-1 rounded-full text-xs font-semibold',
                           item.status === 'Sukses'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-yellow-100 text-yellow-700'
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
               Menampilkan 1-3 dari 3 transaksi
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