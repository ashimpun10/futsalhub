import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api";

export type Court = {
  id: number;
  name: string;
  rating: string | null;
  phone_number: string;
  address: string;
  rate: string;
  image: string | null;
  book: boolean;
  created_at: string;
  updated_at: string;
};

export function useCourts() {
  return useQuery({
    queryKey: ["courts"],
    queryFn: () => api<Court[]>("/courts/toprated"),
  });
}
