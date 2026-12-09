import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    env: {
      DOWNLOAD_TOKEN_SECRET: "test-secret-do-not-use-in-production-0123456789",
      LEAD_EMAIL_HASH_SALT: "test-salt-0123456789",
      FORMSPREE_CASE_STUDY_FORM_ID: "testform",
    },
  },
  resolve: {
    alias: { "@": import.meta.dirname },
  },
});
