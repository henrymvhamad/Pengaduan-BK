import connection from "../../../../../lib/database";
import { redirect } from "next/navigation";

export async function POST(req) {
  const form = await req.formData();

  const id = form.get("id");
  const guru_id = form.get("guru_id");  // ⬅️ tambahan
  const hari = form.get("hari");
  const tanggal = form.get("tanggal");
  const mulai = form.get("mulai");
  const selesai = form.get("selesai");
  const quota = form.get("quota");

  await connection.execute(
    `UPDATE slots 
     SET guru_id = ?, hari = ?, tanggal = ?, mulai = ?, selesai = ?, quota = ?
     WHERE id = ?`,
    [guru_id, hari, tanggal, mulai, selesai, quota, id]
  );

  redirect("/admin/jadwal");
}
