"use client";

import { useAuthStore } from "@/store/auth-store";
import { AccountCircle, Email, MeetingRoom, Phone } from "@mui/icons-material";
import Image from "next/image";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const logoutStore = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    Cookies.remove("auth_token");
    logoutStore();
    router.replace("/");
  };

  const today = new Date();
  const formatted = today.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const dateLabel = formatted.charAt(0).toUpperCase() + formatted.slice(1);

  const userName = user?.nome ?? "Usuário";

  return (
    <nav className="bg-[#6abf2e]">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-3">
        <Image
          src="/logobanner.avif"
          alt="Innovation Brindes"
          width={180}
          height={70}
          className="brightness-0 invert"
        />

        <div className="flex items-center gap-3">
          <AccountCircle
            sx={{ fontSize: 50 }}
            className="text-white border-2 border-white/85 rounded-full"
          />

          <div className="text-white leading-tight">
            <p className="font-semibold text-sm">{userName}</p>
            <p className="text-xs text-white/80">{dateLabel}</p>
          </div>

          <MeetingRoom
            onClick={handleLogout}
            sx={{ color: "white" }}
            className="cursor-pointer"
            titleAccess="Sair"
          />
        </div>
      </div>
    </nav>
  );
}
