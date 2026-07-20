"use client";

import { useEffect, useState } from "react";

function formatDate(t) {
  if (!t) return "-";
  return new Date(t).toLocaleDateString("id-ID");
}

function formatTime(t) {
  return t?.slice(0, 5);
}

export default function GuruBookings() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await fetch("/api/guru/bookings");
      const data = await res.json();
      setList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (bookingId, action) => {
    const res = await fetch("/api/guru/booking-action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, action }),
    });

    let data = {};
    try {
      data = await res.json();
    } catch {
      alert("Server tidak mengembalikan JSON");
      return;
    }

    if (!res.ok) {
      alert(data.error || "Gagal mengupdate status");
      return;
    }

    alert("Status berhasil diperbarui!");
    loadData();
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-2xl font-bold mb-4">Daftar Booking Siswa</h1>

      <a href="/dashboard" className="text-blue-600 underline text-sm">
        Kembali ke Dashboard
      </a>

      <div className="bg-white p-5 rounded shadow mt-5">
        {list.length === 0 && (
          <p className="text-center py-10 text-gray-500">
            Belum ada booking.
          </p>
        )}

        {list.map((item) => (
          <div key={item.id} className="border rounded-md p-4 mb-4 bg-gray-50">
            <h2 className="font-bold text-lg">{item.nama_siswa}</h2>

            <p>Kategori: {item.kategori}</p>
            <p>Topik: {item.topik}</p>

            <p className="mt-2 whitespace-pre-line">
              <strong>Deskripsi:</strong><br />
              {item.deskripsi}
            </p>

            <div className="bg-blue-100 p-2 rounded mt-3">
              <p>
                Jadwal: {item.hari}, {formatDate(item.tanggal)}
              </p>
              <p>
                {formatTime(item.mulai)} - {formatTime(item.selesai)}
              </p>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              Dibuat: {formatDate(item.created_at)}
            </p>

            {/* STATUS BADGE */}
            <p className="mt-3 font-bold">
              Status:
              <span
                className={`ml-2 px-3 py-1 rounded text-white ${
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

            {/* TOMBOL SETUJUI / TOLAK */}
            {item.status === "pending" && (
              <div className="flex gap-4 mt-3">
                <button
                  onClick={() => updateStatus(item.id, "approved")}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Setujui
                </button>

                <button
                  onClick={() => updateStatus(item.id, "rejected")}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Tolak
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
