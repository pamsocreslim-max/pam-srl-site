import './globals.css';

export const metadata = {
  title: 'PAM S.R.L. | Consulenza aziendale e gestionale',
  description: 'PAM S.R.L. offre consulenza aziendale, organizzativa e gestionale, formazione, marketing, elaborazione dati e supporto all’internazionalizzazione.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
