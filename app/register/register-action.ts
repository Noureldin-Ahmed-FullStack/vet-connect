// app/register/registerUser.ts
"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function registerUser(
  prevState: any,
  formData: FormData
) {
  try {
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const response = await axios.post(
      process.env.BACKEND_API_URL + "/api/auth/register",
      payload
    );

    // const token = response.data.token;

    // if (!token) {
    //   return { message: "No token returned from server" };
    // }

    // const cookieStore = await cookies();

    // cookieStore.set("token", token, {
    //   httpOnly: true,
    //   secure: process.env.NODE_ENV === "production",
    //   path: "/",
    //   sameSite: "strict",
    // });
   console.log("Backend response:", response.data);

    // redirect("/dashboard");

   } catch (error: any) {
    var errorMessage = error?.response?.data || "Registration failed.";
    console.error("AXIOS ERROR:", error);
    console.error("AXIOS RESPONSE:", error?.response?.data);
    if (!error.response) {
      return { message: "Backend server is offline." };
    }
    if (typeof errorMessage === "string") {
      errorMessage = error?.response?.data;
    } else if (typeof error?.response?.data === "object" && error?.response?.data !== null) {
      errorMessage = Object.values(error?.response?.data)[0] as string;
    }
    return {
      message: errorMessage || "Registration failed.",
    };
  }

  redirect("/login?message=Registration successful");
}