/// <reference types="astro/client" />

interface Window {
  __AZ_UI__: Record<string, any>;
  __AZ_BASE__: string;
  AZ_NAVIGATE?: {
    mirrorPath: (target: 'fa' | 'en') => string | null;
  };
}
