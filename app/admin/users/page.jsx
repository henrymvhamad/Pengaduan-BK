import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import connection from "../../../lib/database";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  if (session.user.role !== "admin") {
    return <p className="text-center mt-10 text-red-600">Akses ditolak.</p>;
  }

  const [users] = await connection.execute("SELECT * FROM users");

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">

      <a href="/dashboard" className="text-blue-600 text-sm">
        Kembali Ke Dashboard
      </a>

      <div className="bg-blue-100 border p-3 my-4">
        Info Login Default: 
        <b> Murid = siswa123</b> , <b> Guru = guru1234</b>
      </div>

      {/* FORM TAMBAH USER */}
      <div className="bg-white p-4 border rounded mb-6">
        <h2 className="font-bold text-lg mb-3">Tambah Users Baru</h2>

        <form
          action="/api/admin/users/create"
          method="POST"
          encType="multipart/form-data"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            <label>Nomor Induk (NISN/NUPTK/AdminID)</label>
            <input
              name="nomor_induk"
              className="border p-2 rounded w-full"
              required
            />
          </div>

          <div>
            <label>Username</label>
            <input
              name="nama"
              className="border p-2 rounded w-full"
              required
            />
          </div>

          <div>
            <label>Role</label>
            <select name="role" className="border p-2 rounded w-full" required>
              <option value="">Pilih Role</option>
              <option value="murid">Murid</option>
              <option value="guru">Guru</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label>Kelas (Hanya Murid)</label>
            <select name="kelas" className="border p-2 rounded w-full">
              <option value="">Pilih Kelas</option>
              <option value="XI RPL 1">XI RPL 1</option>
              <option value="XI RPL 2">XI RPL 2</option>
              <option value="XI RPL 3">XI RPL 3</option>
              <option value="XI RPL 4">XI RPL 4</option>
              <option value="XI RPL 5">XI RPL 5</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label>Foto Profil</label>
            <input type="file" name="foto" className="border p-2 rounded w-full" />
          </div>

          <button className="bg-green-600 text-white py-2 rounded sm:col-span-2">
            Tambah User
          </button>
        </form>
      </div>

      {/* TABEL USER */}
      <div className="bg-white p-4 border rounded">
        <h2 className="font-bold text-lg mb-3">Daftar Users</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-200">
              <th className="p-2">ID</th>
              <th className="p-2">Nomor Induk</th>
              <th className="p-2">Username</th>
              <th className="p-2">Kelas</th>
              <th className="p-2">Role</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b text-center">
                <td className="p-2">{u.id}</td>
                <td className="p-2">{u.nomor_induk}</td>
                <td className="p-2">{u.nama}</td>
                <td className="p-2">{u.kelas}</td>
                <td className="p-2">{u.role}</td>

                <td className="p-2">
                  <form action="/api/admin/users/delete" method="POST">
                    <input type="hidden" name="id" value={u.id} />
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
