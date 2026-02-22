"use client";

import { useLoginController } from "@/hooks/pages/login/useLoginController";
import Link from "next/link";

export default function Login() {
  const {
    email,
    senha,
    stillLogin,
    isPending,
    setEmail,
    setSenha,
    setStillLogin,
    handleSubmit,
  } = useLoginController();

  return (
    <main
      className="relative h-screen bg-cover bg-center flex flex-col items-center justify-center"
      style={{ backgroundImage: "url('/login-2.jpg')" }}
    >
      <div className="absolute inset-0 bg-white/20" />

      <div className="relative z-10 flex flex-col items-center w-full px-4">
        <h1 className="text-3xl font-bold text-[#57ad1a] mb-8 drop-shadow-sm text-center">
          Bem-vindo a Innovation Brindes
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
          className="bg-[#6abf2e] rounded-2xl p-20 w-full max-w-xl shadow-2xl flex flex-col gap-5"
        >
          <div className="flex items-center bg-white rounded-full px-5 py-3 gap-3 shadow-inner">
            <input
              type="text"
              placeholder="Usuário"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
              className="flex-1 outline-none text-gray-600 bg-transparent placeholder-gray-400 text-base"
            />
          </div>

          <div className="flex items-center bg-white rounded-full px-5 py-3 gap-3 shadow-inner">
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              autoComplete="current-password"
              className="flex-1 outline-none text-gray-600 bg-transparent placeholder-gray-400 text-base"
            />
          </div>

          <div className="flex items-center justify-between px-1">
            <label className="flex items-center gap-2 cursor-pointer text-white text-sm">
              <input
                type="checkbox"
                checked={stillLogin}
                onChange={(e) => setStillLogin(e.target.checked)}
                className="w-4 h-4 rounded cursor-pointer"
              />
              Manter logado
            </label>

            <Link
              href="#"
              className="flex items-center gap-2 cursor-pointer text-white text-sm"
            >
              Esqueceu a senha?
            </Link>
          </div>

          <div className="flex justify-center mt-2">
            <button
              type="submit"
              disabled={isPending}
              className="bg-white cursor-pointer text-gray-700 font-semibold text-lg rounded-full px-20 py-3 shadow-md hover:shadow-lg hover:bg-gray-50 active:scale-95 transition-all duration-150 disabled:opacity-50"
            >
              {isPending ? "Entrando..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
