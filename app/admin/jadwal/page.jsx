import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import connection from "../../../lib/database";

export default async function AdminJadwalPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  if (session.user.role !== "admin") {
    return <p className="text-center mt-10 text-red-600">Akses ditolak.</p>;
  }

  // ================================
  // AMBIL SEMUA GURU
  // ================================
  const [gurus] = await connection.execute(
    "SELECT id, nama FROM users WHERE role = 'guru'"
  );

  // ================================
  // AMBIL SEMUA SLOT + GURU
  // ================================
  const [slots] = await connection.execute(`
      SELECT 
        slots.*,
        users.nama AS nama_guru,
        users.id AS guru_id
      FROM slots
      JOIN users ON users.id = slots.guru_id
      WHERE slots.deleted = 0
      ORDER BY slots.tanggal ASC, slots.mulai ASC
    `);

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-2xl font-bold mb-4">Admin - Kelola Jadwal BK</h1>

      {/* ================== FORM TAMBAH JADWAL ================== */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-bold text-lg mb-2">Tambah Jadwal Baru</h2>

        <form
          action="/api/admin/jadwal/create"
          method="POST"
          className="grid grid-cols-1 sm:grid-cols-6 gap-3"
        >
          {/* PILIH GURU */}
          <select
            name="guru_id"
            className="border p-2 rounded text-black"
            required
          >
            <option value="">Pilih Guru</option>
            {gurus.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nama}
              </option>
            ))}
          </select>

          <input name="hari" placeholder="Hari" className="border p-2 rounded text-black" required />
          <input name="tanggal" type="date" className="border p-2 rounded text-black" required />
          <input name="mulai" type="time" className="border p-2 rounded text-black" required />
          <input name="selesai" type="time" className="border p-2 rounded text-black" required />
          <input name="quota" type="number" placeholder="Kuota" className="border p-2 rounded text-black" required />

          <button className="bg-blue-600 text-white py-2 rounded sm:col-span-6 hover:bg-blue-700">
            Tambah Jadwal
          </button>
        </form>
      </div>

      {/* ================== TABEL JADWAL ================== */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold text-lg mb-4">Daftar Jadwal</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-200">
              <th className="p-2">Guru</th>
              <th className="p-2">Hari</th>
              <th className="p-2">Tanggal</th>
              <th className="p-2">Mulai</th>
              <th className="p-2">Selesai</th>
              <th className="p-2">Kuota</th>
              <th className="p-2">Booked</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id} className="border-b text-center">

                {/* NAMA GURU */}
                <td className="p-2 font-semibold">{slot.nama_guru}</td>

                {/* UPDATE FIELDS */}
                <td className="p-2">
                  <input
                    name="hari"
                    form={`form-update-${slot.id}`}
                    defaultValue={slot.hari}
                    className="border p-1 rounded text-black"
                  />
                </td>

                <td className="p-2">
                  <input
                    name="tanggal"
                    type="date"
                    form={`form-update-${slot.id}`}
                    defaultValue={new Date(slot.tanggal).toISOString().split("T")[0]}
                    className="border p-1 rounded text-black"
                  />
                </td>

                <td className="p-2">
                  <input
                    name="mulai"
                    type="time"
                    form={`form-update-${slot.id}`}
                    defaultValue={slot.mulai}
                    className="border p-1 rounded text-black"
                  />
                </td>

                <td className="p-2">
                  <input
                    name="selesai"
                    type="time"
                    form={`form-update-${slot.id}`}
                    defaultValue={slot.selesai}
                    className="border p-1 rounded text-black"
                  />
                </td>

                <td className="p-2">
                  <input
                    name="quota"
                    type="number"
                    form={`form-update-${slot.id}`}
                    defaultValue={slot.quota}
                    className="border p-1 rounded text-black"
                  />
                </td>

                <td className="p-2">{slot.booked}</td>

                {/* AKSI */}
                <td className="p-2 flex justify-center gap-2">

                  {/* FORM UPDATE */}
                  <form
                    id={`form-update-${slot.id}`}
                    action="/api/admin/jadwal/update"
                    method="POST"
                    className="flex gap-2"
                  >
                    <input type="hidden" name="id" value={slot.id} />

                    {/* PILIH GURU */}
                    <select
                      name="guru_id"
                      className="border p-1 rounded text-black"
                      defaultValue={slot.guru_id}   // ✔ FIX
                    >
                      {gurus.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.nama}
                        </option>
                      ))}
                    </select>

                    <button className="bg-green-600 text-white px-3 py-1 rounded text-xs">
                      Update
                    </button>
                  </form>

                  {/* FORM DELETE */}
                  <form action="/api/admin/jadwal/delete" method="POST">
                    <input type="hidden" name="id" value={slot.id} />
                    <button className="bg-red-600 text-white px-3 py-1 rounded text-xs">
                      Hapus
                    </button>
                  </form>

                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
