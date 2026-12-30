export const release = {
  slug: 'karate-scoreboard',
  version: '1.0.1',
  build: 2,
  date: '2026-12-16',
  icon: '/assets/uploads/z-icon.webp',
  files: [
    {
      type: 'apk',
      bytes: 49509218,
      sha256: '42b71e90e62f81342d14dc499d767bafd1424fd2037efa800cc4534ba90fe5bc',
    },
    {
      type: 'aab',
      bytes: 49639955,
      sha256: '4d8614c64a4b2e17e0f82ba0fba2514d09b7b3725218d2c20ad900bcf7c63d0e',
    },
  ],
} as const
export const assetURL = (repo: string, type: 'apk' | 'aab') =>
  repo + '/releases/download/v' + release.version + '/app-release.' + type
