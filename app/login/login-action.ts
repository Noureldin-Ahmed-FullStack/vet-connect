// app/register/registerUser.ts
"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginUser(prevState: any, formData: FormData) {
  try {
    const payload = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const response = await axios.post(
      process.env.BACKEND_API_URL + "/api/auth/login",
      payload,
    );

    const token = response.data.token;

    if (!token) {
      return { message: "No token returned from server" };
    }

    const cookieStore = await cookies();

    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "strict",
    });
    console.log("Backend response:", response.data);

    return redirect("/");
  } catch (error: any) {
    console.error("AXIOS ERROR:", error);
    console.error("AXIOS RESPONSE:", error?.response?.data);
    if (!error.response) {
      return { message: "Backend server is offline." };
    }

    return {
      message: error.response?.data || "Login failed.",
    };
  }
}
