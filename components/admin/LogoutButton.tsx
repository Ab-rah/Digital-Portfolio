"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const onClick = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-black"
    >
      Sign out
    </button>
  );
}
