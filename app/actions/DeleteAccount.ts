// app/actions/deleteAccount.ts
"use server";
import axios from "axios";
import { cookies } from "next/headers";

export async function deleteAccount(userId: string) {
  const cookieStore = await cookies(); // ✅ no await
  const token = cookieStore.get("token")?.value; // ✅ use .get directly

  if (!token) throw new Error("No auth token");

  const res = await axios
    .delete(`${process.env.BACKEND_API_URL}/api/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then(async (response) => {
      console.log("Delete account response:", response.data);

      return response;
    })
    .catch((error) => {
      console.error("Delete account error:", error);
      throw new Error(error?.response?.data || "Failed to delete account");
    });

  // Optional: logout after deletion
  // await fetch("/api/logout", { method: "POST" });

  return res.data;
}
