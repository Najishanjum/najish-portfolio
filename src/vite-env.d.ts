/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PAYMENT_MODE?: string;
  readonly NEXT_PUBLIC_PAYMENT_MODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
