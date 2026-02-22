import { api } from "@/lib/api";

export interface ILogin {
  email: string;
  senha: string;
}

export interface LoginResponse {
  status: number;
  message: string;
  token_de_acesso: string;
  dados_usuario: {
    codigo_usuario: string;
    nome_usuario: string;
    codigo_grupo: string;
    nome_grupo: string;
  };
}

export const login = async (data: ILogin): Promise<LoginResponse> => {
  const { data: response } = await api.post<LoginResponse>(
    "/login/acessar",
    data,
  );

  if (response.status !== 1 || !response.token_de_acesso) {
    throw new Error(response.message);
  }

  return response;
};
