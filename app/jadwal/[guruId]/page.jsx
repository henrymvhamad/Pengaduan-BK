"use client";

import { use, useEffect, useState } from "react";

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("id-ID");
}

function formatTime(t) {
  return t?.slice(0, 5);
}

export default function JadwalGuru({ params }) {
  // Next.js 15: params adalah Promise → harus di-unwrap
  const { guruId } = use(params);

  const [guru, setGuru] = useState(null);
  const [slots, setSlots] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // ============================
  // LOAD DATA GURU
  // ============================
  const loadGuru = async () => {
    const res = await fetch(`/api/users/${guruId}`);
    const data = await res.json();
    setGuru(data);
  };

  // ============================
  // LOAD SLOT JADWAL GURU
  // ============================
  const loadSlots = async () => {
    const res = await fetch(`/api/jadwal?guruId=${guruId}`);
    const data = await res.json();
    setSlots(data);
  };

  useEffect(() => {
    loadGuru();
    loadSlots();
  }, []);

  const openModal = (slot) => {
    setSelectedSlot(slot);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedSlot(null);
    setShowModal(false);
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    const res = await fetch("/api/jadwal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slotId: selectedSlot.id,
        kategori: form.get("kategori"),
        topik: form.get("topik"),
        deskripsi: form.get("deskripsi"),
      }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      alert(data?.error || data?.message || "Terjadi kesalahan");
      return;
    }

    alert("Booking berhasil!");
    closeModal();
    loadSlots();
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6 text-black">

      <a href="/dashboard" className="text-blue-600 text-sm">
        Kembali Ke Dashboard
      </a>

      {/* ================================
          Header Guru
      ================================= */}
      {guru && (
        <div className="bg-gray-300 mt-4 p-6 rounded-md flex items-center space-x-4">
          <div className="w-20 h-20 rounded-full bg-black"></div>
          <div>
            <h1 className="text-xl font-bold">{guru.nama}</h1>
            <p className="text-blue-600 text-sm">Guru BK</p>
          </div>
        </div>
      )}

      {/* ================================
          GRID JADWAL
      ================================= */}
      <div className="bg-gray-100 mt-6 p-6 rounded-md border">
        <h2 className="text-xl font-bold">Jadwal Bimbingan</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {slots.map((slot) => {
            const isFull = slot.booked >= slot.quota;

            return (
              <div
                key={slot.id}
                className={`border rounded-md p-4 ${
                  isFull
                    ? "bg-red-200 border-red-400"
                    : "bg-green-200 border-green-400"
                }`}
              >
                <h3 className="font-semibold">{slot.hari}</h3>
                <p>{formatDate(slot.tanggal)}</p>
                <p>
                  {formatTime(slot.mulai)} – {formatTime(slot.selesai)}
                </p>
                <p className="text-sm">
                  Sisa kuota: {slot.quota - slot.booked}/{slot.quota}
                </p>

                <button
                  disabled={isFull}
                  onClick={() => openModal(slot)}
                  className="w-full border mt-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                >
                  {isFull ? "Penuh" : "Pilih Jadwal"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================================
          MODAL BOOKING
      ================================= */}
      {showModal && selectedSlot && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-200 p-6 rounded-md w-full max-w-lg border-2 border-blue-500">

            <h2 className="text-xl font-bold text-center mb-3">Form Booking</h2>

            <div className="bg-blue-200 p-3 rounded mb-4">
              <p className="font-bold">{guru?.nama}</p>
              <p>{formatDate(selectedSlot.tanggal)}</p>
              <p>
                {selectedSlot.hari}, {formatTime(selectedSlot.mulai)} -{" "}
                {formatTime(selectedSlot.selesai)}
              </p>
            </div>

            <form onSubmit={handleSubmitBooking}>
              <label className="font-semibold">Kategori</label>
              <input
                name="kategori"
                className="w-full p-2 border rounded mb-3"
                required
              />

              <label className="font-semibold">Topik</label>
              <input
                name="topik"
                className="w-full p-2 border rounded mb-3"
                required
              />

              <label className="font-semibold">Deskripsi Masalah</label>
              <textarea
                name="deskripsi"
                className="w-full p-2 border rounded mb-4"
                rows="4"
                required
              />

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Konfirmasi Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
