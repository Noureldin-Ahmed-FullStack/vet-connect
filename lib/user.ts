// lib/get-user.ts
import axios from "axios";
import { cookies } from "next/headers";

export async function getUser() {
  const cookieStore = await cookies(); // ✅ no await
  const token = cookieStore.get("token")?.value; // ✅ use .get directly

  if (!token) return null;


  try {
    const { data } = await axios.get(`${process.env.BACKEND_API_URL}/api/user/data`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("User data:", data); // ✅ actual JSON response
    return data;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}