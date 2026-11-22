import { useQuery } from "@tanstack/react-query";

const fetchTags = async () => {
  if (typeof window === 'undefined') return [];
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tag-search/tagSearch`);
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : [];
};

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: fetchTags,
    staleTime: Infinity
  });
}