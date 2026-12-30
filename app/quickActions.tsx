"use client";
import { useEffect, useState, useRef } from "react";
import { Volume2, Square, Mic, MapPin, Phone, Download } from "lucide-react";
import { useLanguage } from "./language";
export function QuickActions({ text }: { text: string }) {
  const { tr, lang } = useLanguage();
  const [speaking, speak] = useState(false),
    [recording, record] = useState(false),
    [audio, setAudio] = useState(""),
    [gps, G] = useState(""),
    [error, E] = useState("");
  const ref = useRef<MediaRecorder | null>(null),
    live = useRef(false);
  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
      const r = ref.current;
      if (r) {
        r.onstop = null;
        r.stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);
  useEffect(
    () => () => {
      if (audio) URL.revokeObjectURL(audio);
    },
    [audio],
  );
  useEffect(() => {
    speak(false);
    return () => window.speechSynthesis?.cancel();
  }, [text, lang]);
  function read() {
    E("");
    if (!window.speechSynthesis) return E("Voice unavailable");
    if (speaking) {
      speechSynthesis.cancel();
      speak(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang + "-IN";
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(
      (v) => v.lang.toLowerCase().split(/[-_]/)[0] === lang,
    );
    if (voices.length && !voice) return E("Voice unavailable");
    if (voice) utterance.voice = voice;
    utterance.onend = () => speak(false);
    utterance.onerror = (e) => {
      speak(false);
      if (!["interrupted", "canceled"].includes(e.error))
        E("Voice unavailable");
    };
    speak(true);
    speechSynthesis.speak(utterance);
  }
  function locate() {
    E("");
    if (!navigator.geolocation) return E("Location unavailable");
    G("pending");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        G(
          "https://maps.google.com/?q=" +
            coords.latitude +
            "," +
            coords.longitude,
        ),
      () => {
        G("");
        E("Location unavailable. Check your browser permissions.");
      },
      { timeout: 10000 },
    );
  }
  async function note() {
    E("");
    if (recording) {
      if (ref.current?.state === "recording") ref.current.stop();
      return;
    }
    let stream: MediaStream;
    try {
      if (!window.MediaRecorder) throw Error();
      record(true);
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!live.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const r = (ref.current = new MediaRecorder(stream));
      const parts: Blob[] = [];
      r.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data);
      };
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        record(false);
        if (parts.length)
          setAudio(URL.createObjectURL(new Blob(parts, { type: r.mimeType })));
        else E("Recording unavailable");
      };
      r.start();
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      record(false);
      E("Recording unavailable");
    }
  }
  return (
    <>
      <div className="protocolActions">
        <button onClick={read}>
          {speaking ? <Square /> : <Volume2 />}
          {tr(speaking ? "Stop reading" : "Read aloud")}
        </button>
        <button onClick={locate} disabled={gps === "pending"}>
          <MapPin />
          {tr(gps === "pending" ? "Locating…" : "Share your location")}
        </button>
        <button onClick={note} aria-pressed={recording}>
          {recording ? <Square /> : <Mic />}
          {tr(recording ? "Stop recording" : "Record note")}
        </button>
        <a href="tel:112">
          <Phone />
          {tr("Call 112")}
        </a>
      </div>
      {error && <p role="alert">{tr(error)}</p>}
      {gps && gps !== "pending" && (
        <div className="callout">
          <p>
            {tr(
              "Get a map link to send to a trusted person. Nothing is sent automatically.",
            )}
          </p>
          <input
            aria-label={tr("Location link")}
            dir="ltr"
            value={gps}
            readOnly
            onFocus={(e) => e.target.select()}
          />
          <button className="more" onClick={() => G("")}>
            {tr("Remove link")}
          </button>
        </div>
      )}
      {audio && (
        <div className="line">
          <audio controls src={audio} />
          <a
            className="more"
            download={
              "RightWise-" +
              Date.now() +
              (ref.current?.mimeType.includes("mp4") ? ".m4a" : ".webm")
            }
            href={audio}
          >
            <Download />
            {tr("Download note")}
          </a>
          <button onClick={() => setAudio("")}>{tr("Clear")}</button>
        </div>
      )}
    </>
  );
}
