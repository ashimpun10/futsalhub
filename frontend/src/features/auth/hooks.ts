import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { ApiError, api } from "@/lib/api";

export type CurrentUser = {
  id: number;
  username: string;
  email: string;
  name: string | null;
};

type LoginInput = {
  username: string;
  password: string;
};

type SignupInput = {
  username: string;
  email: string;
  password: string;
  fullname?: string;
};

type VerifyOtpInput = {
  username: string;
  otp: string;
};

type ResendOtpInput = {
  username: string;
};

type LoginResponse = {
  success: boolean;
  user: {
    id: number;
    name: string;
  };
};

type MessageResponse = {
  message: string;
};

type SignupResponse = MessageResponse & {
  user: {
    username: string;
  };
};

type LoginCheckResponse = {
  user: CurrentUser;
};

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      try {
        const response = await api<LoginCheckResponse>("/logincheck");
        return response.user;
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          return null;
        }
        throw error;
      }
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (input: LoginInput) =>
      api<LoginResponse>("/login", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["me"] });
      navigate("/");
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () =>
      api<MessageResponse>("/logout", {
        method: "POST",
      }),
    onSuccess: () => {
      queryClient.setQueryData(["me"], null);
      navigate("/login");
    },
  });
}

export function useSignup() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (input: SignupInput) =>
      api<SignupResponse>("/signup", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    onSuccess: (_response, input) => {
      navigate("/verify-otp", { state: { username: input.username } });
    },
  });
}

export function useVerifyOtp() {
  return useMutation({
    mutationFn: (input: VerifyOtpInput) =>
      api<MessageResponse>("/signup/verify-otp", {
        method: "POST",
        body: JSON.stringify(input),
      }),
  });
}

export function useResendOtp() {
  return useMutation({
    mutationFn: (input: ResendOtpInput) =>
      api<MessageResponse>("/signup/resend-otp", {
        method: "POST",
        body: JSON.stringify(input),
      }),
  });
}
