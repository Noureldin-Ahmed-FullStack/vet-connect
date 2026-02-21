"use client";

export default function LogOutButton() {
  const logOutUser = async () => {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/login";
  };

  return (
    <button
      onClick={logOutUser}
      className="w-full cursor-pointer py-3 px-6 bg-linear-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-medium rounded-xl transition-all shadow-md active:scale-[0.98]"
    >
      Log Out
    </button>
  );
}