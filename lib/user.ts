// lib/get-user.ts
import { UserType } from "@/components/UserProvider";
import axios from "axios";
import { cookies } from "next/headers";
import { cache } from "react";

export const getUser = cache(async () => {
  
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const { data } = await axios.get(
      `${process.env.BACKEND_API_URL}/api/user/data`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(data);
    
    return data as UserType;

  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
});