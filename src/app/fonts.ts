import localFont from 'next/font/local';

// Mona Sans (UI) and Geist Mono (code), both SIL OFL, self-hosted. See ./fonts/OFL.md.
export const monaSans = localFont({
  variable: '--font-mona-sans',
  src: [
    { path: './fonts/mona-sans-400.woff2', weight: '400' },
    { path: './fonts/mona-sans-500.woff2', weight: '500' },
    { path: './fonts/mona-sans-600.woff2', weight: '600' },
  ],
});

export const geistMono = localFont({
  variable: '--font-geist-mono',
  src: [
    { path: './fonts/geist-mono-400.woff2', weight: '400' },
    { path: './fonts/geist-mono-500.woff2', weight: '500' },
  ],
});
