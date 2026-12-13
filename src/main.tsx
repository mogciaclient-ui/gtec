import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import LandingPage from "../app/LandingPage"

// /blue → I案、それ以外（トップ）→ E案
const path = window.location.pathname.replace(/\/+$/, "")
const isBlue = path.endsWith("/blue")
if (isBlue) document.title = "採用情報｜株式会社ジー テック（BLUE）"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LandingPage variant={isBlue ? "i" : "e"} />
  </StrictMode>,
)
