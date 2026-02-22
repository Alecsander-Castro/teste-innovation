import { useMutation } from "@tanstack/react-query";
import { login, ILogin } from "@/http/auth";

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: ILogin) => login(data),
  });
};
