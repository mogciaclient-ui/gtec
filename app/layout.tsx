import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"採用情報｜株式会社ジー テック",description:"佐賀の通信インフラを支える仲間を募集中 未経験歓迎 月給22万円〜 株式会社ジー テック採用サイト",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ja"><body>{children}</body></html>}
