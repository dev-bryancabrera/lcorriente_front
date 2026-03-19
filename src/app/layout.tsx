import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LCorriente',
  description: 'Aplicación LCorriente',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}