declare namespace NodeJS {
  interface ProcessEnv {
    MONGODB_URI: string;
    JWT_SECRET: string;
    GEMINI_API_KEY: string;
    NEXT_PUBLIC_APP_URL: string;
  }
}