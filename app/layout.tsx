import "@fontsource-variable/dm-sans";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "./style.css";
import { LanguageProvider } from "./language";
import "./regional.css";
import Site from "./site";
import "./theme.css";
export const metadata = {
  icons: {
    icon: { url: "/rightwise.svg", type: "image/svg+xml", sizes: "any" },
  },
  title: "RightWise — Your guide to rights in India",
  description:
    "Explore everyday rights, find official help and prepare a response.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(()=>{let t;try{t=localStorage.getItem("theme")}catch{}document.documentElement.dataset.theme=t==="dark"||t!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"})()`,
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          <Site />
        </LanguageProvider>
        {children}
      </body>
    </html>
  );
}
