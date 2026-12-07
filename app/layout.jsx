import './globals.css';

export const metadata = {
  title: 'Anvelt | Web Design, Operational Improvement & FinTech Business Analysis',
  description:
    'Anvelt builds websites, digital operations tools and booking/invoicing software for small and medium businesses, and provides contract Business Analysis for FinTech organisations.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
