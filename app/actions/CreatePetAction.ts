"use server";

import { cookies } from "next/headers";
import axios from "axios";

export async function createPet(formData: FormData): Promise<void> {
    const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) throw new Error("Not authenticated");

  const payload = {
    name: formData.get("name"),
    type: formData.get("type"),
    breed: formData.get("breed"),
    age: formData.get("age"),
  };

  try {
    await axios.post(`${process.env.BACKEND_API_URL}/api/pet`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });
    // optional: you can redirect here
    // redirect("/profile");
  } catch (error: any) {
    console.error("Error creating pet:", error.response?.data || error.message);
    throw new Error("Failed to create pet");
  }
}