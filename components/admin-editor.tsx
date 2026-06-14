"use client";
import { useEffect, useMemo, useState } from "react";
import { Lock, Download, Copy, Check, FileText, LogOut, ShieldAlert } from "lucide-react";

const ADMIN_CODE = process.env.NEXT_PUBLIC_ADMIN_CODE || "mwadmin2026";

function slugify(s: string): string {
  const map: Record<string, string> = { á: "a", é: "e", í: "i", ó: "o", ö: "o", ő: "o", ú: "u", ü: "u", ű: "u" };
  return s
    .toLowerCase()
    .replace(/[áéíóöőúüű]/g, (c) => map[c] || c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function AdminEditor() {
  const [authed, setAuthed] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(false);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [excerpt, setExcerpt] = useState("");
  const [author, setAuthor] = useState("Maczkó Márk");
  const [tags, setTags] = useState("");
  const [cover, setCover] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("mw-admin-ok") === "1") setAuthed(true);
  }, []);

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim() === ADMIN_CODE) {
      setAuthed(true);
      sessionStorage.setItem("mw-admin-ok", "1");
    } else {
      setCodeError(true);
    }
  }

  function logout() {
    setAuthed(false);
    sessionStorage.removeItem("mw-admin-ok");
    setCode("");
  }

  const slug = useMemo(() => slugify(title) || "uj-bejegyzes", [title]);

  const fileContent = useMemo(() => {
    const tagList = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const fm = [
      "---",
      `title: ${JSON.stringify(title || "Cím")}`,
      `date: ${JSON.stringify(date)}`,
      `excerpt: ${JSON.stringify(excerpt)}`,
      `author: ${JSON.stringify(author)}`,
      `tags: [${tagList.map((t) => JSON.stringify(t)).join(", ")}]`,
      ...(cover ? [`cover: ${JSON.stringify(cover)}`] : []),
      "---",
      "",
      body || "Ide írd a bejegyzés szövegét (Markdown).",
      "",
    ].join("\n");
    return fm;
  }, [title, date, excerpt, author, tags, cover, body]);

  function download() {
    const blob = new Blob([fileContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(fileContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  if (!authed) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl border border-white/10 bg-neutral-900/50 p-7">
          <div className="flex items-center gap-2 mb-1">
            <Lock className="size-5 text-emerald-400" />
            <h1 className="font-display text-xl font-bold text-white">MW Admin</h1>
          </div>
          <p className="text-sm text-neutral-400 mb-5">Add meg a belépőkódot a blogszerkesztőhöz.</p>
          <input
            type="password"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setCodeError(false);
            }}
            placeholder="Belépőkód"
            autoFocus
            className="w-full rounded-lg border border-white/10 bg-neutral-900/60 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 transition"
          />
          {codeError && <p className="mt-2 text-sm text-red-400">Hibás kód.</p>}
          <button className="mt-4 w-full rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-black hover:opacity-95 transition">
            Belépés
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FileText className="size-5 text-emerald-400" />
          <h1 className="font-display text-2xl font-bold text-white">Új blogbejegyzés</h1>
        </div>
        <button onClick={logout} className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition">
          <LogOut className="size-4" /> Kilépés
        </button>
      </div>

      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
        <ShieldAlert className="size-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-neutral-300 leading-relaxed">
          Ez egy <strong>helyi szerkesztő</strong>. A belépés egyszerű kód-kapu — statikus oldalon ez a biztonságos megoldás,
          mert nincs élő, támadható bejelentkezés a neten. A bejegyzést <strong>.md fájlként hozod létre</strong>: töltsd le,
          tedd a <code className="text-emerald-300">content/blog/</code> mappába, majd commit + push → és élesedik a következő deploykor.
          <br />
          <strong>Időzítés:</strong> ha <strong>jövőbeli dátumot</strong> adsz meg, a poszt csak a megadott napon jelenik meg (a napi
          automatikus build teszi közzé) — így előre megírhatsz több hetet, és egyszer commitolsz.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Szerkesztő */}
        <div className="space-y-3">
          <Field label="Cím">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="A bejegyzés címe" className={inputCls} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Dátum">
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
            </Field>
            <Field label="Szerző">
              <input value={author} onChange={(e) => setAuthor(e.target.value)} className={inputCls} />
            </Field>
          </div>
          <Field label="Rövid leírás (excerpt)">
            <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} placeholder="1-2 mondat a listához és a kereséshez" className={inputCls} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Címkék (vesszővel)">
              <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="GEO, AI, weboldal" className={inputCls} />
            </Field>
            <Field label="Borítókép URL (opcionális)">
              <input value={cover} onChange={(e) => setCover(e.target.value)} placeholder="/og.png" className={inputCls} />
            </Field>
          </div>
          <Field label="Tartalom (Markdown)">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={16}
              placeholder={"## Alcím\n\nSzöveg **félkövérrel**, [link](/kapcsolat), felsorolás:\n\n- első\n- második"}
              className={`${inputCls} font-mono text-xs leading-relaxed`}
            />
          </Field>
        </div>

        {/* Kimenet */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-400">
              Fájlnév: <code className="text-emerald-300">{slug}.md</code>
            </span>
            <div className="flex gap-2">
              <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white hover:bg-white/10 transition">
                {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />} {copied ? "Másolva" : "Másolás"}
              </button>
              <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 px-3 py-1.5 text-xs font-semibold text-black hover:opacity-95 transition">
                <Download className="size-3.5" /> Letöltés .md
              </button>
            </div>
          </div>
          <pre className="rounded-xl border border-white/10 bg-neutral-950 p-4 text-[11px] leading-relaxed text-neutral-300 overflow-auto max-h-[560px] whitespace-pre-wrap">
            {fileContent}
          </pre>
        </div>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-white/10 bg-neutral-900/60 px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 transition";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs text-neutral-400 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
