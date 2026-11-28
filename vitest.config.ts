import tsconfigPaths from "vite-tsconfig-paths"
import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    // Keep the snapshot format used before the vitest 3 upgrade.
    snapshotFormat: {
      escapeString: true,
      printBasicPrototype: true,
    },
  },
  plugins: [tsconfigPaths()],
})
