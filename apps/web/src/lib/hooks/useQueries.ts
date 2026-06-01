import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { roomsApi, furnitureApi, getErrorMessage } from '@/lib/api/client';
import toast from 'react-hot-toast';

// ── Rooms ─────────────────────────────────────────────────────

export function useRooms(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['rooms', page, limit],
    queryFn: async () => {
      const res = await roomsApi.list(page, limit);
      return res.data;
    },
  });
}

export function useRoom(id: string | null) {
  return useQuery({
    queryKey: ['rooms', id],
    queryFn: async () => {
      const res = await roomsApi.getOne(id!);
      return res.data;
    },
    enabled: !!id,
  });
}

export function useCreateRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; description?: string; style?: string; width?: number; height?: number }) =>
      roomsApi.create(data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rooms'] });
      toast.success('Room created!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      roomsApi.update(id, data).then((r) => r.data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['rooms', id] });
      qc.invalidateQueries({ queryKey: ['rooms'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useDeleteRoom() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => roomsApi.delete(id).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rooms'] });
      toast.success('Room deleted');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useSaveLayout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, layout, name }: { id: string; layout: object; name?: string }) =>
      roomsApi.saveLayout(id, layout).then((r) => r.data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['rooms', id] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

// ── Furniture ─────────────────────────────────────────────────

export function useFurniture(params?: { category?: string; search?: string; page?: number }) {
  return useQuery({
    queryKey: ['furniture', params],
    queryFn: async () => {
      const res = await furnitureApi.list(params);
      return res.data;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function useFurnitureCategories() {
  return useQuery({
    queryKey: ['furniture-categories'],
    queryFn: async () => {
      const res = await furnitureApi.getCategories();
      return res.data;
    },
    staleTime: 1000 * 60 * 30,
  });
}

export function useFavoriteFurniture() {
  return useQuery({
    queryKey: ['furniture-favorites'],
    queryFn: async () => {
      const res = await furnitureApi.getFavorites();
      return res.data;
    },
  });
}

export function useToggleFavorite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => furnitureApi.toggleFavorite(id).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['furniture-favorites'] });
    },
  });
}
