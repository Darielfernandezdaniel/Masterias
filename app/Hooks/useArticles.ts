import { useInfiniteQuery } from '@tanstack/react-query';

const fetchArticles = async ({ pageParam = 1, queryKey }: any) => {
  const [, search, tags] = queryKey;
  const params = new URLSearchParams({ page: String(pageParam)});
  if (search) params.append('search', search);
  if (tags?.length) tags.forEach((t: string) => params.append('tag', t));
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/articles?${params}`);
  if (!res.ok) return { data: [], page: pageParam, lastPage: pageParam };
  return res.json();
};

export function useArticles(search?: string, tags?: string[]) {
  return useInfiniteQuery({
    queryKey: ['articles', search, tags],
    queryFn: fetchArticles,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.lastPage) return lastPage.page + 1;
      return undefined;
    },

    retry: 1,
    staleTime: 1000 * 60 * 60,
  });
}