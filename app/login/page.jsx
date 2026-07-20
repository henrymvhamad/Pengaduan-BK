"use client"

import { signIn } from "next-auth/react"
import { redirect } from "next/navigation";

export default function Login() {
    async function handleLogin(e) {
      e.preventDefault(); 

      const formData = new FormData(e.target);

      const response = await signIn("credentials", {
        identifier: formData.get("identifier"), // NISN/NUPTK
        password: formData.get("password"),
        redirect: false,
      });

      if (response.error) {
        alert("Login failed!");
        return null;
      }

      alert("Success!");
      redirect("/dashboard");
    }

    return (
      <div className="flex items-center justify-center min-h-screen bg-">
        <form
          onSubmit={handleLogin}
          className="flex flex-col bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm gap-4"
        >
          <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-2">
            Login
          </h1>

          <p className="text-sm text-center text-gray-500 mb-4">
            Silakan masuk untuk melanjutkan
          </p>

          {/* LABEL NISN/NUPTK */}
          <label className="font-semibold text-gray-700">
            NISN / NUPTK
          </label>
          <input
            className="border border-gray-300 rounded-lg p-2 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            type="text"
            name="identifier"
            placeholder="Masukkan NISN atau NUPTK..."
            required
          />

          {/* LABEL PASSWORD */}
          <label className="font-semibold text-gray-700">
            Password
          </label>
          <input
            className="border border-gray-300 rounded-lg placeholder-gray-600 text-gray-800 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
            name="password"
            placeholder="Masukkan password..."
            minLength={8}
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Log In
          </button>

        </form>
      </div>
    );
}
