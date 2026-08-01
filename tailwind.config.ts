import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        red: 'var(--red)',
        darkBlue: 'var(--dark-blue)',
        semiDarkBlue: 'var(--semi-dark-blue)',
        greyishBlue: 'var(--greyish-blue)',
        pureWhite: 'var(--pure-white)',

        // Semantic mappings
        appBg: 'var(--app-bg)',
        cardBg: 'var(--card-bg)',
        textPrimary: 'var(--text-primary)',
        textSecondary: 'var(--text-secondary)',
        textMuted: 'var(--text-muted)',
        brand: 'var(--brand)',
        brandHover: 'var(--brand-hover)',
        appBorder: 'var(--app-border)',
      },
    },
  },
}
