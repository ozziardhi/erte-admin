<script setup>
const pengumuman = [
   {
      id: 1,
      judul: 'Kerja Bakti Mingguan',
      kategori: 'Kegiatan',
      tanggal: '12 Mei 2026',
      status: 'Publish',
      isi: 'Seluruh warga diharapkan hadir dalam kegiatan kerja bakti minggu pagi.',
   },
   {
      id: 2,
      judul: 'Pembayaran Iuran Bulanan',
      kategori: 'Keuangan',
      tanggal: '10 Mei 2026',
      status: 'Draft',
      isi: 'Pembayaran iuran bulan Mei dapat dilakukan mulai tanggal 15.',
   },
   {
      id: 3,
      judul: 'Pemadaman Listrik',
      kategori: 'Informasi',
      tanggal: '08 Mei 2026',
      status: 'Publish',
      isi: 'Akan ada pemadaman listrik sementara pada hari Jumat pukul 10 pagi.',
   },
]
</script>

<template>
   <div class="space-y-6">

      <!-- HEADER -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

         <div>
            <h1 class="text-3xl font-bold text-slate-800">
               Pengumuman
            </h1>

            <p class="text-slate-500 mt-1">
               Kelola informasi dan pengumuman warga
            </p>
         </div>

         <button class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition">
            + Buat Pengumuman
         </button>

      </div>

      <!-- FILTER -->
      <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">

         <div class="flex flex-col lg:flex-row gap-4">

            <input type="text" placeholder="Cari pengumuman..."
               class="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />

            <select class="border border-slate-200 rounded-xl px-4 py-3 outline-none">
               <option>Semua Kategori</option>
               <option>Kegiatan</option>
               <option>Keuangan</option>
               <option>Informasi</option>
            </select>

         </div>

      </div>

      <!-- CARD LIST -->
      <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">

         <div v-for="item in pengumuman" :key="item.id"
            class="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition">

            <!-- TOP -->
            <div class="flex items-start justify-between gap-4">

               <div>

                  <div class="flex items-center gap-3 mb-3">

                     <span class="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
                        {{ item.kategori }}
                     </span>

                     <span :class="[
                        'text-xs font-semibold px-3 py-1 rounded-full',
                        item.status === 'Publish'
                           ? 'bg-green-100 text-green-600'
                           : 'bg-yellow-100 text-yellow-700'
                     ]">
                        {{ item.status }}
                     </span>

                  </div>

                  <h2 class="text-xl font-bold text-slate-800">
                     {{ item.judul }}
                  </h2>

               </div>

            </div>

            <!-- CONTENT -->
            <p class="text-slate-600 mt-4 leading-relaxed">
               {{ item.isi }}
            </p>

            <!-- FOOTER -->
            <div
               class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mt-6 pt-4 border-t border-slate-100">

               <div>
                  <p class="text-sm text-slate-500">
                     Dipublish pada
                  </p>

                  <p class="font-medium text-slate-700">
                     {{ item.tanggal }}
                  </p>
               </div>

               <div class="flex items-center gap-2">

                  <button
                     class="px-4 py-2 rounded-lg bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition text-sm font-medium">
                     Edit
                  </button>

                  <button
                     class="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition text-sm font-medium">
                     Hapus
                  </button>

               </div>

            </div>

         </div>

      </div>

   </div>
</template>