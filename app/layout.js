import "./globals.css";

export const metadata = {
  title: "暖掌 Pet Spa | 寵物美容與洗護",
  description: "提供寵物洗護、造型修剪與皮膚照護的一對一美容服務。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
