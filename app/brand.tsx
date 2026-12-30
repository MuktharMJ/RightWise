"use client";
import { useLanguage } from "./language";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUp, ArrowRight } from "lucide-react";
const links = [
  [
    "Discover",
    ["Rights library", "/explore"],
    ["Pocket guides", "/offline"],
    ["Official sources", "/resources"],
  ],
  [
    "Tools",
    ["Ask RightWise", "/ask"],
    ["Read a document", "/documents"],
    ["Prepare a draft", "/help"],
  ],
  [
    "Workspace",
    ["My cases", "/cases"],
    ["Evidence vault", "/vault"],
    ["Timeline", "/timeline"],
  ],
  [
    "Get help",
    ["Emergency", "/emergency"],
    ["Legal aid", "https://nalsa.gov.in/"],
    ["Account", "/account"],
  ],
] as const;
export function Footer() {
  const { tr, lang } = useLanguage();
  const router = useRouter(),
    [q, Q] = useState(""),
    reduce = useReducedMotion();
  return (
    <footer className="mega">
      <div className="footinside">
        <div className="footTop">
          <div>
            <h2>{tr("What’s on your mind?")}</h2>
            <p>{tr("Search the rights library.")}</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/explore?q=" + encodeURIComponent(q.trim()));
              Q("");
              setTimeout(
                () => window.dispatchEvent(new Event("rw-search")),
                150,
              );
              window.scrollTo(0, 0);
            }}
          >
            <input
              aria-label={tr("Search the rights library")}
              placeholder={tr("Try “deposit” or “refund”")}
              required
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
            <button aria-label={tr("Search topics")}>
              <ArrowRight />
            </button>
          </form>
        </div>
        <div className="bigtype">
          RightWise<span>.</span>
          {["shop", "car", "cap", "book", "shield", "safety", "bag"].map(
            (k, i) => (
              <motion.div
                key={k}
                drag
                dragSnapToOrigin
                dragMomentum={false}
                whileDrag={{ scale: 1.28, zIndex: 4 }}
                whileHover={{ scale: 1.12 }}
                className={"decal d" + i}
                animate={
                  reduce
                    ? undefined
                    : {
                        y: [0, -9, 0],
                        rotate: [-16 + i * 6, -10 + i * 6, -16 + i * 6],
                      }
                }
                transition={{
                  y: { repeat: Infinity, duration: 3 + i * 0.31 },
                  rotate: { repeat: Infinity, duration: 4 + i * 0.4 },
                }}
              >
                <img alt="" draggable="false" src={"/" + k + ".webp"} />
              </motion.div>
            ),
          )}
        </div>
        <div className="footlinks">
          {links.map(([title, ...items]) => (
            <div key={title}>
              <b>{tr(title)}</b>
              {items.map(([name, url]) => (
                <Link href={url} key={url}>
                  {tr(name)}
                </Link>
              ))}
            </div>
          ))}
          <button
            aria-label={tr("Back to top")}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduce ? "instant" : "smooth",
              })
            }
          >
            <ArrowUp />
          </button>
        </div>
        <div className="footbase">
          <img
            className="brandMark"
            src="/rightwise.svg"
            alt=""
            width="32"
            height="22"
          />{" "}
          {tr("RightWise · India")}{" "}
          <small>
            {tr(
              "General information only. Consult a qualified lawyer for advice on your situation.",
            )}{" "}
          </small>
        </div>
      </div>
    </footer>
  );
}
