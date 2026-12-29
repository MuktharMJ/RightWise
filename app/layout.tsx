import "@fontsource-variable/dm-sans";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import "./style.css";
import Site from "./site";
export const metadata = {
  title: "RightWise — Your guide to rights in India",
  description:
    "Explore everyday rights, find official help and prepare a response.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Site />
        {children}
      </body>
    </html>
  );
}
