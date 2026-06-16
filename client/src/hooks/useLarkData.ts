import { universities as staticUniversities, type University } from "@/data/universities";
import { admissionEvents as staticAdmissionEvents, type AdmissionEvent } from "@/data/admissionSchedule";

/**
 * Frontend data source for the university library.
 * Uses bundled static data.
 */
export function useUniversitiesData() {
  return {
    universities: staticUniversities as University[],
    source: "bundled" as const,
    isLoading: false,
    isError: false,
    error: null,
    refetch: () => Promise.resolve(),
  } as const;
}

/**
 * Frontend data source for admission schedules.
 * Uses bundled static data.
 */
export function useAdmissionScheduleData() {
  return {
    admissionEvents: staticAdmissionEvents as AdmissionEvent[],
    source: "bundled" as const,
    isLoading: false,
    isError: false,
    error: null,
    refetch: () => Promise.resolve(),
  } as const;
}
