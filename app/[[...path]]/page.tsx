import { isPublic, loginRoute } from "../access";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sessionUser } from "../sessions";
import { origin, pages } from "../seo";
import type { Metadata } from "next";
type Props = { params: Promise<{ path?: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = "/" + ((await params).path || []).join("/");
  const page = pages[path];
  if (!page || !isPublic(path))
    return {
      title: "RightWise workspace",
      robots: { index: false, follow: false },
    };
  const [name, description] = page,
    title = path === "/" ? name : name + " | RightWise",
    url = origin + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "RightWise",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: origin + "/hero.webp",
          width: 1240,
          height: 940,
          alt: "RightWise guide",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [origin + "/hero.webp"],
    },
  };
}
export default async function Page({ params }: Props) {
  const path = "/" + ((await params).path || []).join("/");
  if (
    !isPublic(path) &&
    !sessionUser((await cookies()).get("rwSession")?.value)
  )
    redirect(loginRoute(path));
  if (path !== "/") return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RightWise",
    url: origin,
    inLanguage: ["en-IN", "hi-IN"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
