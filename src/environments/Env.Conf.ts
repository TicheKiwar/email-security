class EnvConfig {
  private readonly env: ImportMetaEnv;

  constructor() {
    this.env = import.meta.env;
  }

  /**
   * Get an env value by key.
   * Accepts either the raw key (e.g. API_URL) or the VITE_ prefixed key (VITE_API_URL).
   */
  public get(key: string): string | undefined {
    // import.meta.env typing doesn't allow arbitrary string indexing, so use any for lookup
    const e = this.env as unknown as Record<string, unknown>;

    // 1) exact key
    if (e[key] !== undefined) return String(e[key]);

    // 2) VITE_ prefixed key
    const prefixed = `VITE_${key}`;
    if (e[prefixed] !== undefined) return String(e[prefixed]);

    return undefined;
  }

  public getOrThrow(key: string): string {
    const value = this.get(key);
    if (value === undefined) {
      throw new Error(
        `Environment variable ${key} (or VITE_${key}) is not set. Make sure the variable exists in a .env file and, for client-side use, is prefixed with VITE_.`
      );
    }
    return value;
  }
}

export const envConfig = new EnvConfig();
