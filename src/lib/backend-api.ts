import { publicEnv } from "@/lib/public-env";

export type ApiResult<T> = {
  code: number;
  msg: string;
  data: T;
};

export const backendApiBaseUrl = publicEnv.NEXT_PUBLIC_API_BASE_URL;

export function backendUrl(path: string) {
  return `${backendApiBaseUrl}${path}`;
}

export function unwrapApiResult<T>(result: ApiResult<T>): T {
  if (result.code !== 1) {
    throw new Error(result.msg || "Backend request failed");
  }
  return result.data;
}
