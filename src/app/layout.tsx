import './globals.css'
import type { Metadata } from 'next'
import TopFixedWrapper from './components/TopFixedWrapper'
import ClientProviders from './providers/ClientProviders'

export const metadata: Metadata = {
  title: 'Cloak E-Commerce',
  description: 'Cloak - demo frontend',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 🟢 No client logic here; render stable HTML for hydration.
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-gray-50 dark:bg-[#0d0d0d] overflow-x-hidden transition-colors duration-300"
        suppressHydrationWarning
      >
        {/* Client providers (Clerk, Settings) */}
        <ClientProviders>
          {/* TopFixedWrapper hides the full top strip on auth pages like /sign-in */}
          <TopFixedWrapper />

          <main className="pt-8 w-screen overflow-x-hidden relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] z-5">
            {children}
          </main>
        </ClientProviders>
      </body>
    </html>
  )
}
