"use client";
import { useUser } from "@/components/UserProvider";
import { deleteAccount } from "../actions/DeleteAccount";

export default function DeleteAccountButton() {
  const { user } = useUser();
  const logOutUser = async () => {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/login";
  };

  const handleDelete = async () => {
    if (!user) return;

    try {
      const result = await deleteAccount(user.id);
      console.log("Account deleted:", result);
      // Optionally redirect to homepage
      logOutUser();
    } catch (error: any) {
      console.error(error.message);
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="text-sm cursor-pointer text-gray-400 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 underline underline-offset-4 transition-colors"
    >
      Delete Account
    </button>
  );
}
