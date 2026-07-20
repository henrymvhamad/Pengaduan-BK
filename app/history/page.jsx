"use client";

import { useEffect, useState } from "react";

function fDate(v) {
  return v ? new Date(v).toLocaleDateString("id-ID") : "-";
}

function fTime(v) {
  return v?.slice(0, 5) ?? "-";
}

export default function HistoryPage() {
  const [list, setList] = useState([]);

  const load = async () => {
    const res = await fetch("/api/siswa/history");
    const data = await res.json();
    setList(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100 text-black">
      <h1 className="text-2xl font-bold mb-4">Booking Saya</h1>

      <a href="/dashboard" className="text-blue-600 text-sm">
        ← Kembali Ke Dashboard
      </a>

      <div className="bg-white p-4 rounded shadow mt-4">

        {list.length === 0 && (
          <p className="text-center text-gray-500">Belum ada booking.</p>
        )}

        {list.map((item) => (
          <div key={item.id} className="border p-4 rounded mb-4 bg-gray-50">

            {/* JUDUL */}
            <h2 className="font-bold text-lg">{item.kategori}</h2>
            <p>Topik: {item.topik}</p>
            <p className="mt-1">
              <strong>Deskripsi:</strong><br />
              {item.deskripsi}
            </p>

            {/* TAMBAH NAMA GURU */}
            <p className="mt-2">
              <strong>Guru BK:</strong> {item.guru_nama}
            </p>

            {/* STATUS */}
            <p className="mt-3 font-bold">
              Status:
              <span
                className={`ml-2 px-3 py-1 text-white rounded ${
                  item.status === "pending"
                    ? "bg-yellow-500"
                    : item.status === "approved"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {item.status}
              </span>
            </p>

            {/* JADWAL */}
            <div className="bg-blue-100 p-3 rounded mt-3">
              <p>
                {item.hari}, {fDate(item.tanggal)}
              </p>
              <p>
                {fTime(item.mulai)} - {fTime(item.selesai)}
              </p>
            </div>

            {/* CREATED AT */}
            <p className="text-xs text-gray-500 mt-2">
              Booking dibuat: {fDate(item.created_at)}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
}
