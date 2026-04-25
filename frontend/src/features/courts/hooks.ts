import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { API_URL, api } from "@/lib/api";

export type Court = {
  id: number;
  name: string;
  rating: string | null;
  phone_number: string;
  address: string;
  rate: string;
  image: string | null;
  book: boolean;
  user_id: number | null;
  created_at: string;
  updated_at: string;
};

export type CourtFormInput = {
  name: string;
  phone_number: string;
  address: string;
  rate: string;
  book: boolean;
  image?: File | null;
};

export function getCourtImageUrl(image: string): string {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

export function useCourts() {
  return useQuery({
    queryKey: ["courts"],
    queryFn: () => api<Court[]>("/courts/toprated"),
  });
}

export function useAllCourts() {
  return useQuery({
    queryKey: ["courts", "all"],
    queryFn: () => api<Court[]>("/courts"),
  });
}

export function useCourt(id: number) {
  return useQuery({
    queryKey: ["courts", "detail", id],
    queryFn: () => api<Court>(`/courts/${id}`),
  });
}

function toFormData(input: Partial<CourtFormInput>) {
  const formData = new FormData();
  if (input.name !== undefined) formData.append("name", input.name);
  if (input.phone_number !== undefined) formData.append("phone_number", input.phone_number);
  if (input.address !== undefined) formData.append("address", input.address);
  if (input.rate !== undefined) formData.append("rate", input.rate);
  if (input.book !== undefined) formData.append("book", String(input.book));
  if (input.image) formData.append("image", input.image);
  return formData;
}

export function useCreateCourt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CourtFormInput) =>
      api<Court>("/courts", { method: "POST", body: toFormData(input) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courts"] }),
  });
}

export function useUpdateCourt(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: Partial<CourtFormInput>) =>
      api<Court>(`/courts/${id}`, { method: "PUT", body: toFormData(input) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courts"] }),
  });
}

export function useDeleteCourt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api<void>(`/courts/${id}`, { method: "DELETE" }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courts"] }),
  });
}
