import type { Metadata } from 'next'
import '@/app/globals.css'
import { GradientProvider } from '@/app/context/GradientContext';
import Providers from '../(project)/providers'; // Points to the shared providers

const inter = { variable: '' };
const jetBrainsMono = { variable: '' };
const spaceGrotesk = { variable: '' };

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Admin dashboard for mrahulrahi',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetBrainsMono.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <GradientProvider>
          <Providers>
            {children}
          </Providers>
        </GradientProvider>
      </body>
    </html>
  )
}
