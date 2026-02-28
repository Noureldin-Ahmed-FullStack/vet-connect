// lib/get-user.ts
import axios from "axios";
import { cookies } from "next/headers";
import { cache } from "react";
export interface PetData {
  id: number;
  User_id: string;
  name: string;
  type: string;
  age: number;
  breed: string;
}
export const getPet = cache(async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const { data } = await axios.get(
      `${process.env.BACKEND_API_URL}/api/pet/ofuser`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log(data);

    return data as PetData[];
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
});
