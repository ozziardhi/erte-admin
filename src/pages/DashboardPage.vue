<template>
   <div class="space-y-6">

      <!-- CARD -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

         <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div class="flex items-center justify-between">

               <div>
                  <p class="text-slate-500 text-sm">
                     Total Warga
                  </p>

                  <h1 class="text-3xl font-bold mt-2 text-slate-800">
                     245
                  </h1>
               </div>

               <div class="w-12 h-12 rounded-xl bg-blue-100"></div>

            </div>
         </div>

         <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div class="flex items-center justify-between">

               <div>
                  <p class="text-slate-500 text-sm">
                     Kartu Keluarga
                  </p>

                  <h1 class="text-3xl font-bold mt-2 text-slate-800">
                     245
                  </h1>
               </div>

               <div class="w-12 h-12 rounded-xl bg-blue-100"></div>

            </div>
         </div>

         <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div class="flex items-center justify-between">

               <div>
                  <p class="text-slate-500 text-sm">
                     Surat Masuk
                  </p>

                  <h1 class="text-3xl font-bold mt-2 text-slate-800">
                     15
                  </h1>
               </div>

               <div class="w-12 h-12 rounded-xl bg-blue-100"></div>

            </div>
         </div>

         <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div class="flex items-center justify-between">

               <div>
                  <p class="text-slate-500 text-sm">
                     Kas Rt
                  </p>

                  <h1 class="text-3xl font-bold mt-2 text-slate-800">
                     Rp.245.000.000
                  </h1>
               </div>

               <div class="w-12 h-12 rounded-xl bg-blue-100"></div>

            </div>
         </div>

      </div>

      <!-- TABLE -->
      <div class="bg-white rounded-2xl shadow-sm p-6">

         <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold">
               Warga Terbaru
            </h2>

            <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-xl transition">
               Tambah Warga
            </button>
         </div>

         <table class="w-full">
            <thead>
               <tr class="border-b border-slate-200">
                  <th class="text-left py-4">Nama</th>
                  <th class="text-left py-4">NIK</th>
                  <th class="text-left py-4">Alamat</th>
                  <th class="text-left py-4">Status</th>
               </tr>
            </thead>

            <tbody>
               <tr class="border-b border-slate-100">
                  <td class="py-4">Budi Santoso</td>
                  <td>320xxxxxxxx</td>
                  <td>Blok A1</td>
                  <td>
                     <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                        Aktif
                     </span>
                  </td>
               </tr>

               <tr class="border-b border-slate-100">
                  <td class="py-4">Andi Saputra</td>
                  <td>320xxxxxxxx</td>
                  <td>Blok B2</td>
                  <td>
                     <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                        Aktif
                     </span>
                  </td>
               </tr>
            </tbody>
         </table>

      </div>

   </div>
</template>