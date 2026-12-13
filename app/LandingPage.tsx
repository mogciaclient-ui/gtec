import eHtml from "./lp/E.html?raw"
import iHtml from "./lp/I.html?raw"
import "./lp/lp.css"

type Variant = "e" | "i"

// E案（トップページ）／I案（/blue）のデザインをそのまま表示する
// 中身の文章や画像は app/lp/E.html・app/lp/I.html を編集してください
export default function LandingPage({ variant }: { variant: Variant }) {
  const html = variant === "i" ? iHtml : eHtml
  return <div id="top" className={variant === "i" ? "lp-i" : "lp-e"} dangerouslySetInnerHTML={{ __html: html }} />
}
