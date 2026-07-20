// "use client";

// import Link from "next/link";
// import { useSession } from "next-auth/react";

// export default function Home() {
//   // Ambil data user dari NextAuth
//   const { data: session } = useSession();

//   // Ambil nama dari database (field: username)
//   const username = session?.user?.nama || "NamaSiswa";

//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* NAVBAR */}
//       <nav className="w-full bg-gray-900 text-white px-6 py-3 flex items-center justify-between">
//         <div className="flex items-center space-x-2">
//           <img
//             src="/logotbvector-copy.png"
//             className="w-15 h-15 object-cover"
//             alt="logo"
//           />
//           <span className="text-lg font-semibold">TarunaBhakti</span>
//         </div>

//         <div className="flex items-center space-x-2">
//           {/* NAMA USER DARI DATABASE */}
//           <span>{username}</span>

//           <div className="w-12 h-12 rounded-full flex items-center justify-center">
//             <Link href="/profile" className="w-full">
//               <img
//                 src="/profil.webp"
//                 className="w-11 h-11 rounded-full"
//                 alt="profile"
//               />
//             </Link>
//           </div>
//         </div>
//       </nav>

//       {/* Banner */}
//       <div className="w-10/12 mx-auto bg-gray-200 mt-8 rounded-md py-10 text-center border-1 border-blue-500">
//         <p className="text-black">Selamat Datang Di</p>
//         <h2 className="text-xl text-black font-bold">
//           WEBSITE BK SMK TARUNA BHAKTI
//         </h2>
//       </div>

//       {/* Title */}
//       <h2 className="text-center text-black text-2xl font-bold mt-10">
//         Guru Bimbingan Konseling
//       </h2>

//       {/* Grid Guru BK */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-10/12 mx-auto mt-10">

//         {/* Card 1 */}
//         <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
//           <img
//             src="/bu heni.jpg"
//             className="w-32 h-32 rounded-full"
//             alt="Heni Siswati"
//           />
//           <p className="mt-4 font-medium text-center text-black">
//             Heni Siswati, S.Psi
//           </p>

//           <Link href="/jadwal" className="w-full">
//             <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
//               Lihat Jadwal
//             </button>
//           </Link>
//         </div>

//         {/* Card 2 */}
//         <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
//           <img
//             src="/bu caca.png"
//             className="w-32 h-32 rounded-full"
//             alt="Kasandra Fitriani"
//           />
//           <p className="mt-4 font-medium text-center text-black">
//             Kasandra Fitriani N., S.Pd
//           </p>

//           <Link href="/jadwal/caca" className="w-full">
//             <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
//               Lihat Jadwal
//             </button>
//           </Link>
//         </div>

//         {/* Card 3 */}
//         <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
//           <img
//             src="/bu nadya.png"
//             className="w-32 h-32 rounded-full"
//             alt="Nadya"
//           />
//           <p className="mt-4 font-medium text-center text-black">
//             Nadya Arfiliani Ariesta, S.Pd
//           </p>

//           <Link href="/jadwal/nadya" className="w-full">
//             <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
//               Lihat Jadwal
//             </button>
//           </Link>
//         </div>

//         {/* Card 4 */}
//         <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
//           <img
//             src="/bu ika.png"
//             className="w-32 h-32 rounded-full"
//             alt="Ika Rafika"
//           />
//           <p className="mt-4 font-medium text-center text-black">
//             Ika Rafika, S.Pd
//           </p>

//           <Link href="/jadwal/ika" className="w-full">
//             <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
//               Lihat Jadwal
//             </button>
//           </Link>
//         </div>
//       </div>

//       <div className="h-20"></div>
//     </div>
//   );
// }




"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Home() {
  // Ambil data user dari NextAuth
  const { data: session } = useSession();

  const fotoProfil = session?.user?.foto
    ? `/uploads/${session.user.foto}`
    : "/profil.webp"; // penggunaan foto default jika tidak ada

  // Ambil nama dari database (field: nama)
  const username = session?.user?.nama || "NamaSiswa";

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="w-full bg-gray-900 text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src="/logotbvector-copy.png"
            className="w-15 h-15 object-cover"
            alt="logo"
          />
          <span className="text-lg font-semibold">TarunaBhakti</span>
        </div>

        <div className="flex items-center space-x-2">
          {/* NAMA USER DARI SESSION */}
          <span>{username}</span>

          
          {/* FOTO PROFIL */}
          <Link href="/profile">
            <img
              src={fotoProfil}
              className="w-11 h-11 rounded-full border border-white object-cover"
              alt="profile"
            />
          </Link>

        </div>
      </nav>

      {/* Banner */}
      <div className="w-10/12 mx-auto bg-gray-200 mt-8 rounded-md py-10 text-center border-1 border-blue-500">
        <p className="text-black">Selamat Datang Di</p>
        <h2 className="text-xl text-black font-bold">
          WEBSITE BK SMK TARUNA BHAKTI
        </h2>
      </div>

      {/* Title */}
      <h2 className="text-center text-black text-2xl font-bold mt-10">
        Guru Bimbingan Konseling
      </h2>

      {/* Grid Guru BK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 w-10/12 mx-auto mt-10">

        {/* Card 1 */}
        <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
          <img
            src="/bu heni.jpg"
            className="w-32 h-32 rounded-full"
            alt="Heni Siswati"
          />
          <p className="mt-4 font-medium text-center text-black">
            Heni Siswati, S.Psi
          </p>

          <Link href="/jadwal/2" className="w-full">
            <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
              Lihat Jadwal
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
          <img
            src="/bu caca.png"
            className="w-32 h-32 rounded-full"
            alt="Kasandra Fitriani"
          />
          <p className="mt-4 font-medium text-center text-black">
            Kasandra Fitriani N., S.Pd
          </p>

          <Link href="/jadwal/3" className="w-full">
            <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
              Lihat Jadwal
            </button>
          </Link>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-lg rounded-md p-5 flex flex-col items-center border-1 border-blue-500">
          <img
            src="/bu nadya.png"
            className="w-32 h-32 rounded-full"
            alt="Nadya"
          />
          <p className="mt-4 font-medium text-center text-black">
            Nadya Arfiliani Ariesta, S.Pd
          </p>

          <Link href="/jadwal/4" className="w-full">
            <button className="bg-blue-600 text-white w-full py-2 rounded mt-5 hover:bg-blue-700">
              Lihat Jadwal
            </button>
          </Link>
        </div>

      </div>

      <div className="h-20"></div>
    </div>
  );
}
