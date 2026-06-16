import { trpc } from "@/lib/trpc";
import { universities as staticUniversities, type University } from "@/data/universities";
import { admissionEvents as staticAdmissionEvents, type AdmissionEvent } from "@/data/admissionSchedule";

// staleTime = 0 确保每次页面加载时都从服务端获取最新数据，
// 从而实现“ Lark 改了就能刷新看到”的效果。
const QUERY_OPTIONS = {
  staleTime: 0,
  gcTime: 30 * 1000,  // 缓存保留 30 秒，避免同一页面内重复请求
  retry: 1,
} as const;

/**
 * Unified frontend data source for the university library.
 *
 * Pages read from the backend database populated by Lark sync. The bundled
 * static dataset is kept only as a safe fallback before the first sync or when
 * the API is temporarily unavailable, so existing public pages remain usable.
 */
export function useUniversitiesData() {
  const query = trpc.universities.list.useQuery(undefined, QUERY_OPTIONS);
  const backendRows = (query.data ?? []) as University[];
  const universities = backendRows.length > 0 ? backendRows : staticUniversities;

  return {
    universities,
    source: backendRows.length > 0 ? "database" : "bundled",
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  } as const;
}

/**
 * Unified frontend data source for admission schedules.
 */
export function useAdmissionScheduleData() {
  const query = trpc.admissionSchedules.list.useQuery(undefined, QUERY_OPTIONS);
  const backendRows = (query.data ?? []) as AdmissionEvent[];
  const admissionEvents = backendRows.length > 0 ? backendRows : staticAdmissionEvents;

  return {
    admissionEvents,
    source: backendRows.length > 0 ? "database" : "bundled",
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  } as const;
}
