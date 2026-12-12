"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { L } from "@/i18n/messages";
import { useStoryAudio } from "@/lib/story/audioSettings";
import { useSoundscapeStatus } from "@/lib/story/soundscapeEngine";
import { PROFILE_LABEL } from "@/lib/story/storySynth";
import { storySource, toggleStorySnippet } from "@/lib/story/progressStore";
import { captureStoryScene } from "@/lib/story/sceneShot";
import { usePopover } from "@/lib/state/popover";
import { gloss } from "./Gloss";
import { useSaved } from "@/lib/state/saved";
import type { ContentSentence } from "@/lib/types/domain";
import type { WordStatus } from "@/lib/providers/assessment/types";
import { statusClasses } from "@/lib/design/tokens";
import { STATUS_LABEL_VI } from "@/lib/speech/scoring";
import type { HskStage } from "@/types/story";
import { PixelIcon } from "../ui/PixelIcon";
import { cx } from "../ui/primitives";

/* The story pane uses the app's own retro stationery look: square cards, 1.5px ink borders, light print shadows (soft ink, not solid black). */
export const softCard = "border-[1.5px] border-charcoal bg-paper shadow-[2px_2px_0_var(--accent-shadow)]";
/** A card floating over the full-screen scene: same paper and ink, a slightly deeper soft print shadow. */
export const overlayCard = "border-[1.5px] border-charcoal bg-paper/95 shadow-[2px_2px_0_var(--ink-shadow)]";
/** Button shape without colours: pair with `pillIdle` or an active set (cx() doesn't merge conflicting classes). */
export const pillBase = "press inline-flex items-center justify-center gap-1.5 rounded-md border-[1.5px] border-charcoal px-3 text-[13px] font-semibold shadow-[1.5px_1.5px_0_var(--ink-shadow)] disabled:cursor-not-allowed disabled:opacity-50";
export const pillIdle = "bg-paper text-charcoal hover:bg-blush-soft";
export const pillWarm = "bg-blush text-charcoal";
export const pillOn = "bg-accent text-on-accent";
export const pill = `${pillBase} ${pillIdle}`;
export const primaryPill =
  "press inline-flex items-center justify-center gap-2 rounded-md border-[1.5px] border-charcoal bg-accent px-4 text-[14px] font-bold text-on-accent shadow-[1.5px_1.5px_0_var(--ink-shadow)] hover:bg-accent-hover disabled:opacity-50";

/** A Chinese line as tappable words (opens the dictionary) with optional pinyin ruby; always wraps. */
/** `lookup={false}` renders plain words, so a tap on a reply card picks the reply instead of opening the dictionary. */
/** `marks` (token start → status) draws the same coloured speaking underlines as the TEXT / VIDEO panes. */
export function RubyLine({ sentence, pinyin, size = "md", testId, lookup = true, marks }: { sentence: ContentSentence; pinyin: boolean; size?: "sm" | "md" | "lg"; testId?: string; lookup?: boolean; marks?: ReadonlyMap<number, WordStatus> | null }) {
  const open = usePopover((s) => s.open);
  const word = (t: ContentSentence["tokens"][number]) => {
    const st = marks?.get(t.start);
    return st ? <span className={statusClasses[st].mark} title={STATUS_LABEL_VI[st]} data-word-status={st}>{t.text}</span> : t.text;
  };
  return (
    <span
      lang="zh-Hans"
      className={cx(
        "font-zh whitespace-normal break-words text-charcoal",
        pinyin ? "leading-[2.05]" : "leading-relaxed",
        size === "lg" ? "text-[18px] sm:text-[20px]" : size === "sm" ? "text-[15px]" : "text-[16px] sm:text-[17px]",
      )}
      data-testid={testId}
    >
      {sentence.tokens.map((t, i) =>
        t.isHan && !lookup ? (
          <span key={i} className="px-[1px]">
            {pinyin ? (
              <ruby className="[ruby-align:center]">
                {word(t)}
                <rt className="text-[10.5px] font-normal tracking-normal text-ruby">{t.pinyin.join("")}</rt>
              </ruby>
            ) : (
              word(t)
            )}
          </span>
        ) : t.isHan ? (
          <button
            key={i}
            type="button"
            className="press rounded-sm px-[1px] hover:bg-blush"
            onClick={(e) => {
              e.stopPropagation();
              open({ sentence, token: t, tokenIndex: i, sourceTitle: storySource() });
            }}
          >
            {pinyin ? (
              <ruby className="[ruby-align:center]">
                {word(t)}
                <rt className="text-[10.5px] font-normal tracking-normal text-ruby">{t.pinyin.join("")}</rt>
              </ruby>
            ) : (
              word(t)
            )}
          </button>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </span>
  );
}

export function HeartButton({ sentence, level, testId, compact }: { sentence: ContentSentence; level: HskStage; testId: string; compact?: boolean }) {
  const saved = useSaved((s) => Boolean(s.bySentence[sentence.id]));
  const [busy, setBusy] = useState(false);
  const label = saved ? L("Đã lưu vào ĐÃ LƯU và LUYỆN NÓI", "Saved to SAVED and SPEAKING review") : L("Lưu câu vào ĐÃ LƯU và LUYỆN NÓI", "Save line to SAVED and SPEAKING review");
  return (
    <button
      type="button"
      disabled={busy}
      data-testid={testId}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        try {
          // Saving keeps a screenshot of the scene, like a video snippet's frame.
          const frame = saved ? null : await captureStoryScene();
          await toggleStorySnippet(sentence, level, { frame });
        } finally {
          setBusy(false);
        }
      }}
      className={cx(pillBase, "h-8 shrink-0 px-2.5", saved ? pillWarm : pillIdle)}
    >
      <PixelIcon name={saved ? "heart" : "heart-empty"} />
      {!compact && <span>{saved ? L("Đã lưu", "Saved") : L("Lưu câu", "Save Snippet")}</span>}
    </button>
  );
}

/** A small round icon pill for the top bar (progressive disclosure of helpers). */
export function IconPill({ label, active, onClick, children, testId, activeClass, glossProps }: { label: string; active?: boolean; onClick(): void; children: ReactNode; testId?: string; activeClass?: string; glossProps?: Record<string, string | undefined> }) {
  // With a gloss the tooltip names the control, so the native title would only double it.
  return (
    <button type="button" aria-label={label} title={glossProps ? undefined : label} aria-pressed={active} onClick={onClick} data-testid={testId} {...glossProps} className={cx(pillBase, "h-9 w-9 px-0", active ? (activeClass ?? pillWarm) : pillIdle)}>
      {children}
    </button>
  );
}

function Switch({ label, on, onToggle, testId }: { label: string; on: boolean; onToggle(): void; testId?: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={onToggle} data-testid={testId} className={cx(
        "press relative h-6 w-11 shrink-0 rounded-none border-[1.5px] border-charcoal transition-colors after:absolute after:top-[2px] after:h-4 after:w-4 after:border-[1.5px] after:border-charcoal after:bg-paper after:transition-[left] after:content-['']",
        on ? "bg-accent after:left-[21px]" : "bg-cream-deep after:left-[2px]",
      )}
    />
  );
}

function Row({ label, zh, on, value, onToggle, onValue, testId, disabled }: { label: string; zh?: string; on: boolean; value: number; onToggle(): void; onValue(v: number): void; testId: string; disabled?: boolean }) {
  const name = zh ? `${zh} · ${label}` : label;
  return (
    <div className={cx("flex flex-col gap-1 py-1.5", disabled && "opacity-45")} data-testid={testId}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold text-charcoal">
          {zh && <span className="mr-1 font-bold">{zh}</span>}
          {zh ? <span className="font-medium text-charcoal/75">{label}</span> : label}
        </span>
        <Switch label={name} on={on} onToggle={onToggle} />
      </div>
      <input type="range" min={0} max={100} value={Math.round(value * 100)} disabled={!on || disabled} onChange={(e) => onValue(Number(e.target.value) / 100)} aria-label={name} className="w-full accent-[var(--accent-primary)] disabled:opacity-40" />
    </div>
  );
}

/** 🎵 Audio: NPC voice, scene sound (rain, traffic, the restaurant…), background music, sound effects. */
export function AudioPopover({ clerkChoice = false, ambienceLabel }: { clerkChoice?: boolean; ambienceLabel?: string } = {}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const a = useStoryAudio();
  const profile = useSoundscapeStatus((s) => s.profile);
  const ducking = useSoundscapeStatus((s) => s.ducking);
  useEffect(() => useStoryAudio.getState().hydrate(), []);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={wrap} className="relative">
      <IconPill label={L("Âm thanh", "Audio")} active={open} onClick={() => setOpen((v) => !v)} testId="audio-toggle" glossProps={gloss("声音", { en: "Sound & music", vi: "Âm thanh & nhạc" })}>
        <span aria-hidden>🎵</span>
      </IconPill>
      {open && (
        <div className={cx(overlayCard, "absolute right-0 top-11 z-50 max-h-[calc(100vh-120px)] w-[min(300px,86vw)] overflow-y-auto px-4 py-2")} role="dialog" aria-label={L("Âm thanh", "Audio")} data-testid="audio-popover">
          <div className="flex items-center justify-between gap-3 border-b border-charcoal/15 pb-2 pt-1" data-testid="audio-scene-master">
            <span className="flex min-w-0 flex-col">
              <span className="text-[13px] font-bold text-charcoal">{L("Âm thanh cảnh", "Scene audio")}</span>
              {profile && (
                <span className="mt-0.5 inline-flex w-fit items-center gap-1 border border-charcoal/30 bg-blush-soft px-1.5 py-px text-[11px] font-semibold text-charcoal" data-testid="audio-profile-badge" data-profile={profile}>
                  ♪ {PROFILE_LABEL[profile].zh} · {L(PROFILE_LABEL[profile].vi, PROFILE_LABEL[profile].en)}
                </span>
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-charcoal/70">{a.sceneAudioOn ? "ON" : "OFF"}</span>
              <Switch label={L("Âm thanh cảnh", "Scene audio")} on={a.sceneAudioOn} onToggle={() => a.set({ sceneAudioOn: !a.sceneAudioOn })} testId="audio-scene-switch" />
            </span>
          </div>
          <Row label={L("Giọng nhân vật", "NPC voice")} on={a.voiceOn} value={a.voiceVolume} onToggle={() => a.set({ voiceOn: !a.voiceOn })} onValue={(v) => a.set({ voiceVolume: v })} testId="audio-voice" />
          {clerkChoice && (
            <div className="flex items-center justify-between gap-3 py-2" data-testid="audio-clerk">
              <span className="text-[13px] font-semibold">{L("Giọng nhân viên 店员", "Shop assistant voice 店员")}</span>
              <span className="flex gap-1.5" role="radiogroup">
                {(["female", "male"] as const).map((g) => (
                  <button key={g} type="button" role="radio" aria-checked={a.clerkVoice === g} data-testid={`clerk-${g}`} onClick={() => a.set({ clerkVoice: g })} className={cx(pillBase, "h-8 px-2.5 text-[12px]", a.clerkVoice === g ? pillOn : pillIdle)}>
                    {g === "female" ? L("Nữ", "Female") : L("Nam", "Male")}
                  </button>
                ))}
              </span>
            </div>
          )}
          <Row zh="音乐" label={L("Nhạc nền", "Music bed")} disabled={!a.sceneAudioOn} on={a.musicOn} value={a.musicVolume} onToggle={() => a.set({ musicOn: !a.musicOn })} onValue={(v) => a.set({ musicVolume: v })} testId="audio-music" />
          <Row zh="环境" label={ambienceLabel ?? L("Phòng & phố (mưa, xe…)", "Room & street (rain, traffic…)")} disabled={!a.sceneAudioOn} on={a.ambienceOn} value={a.ambienceVolume} onToggle={() => a.set({ ambienceOn: !a.ambienceOn })} onValue={(v) => a.set({ ambienceVolume: v })} testId="audio-ambience" />
          <Row zh="音效" label={L("Đồ vật & thao tác", "Props & actions")} disabled={!a.sceneAudioOn} on={a.sfxOn} value={a.sfxVolume} onToggle={() => a.set({ sfxOn: !a.sfxOn })} onValue={(v) => a.set({ sfxVolume: v })} testId="audio-sfx" />
          <div className="flex flex-col gap-1 border-t border-charcoal/15 py-2" data-testid="audio-ducking">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-charcoal">
                <span className="mr-1 font-bold">人声优先自动降音</span>
                <span className="block text-[11px] font-medium text-charcoal/70">{L("Hạ nhạc & tiếng nền khi nhân vật nói hoặc bạn thu âm", "Lower music & ambience while the NPC speaks or you record")}</span>
              </span>
              <Switch label={L("Ưu tiên giọng nói", "Voice priority ducking")} on={a.duckingOn} onToggle={() => a.set({ duckingOn: !a.duckingOn })} testId="audio-ducking-switch" />
            </div>
            {a.duckingOn && ducking && (
              <span className="inline-flex w-fit items-center gap-1.5 bg-blush-soft px-1.5 py-px text-[11px] font-semibold text-charcoal" data-testid="audio-ducking-live" role="status">
                <span aria-hidden className="h-1.5 w-1.5 animate-pulse bg-accent" />
                Ducking Active · 护航人声
              </span>
            )}
          </div>
          <p className="border-t border-charcoal/15 py-2 text-[11px] leading-snug text-charcoal/70" data-testid="audio-credits">
            {L("Âm thanh thật từ Oculus Audio Pack (CC BY 4.0), Freesound (CC0 / CC BY 4.0) và Kenney (CC0); nhạc của John Bartmann và Komiku (CC0). Nhạc nền 6 chiến dịch và âm thanh đồ vật được tổng hợp trực tiếp.", "Real recordings from the Oculus Audio Pack (CC BY 4.0), Freesound (CC0 / CC BY 4.0) and Kenney (CC0); music by John Bartmann and Komiku (CC0). The six campaigns' music beds and prop sounds are synthesized live.")}{" "}
            <a href="/audio/story/CREDITS.md" target="_blank" rel="noreferrer" className="underline">
              {L("Chi tiết", "Details")}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

/** The story switcher icon: a hot pot, a little red-and-white corner store, a market basket of greens, a coffee cup, an ice cream, a briefcase, a walk-up flat with a key, a metro train, a bowl of noodles a phone showing a livestream with a shopping bag, or a saw-tooth factory with a desk fan. */
export function StoryIcon({ size = 22, icon = "hotpot" }: { size?: number; icon?: "hotpot" | "store" | "market" | "cafe" | "icecream" | "career" | "home" | "metro" | "noodles" | "livestream" | "factory" }) {
  if (icon === "factory")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <rect x={70} y={10} width={12} height={34} fill="#FF8383" stroke="#37343A" strokeWidth={4} />
        <path d="M8 90 V44 L30 30 V44 L52 30 V44 L74 30 V90z" fill="#FFF0EB" stroke="#37343A" strokeWidth={4} strokeLinejoin="round" />
        <rect x={74} y={40} width={18} height={50} fill="#FFC193" stroke="#37343A" strokeWidth={4} />
        <rect x={16} y={56} width={12} height={10} fill="#9CC9E4" stroke="#37343A" strokeWidth={3} />
        <rect x={38} y={56} width={12} height={10} fill="#9CC9E4" stroke="#37343A" strokeWidth={3} />
        <circle cx={62} cy={68} r={11} fill="#FFFDF9" stroke="#37343A" strokeWidth={3} />
        <path d="M62 68 l0 -9 M62 68 l8 5 M62 68 l-8 5" stroke="#FF3737" strokeWidth={4} strokeLinecap="round" />
        <path d="M62 79 v8 M54 89 h16" stroke="#37343A" strokeWidth={4} strokeLinecap="round" />
      </svg>
    );
  if (icon === "livestream")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <rect x={22} y={6} width={46} height={84} rx={9} fill="#FFF0EB" stroke="#37343A" strokeWidth={4} />
        <rect x={28} y={16} width={34} height={54} rx={3} fill="#FFC193" stroke="#37343A" strokeWidth={3} />
        <circle cx={45} cy={34} r={8} fill="#FFFDF9" stroke="#37343A" strokeWidth={3} />
        <path d="M33 60 q12 -16 24 0" fill="#FF8383" stroke="#37343A" strokeWidth={3} />
        <rect x={30} y={19} width={14} height={7} rx={2} fill="#FF3737" />
        <path d="M60 52 h30 l-4 36 h-22z" fill="#FF3737" stroke="#37343A" strokeWidth={4} strokeLinejoin="round" />
        <path d="M67 52 q8 -14 16 0" fill="none" stroke="#37343A" strokeWidth={4} />
      </svg>
    );
  if (icon === "home")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M10 44 L50 12 L90 44" fill="#FF8383" stroke="#2B2438" strokeWidth={5} strokeLinejoin="round" />
        <rect x={18} y={42} width={64} height={48} fill="#FFF0EB" stroke="#2B2438" strokeWidth={4} />
        <rect x={28} y={52} width={14} height={12} fill="#9CC9E4" stroke="#2B2438" strokeWidth={3} />
        <rect x={58} y={52} width={14} height={12} fill="#9CC9E4" stroke="#2B2438" strokeWidth={3} />
        <rect x={42} y={68} width={16} height={22} fill="#C0392B" stroke="#2B2438" strokeWidth={3} />
        <circle cx={78} cy={76} r={9} fill="#F2C14E" stroke="#2B2438" strokeWidth={3} />
        <path d="M78 85 v10 M78 91 h5" stroke="#2B2438" strokeWidth={3} />
      </svg>
    );
  if (icon === "noodles")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M60 8 L44 50 M74 12 L52 50" stroke="#B9803E" strokeWidth={5} strokeLinecap="round" />
        <path d="M10 48 H90 Q86 90 50 92 Q14 90 10 48z" fill="#FAFAF7" stroke="#2B2438" strokeWidth={4} strokeLinejoin="round" />
        <path d="M16 60 H84" stroke="#3B6EA5" strokeWidth={4} />
        <ellipse cx={50} cy={48} rx={40} ry={9} fill="#C8471F" stroke="#2B2438" strokeWidth={4} />
        <path d="M28 46 q8 -6 16 0 t16 0" stroke="#F3D58C" strokeWidth={4} fill="none" />
        <circle cx={66} cy={46} r={4} fill="#5FA34A" />
      </svg>
    );
  if (icon === "metro")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <rect x={20} y={8} width={60} height={72} rx={14} fill="#FFF0EB" stroke="#37343A" strokeWidth={4} />
        <rect x={28} y={18} width={44} height={26} rx={4} fill="#8FD0E8" stroke="#37343A" strokeWidth={3} />
        <path d="M20 52 h60" stroke="#FF3737" strokeWidth={6} />
        <circle cx={34} cy={66} r={5} fill="#FFC193" stroke="#37343A" strokeWidth={3} />
        <circle cx={66} cy={66} r={5} fill="#FFC193" stroke="#37343A" strokeWidth={3} />
        <path d="M32 80 L22 94 M68 80 L78 94" stroke="#37343A" strokeWidth={5} strokeLinecap="round" />
      </svg>
    );
  if (icon === "career")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M36 30 v-8 q0 -6 6 -6 h16 q6 0 6 6 v8" stroke="#2B2438" strokeWidth={5} fill="none" />
        <rect x={10} y={30} width={80} height={56} rx={8} fill="#2F5D8C" stroke="#2B2438" strokeWidth={4} />
        <path d="M10 52 h80" stroke="#1F3F62" strokeWidth={4} />
        <rect x={42} y={46} width={16} height={12} rx={2} fill="#F2C14E" stroke="#2B2438" strokeWidth={3} />
      </svg>
    );
  if (icon === "icecream")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M30 50 L50 96 L70 50z" fill="#E9B872" stroke="#2B2438" strokeWidth={4} strokeLinejoin="round" />
        <path d="M38 62 L60 54 M42 74 L57 68" stroke="#B9803E" strokeWidth={3} />
        <path d="M26 50 Q24 34 38 32 Q40 16 54 20 Q60 6 68 18 Q78 26 72 36 Q80 44 74 50z" fill="#FAFAF7" stroke="#2B2438" strokeWidth={4} strokeLinejoin="round" />
        <path d="M44 30 L48 18 L54 26 L60 16 L62 30z" fill="#F2C230" stroke="#2B2438" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    );
  if (icon === "cafe")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M58 6 L50 34" stroke="#2E4E9E" strokeWidth={6} strokeLinecap="round" />
        <path d="M22 30 Q50 14 78 30z" fill="#FAFAF7" stroke="#2B2438" strokeWidth={4} />
        <path d="M20 32 H80 L72 94 H28z" fill="#FAFAF7" stroke="#2B2438" strokeWidth={4} strokeLinejoin="round" />
        <path d="M24 52 H76 L73 74 H27z" fill="#2E4E9E" />
        <circle cx={50} cy={63} r={6} fill="none" stroke="#FAFAF7" strokeWidth={3} />
      </svg>
    );
  if (icon === "market")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <path d="M28 40 q4 -30 22 -30 q18 0 22 30" stroke="#2B2438" strokeWidth={5} fill="none" />
        <path d="M30 42 q-6 -18 6 -26 q8 12 2 26z M46 40 q-2 -22 10 -28 q6 14 -2 28z" fill="#4E9A45" stroke="#2B2438" strokeWidth={3} />
        <circle cx={66} cy={36} r={10} fill="#F39A2D" stroke="#2B2438" strokeWidth={3} />
        <path d="M8 40 h84 l-10 50 h-64z" fill="#C99A5A" stroke="#2B2438" strokeWidth={4} />
        <path d="M14 56 h72 M18 72 h64" stroke="#8F6B3E" strokeWidth={4} />
      </svg>
    );
  if (icon === "store")
    return (
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
        <rect x={10} y={30} width={80} height={60} fill="#F4F4F2" stroke="#2B2438" strokeWidth={4} />
        <rect x={6} y={18} width={88} height={20} fill="#E1251B" stroke="#2B2438" strokeWidth={4} />
        <rect x={38} y={52} width={24} height={38} fill="#8FD0E8" stroke="#2B2438" strokeWidth={4} />
        <rect x={16} y={48} width={16} height={18} fill="#8FD0E8" stroke="#2B2438" strokeWidth={3} />
        <rect x={68} y={48} width={16} height={18} fill="#8FD0E8" stroke="#2B2438" strokeWidth={3} />
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
      <path d="M30 30 q-6 -10 0 -18 M50 28 q-6 -10 0 -18 M70 30 q-6 -10 0 -18" stroke="#C9B7A8" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M12 46 h76 v14 q0 24 -38 24 q-38 0 -38 -24z" fill="#C9CDD2" />
      <ellipse cx={50} cy={46} rx={38} ry={10} fill="#E2553A" />
      <path d="M50 37 C 42 41, 58 51, 50 55 A 38 10 0 0 0 88 46 A 38 10 0 0 0 50 37z" fill="#F38A5C" />
      <rect x={2} y={48} width={12} height={6} fill="#A9AEB4" />
      <rect x={86} y={48} width={12} height={6} fill="#A9AEB4" />
    </svg>
  );
}
