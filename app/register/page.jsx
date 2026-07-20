import { storeUser } from "@/lib/actions";
import Link from "next/link";

export default function Register() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <form
        action={storeUser}
        className="flex flex-col bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm gap-4"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Registrasi
        </h1>
        <p className="text-sm text-center text-gray-500 mb-4">
          Silakan buat akun baru
        </p>

        {/* USERNAME */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Username</label>
          <input
            className="border border-gray-300 rounded-lg p-2 text-gray-800"
            type="text"
            name="username"
            placeholder="Masukkan username..."
            required
          />
        </div>

        {/* IDENTIFIER UTAMA */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Identifier (NISN / NUPTK / AdminID)
          </label>
          <input
            className="border border-gray-300 rounded-lg p-2 text-gray-800"
            type="text"
            name="identifier"
            placeholder="Masukkan NISN / NUPTK / AdminID..."
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            className="border border-gray-300 rounded-lg p-2 text-gray-800"
            type="password"
            name="password"
            placeholder="Masukkan password..."
            minLength={8}
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-600">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            Masuk di sini
          </Link>
        </p>
      </form>
    </div>
  );
}

