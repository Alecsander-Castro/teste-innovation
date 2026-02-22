"use client";

import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { useAuthStore } from "@/store/auth-store";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export function useLoginController() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [stillLogin, setStillLogin] = useState(true);

  const { mutate, isPending } = useLogin();
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleSubmit = () => {
    mutate(
      { email, senha },
      {
        onSuccess: (data) => {
          toast.success("Login realizado com sucesso!");

          Cookies.set("auth_token", data.token_de_acesso, {
            expires: stillLogin ? 7 : 1,
          });

          setAuth(data.token_de_acesso, {
            codigo: data.dados_usuario.codigo_usuario,
            nome: data.dados_usuario.nome_usuario.trim(),
            grupo: data.dados_usuario.nome_grupo.trim(),
          });

          setTimeout(() => {
            router.push("/products");
          }, 1000);
        },
        onError: () => {
          toast.error("Usuário ou senha inválidos");
        },
      },
    );
  };

  return {
    email,
    senha,
    stillLogin,
    isPending,
    setEmail,
    setSenha,
    setStillLogin,
    handleSubmit,
  };
}
