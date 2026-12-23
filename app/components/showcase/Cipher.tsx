"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionEnabled } from "../../hooks/useMotionEnabled";
import { useLocale } from "../../i18n/LocaleProvider";

const ROUNDS = 600_000;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const FIRST = "correct horse battery staple";

/** A key like the ones of the vault: AES-256, out of a password and PBKDF2. */
async function makeKey() {
  const secret = crypto.getRandomValues(new Uint8Array(24));
  const base = await crypto.subtle.importKey("raw", secret, "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", iterations: ROUNDS, salt: crypto.getRandomValues(new Uint8Array(16)) },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
}

async function encrypt(key: CryptoKey, text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...iv, ...new Uint8Array(sealed)));
}

/** What Contras does with each entry, for real: type and see what gets saved. */
export function Cipher() {
  const { t } = useLocale();
  const moving = useMotionEnabled();
  const [text, setText] = useState(FIRST);
  const [sealed, setSealed] = useState("");
  const boxRef = useRef<HTMLElement>(null);
  const outRef = useRef<HTMLParagraphElement>(null);
  const [key, setKey] = useState<CryptoKey | null>(null);

  // 600,000 rounds are felt: only when it is about to be seen.
  useEffect(() => {
    if (!boxRef.current || !window.isSecureContext) return;
    let gone = false;
    const sight = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      sight.disconnect();
      void makeKey().then((made) => !gone && setKey(made));
    });
    sight.observe(boxRef.current);
    return () => {
      gone = true;
      sight.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!key) return;
    let old = false;
    void encrypt(key, text).then((next) => !old && setSealed(next));
    return () => {
      old = true;
    };
  }, [key, text]);

  // Every letter spins until its own settles, from the first to the last.
  useEffect(() => {
    const out = outRef.current;
    if (!out || !sealed) return;
    if (!moving) {
      out.textContent = sealed;
      return;
    }
    let raf = 0;
    let shown = 0;
    const start = performance.now();
    const spin = (now: number) => {
      const done = ((now - start) / 620) * sealed.length;
      if (now - shown > 34 || done >= sealed.length) {
        shown = now;
        let line = "";
        for (let i = 0; i < sealed.length; i++) line += i < done ? sealed[i] : GLYPHS[(Math.random() * 64) | 0];
        out.textContent = line;
      }
      if (done < sealed.length) raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);
    return () => cancelAnimationFrame(raf);
  }, [sealed, moving]);

  return (
    <section ref={boxRef} className="case-cipher">
      <h2>{t.cipher.title}</h2>
      <p>{t.cipher.text}</p>
      <label>
        <span>{t.cipher.label}</span>
        <input
          value={text}
          maxLength={48}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          dir="auto"
          data-1p-ignore=""
          onChange={(event) => setText(event.target.value)}
        />
      </label>
      {/* Noise on purpose: nobody wants it read aloud. */}
      <p ref={outRef} className="cipher-out" dir="ltr" aria-hidden="true" />
    </section>
  );
}
