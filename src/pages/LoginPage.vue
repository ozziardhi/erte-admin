<template>
   <div class="min-h-screen flex items-center justify-center bg-slate-100">
      <div class="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
         <div class="mb-8 text-center">
            <h1 class="text-3xl font-bold text-slate-800">
               ERTE ADMIN
            </h1>

            <p class="text-slate-500 mt-2">
               Login ke dashboard admin
            </p>
         </div>

         <form class="space-y-5">
            <div>
               <label class="block mb-2 text-sm font-medium text-slate-700">
                  Email
               </label>

               <input type="email" placeholder="Masukkan email"
                  class="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div>
               <label class="block mb-2 text-sm font-medium text-slate-700">
                  Password
               </label>

               <input type="password" placeholder="Masukkan password"
                  class="w-full border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <button type="submit"
               class="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition">
               Login
            </button>
         </form>
      </div>
   </div>
</template>