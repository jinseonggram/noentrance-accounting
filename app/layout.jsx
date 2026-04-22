import './globals.css';

export const metadata = {
  title: 'Monthly Accounting Review · 2025 Q1+',
  description: '개인사업자 요식업 매장 운영 회계 분석 보고서',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
