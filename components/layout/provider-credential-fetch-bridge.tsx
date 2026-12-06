"use client";

import { useEffect } from "react";
import { trackQueueRequest } from "@/lib/tasks/client-requests";

export const CLIENT_PROVIDER_STORAGE_KEY = "mxpage:provider-credentials:v1";
export const IMAGE_PROVIDER_STORAGE_KEY = 'mxpage:image-service-credentials:v1';

type StoredProviderCredentials = {
  apiKey?: string;
  baseUrl?: string;
};

function readCredentials(): StoredProviderCredentials {
  try {
    const raw = window.localStorage.getItem(CLIENT_PROVIDER_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredProviderCredentials;
    return {
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey.trim() : "",
      baseUrl: typeof parsed.baseUrl === "string" ? parsed.baseUrl.trim() : "",
    };
  } catch {
    return {};
  }
}

function shouldAttachCredentials(input: RequestInfo | URL) {
  const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
  if (url.startsWith("/api/")) return true;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.origin === window.location.origin && parsed.pathname.startsWith("/api/");
  } catch {
    return false;
  }
}

export function ProviderCredentialFetchBridge() {
  useEffect(() => {
    const originalFetch = window.fetch.bind(window);

    window.fetch = (input, init = {}) => {
      if (!shouldAttachCredentials(input)) {
        return originalFetch(input, init);
      }

      const credentials = readCredentials();
      const headers = new Headers(init.headers ?? (input instanceof Request ? input.headers : undefined));
      try {
        const image = JSON.parse(window.localStorage.getItem(IMAGE_PROVIDER_STORAGE_KEY) || '{}');
        if (image.baseUrl === 'https://ark.cn-beijing.volces.com/api/v3' && typeof image.apiKey === 'string' && image.apiKey.trim()) headers.set('x-mxpage-image-api-key', image.apiKey.trim());
      } catch { /* Unconfigured image service. */ }

      if (credentials.apiKey) {
        headers.set("x-mxpage-api-key", credentials.apiKey);
      }
      if (credentials.baseUrl) {
        headers.set("x-mxpage-base-url", credentials.baseUrl);
      }

      const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url, window.location.origin);
      const method = init.method ?? (input instanceof Request ? input.method : "GET");
      return trackQueueRequest(url.pathname, method, () => originalFetch(input, { ...init, headers }));
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  return null;
}
