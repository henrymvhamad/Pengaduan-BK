"use client";

import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [successMsg, setSuccessMsg] = useState("");

  if (!session) {
    return <p className="text-center mt-10">Memuat...</p>;
  }

  const foto = session.user.foto
    ? `/uploads/${session.user.foto}`
    : "/profil.webp";

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-2xl font-bold text-center mb-2">Profil Saya</h1>

      <a href="/dashboard" className="text-blue-600 text-sm flex justify-center">
        Kembali Ke Dashboard
      </a>

      <div className="max-w-lg mx-auto bg-white p-6 shadow rounded">

        {/* FOTO PROFIL */}
        <div className="flex flex-col items-center">
          <img
            src={foto}
            className="w-32 h-32 rounded-full border mb-3 object-cover"
          />
          <h2 className="text-xl font-bold">{session.user.nama}</h2>
          <p className="text-gray-600 capitalize">{session.user.role}</p>

          {/* 🔥 Tombol History Booking */}
          <Link
            href="/history"
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Lihat History Booking
          </Link>
        </div>

        <hr className="my-4" />

        {/* LOGOUT */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <hr className="my-4" />

        {/* UPDATE FOTO */}
        <h3 className="font-bold mb-2">Ubah Foto Profil</h3>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            formData.append("userId", session.user.id);

            const res = await fetch("/api/profile/update-photo", {
              method: "POST",
              body: formData,
            });

            const data = await res.json();

            if (data.foto) {
              await update({ foto: data.foto });
              setSuccessMsg("Foto berhasil diperbarui!");
            } else {
              setSuccessMsg(data.error);
            }
          }}
          encType="multipart/form-data"
          className="mb-6"
        >
          <input type="file" name="foto" required className="border p-2 w-full mb-3" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Upload Foto
          </button>
        </form>

        {/* GANTI PASSWORD */}
        <h3 className="font-bold mb-2">Ganti Password</h3>
        <form
          onSubmit={async (e) => {
            e.preventDefault();

            const res = await fetch("/api/profile/change-password", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: session.user.id,
                oldPassword: e.target.oldPassword.value,
                newPassword: e.target.newPassword.value,
              }),
            });

            const data = await res.json();
            setSuccessMsg(data.message || data.error);
          }}
        >
          <input
            name="oldPassword"
            type="password"
            placeholder="Password Lama"
            required
            className="border p-2 w-full mb-2"
          />
          <input
            name="newPassword"
            type="password"
            placeholder="Password Baru"
            required
            className="border p-2 w-full mb-3"
          />

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Ubah Password
          </button>
        </form>

        {/* FEEDBACK */}
        {successMsg && (
          <p className="mt-3 text-center text-blue-600">{successMsg}</p>
        )}
      </div>
    </div>
  );
}
