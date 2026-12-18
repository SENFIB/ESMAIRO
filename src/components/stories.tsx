"use client";

/* WordPress serves user-uploaded media from a configurable origin; keep direct URLs. */
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Clock3, X } from "lucide-react";
import { useApp } from "@/components/app-provider";

type Story = {
  id: string;
  title: string;
  caption: string;
  mediaUrl: string;
  mediaType: "image" | "video" | "text";
  background: string;
  createdAt: number;
  expiresAt: number;
};

const STORY_DURATION = 7000;

function isStory(value: unknown): value is Story {
  if (!value || typeof value !== "object") return false;
  const story = value as Partial<Story>;
  return typeof story.id === "string" && typeof story.title === "string" &&
    typeof story.expiresAt === "number" && typeof story.createdAt === "number" &&
    typeof story.mediaUrl === "string" && typeof story.background === "string";
}

export function StoriesBar() {
  const { tx } = useApp();
  const [stories, setStories] = useState<Story[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [seen, setSeen] = useState<string[]>([]);

  const refreshStories = useCallback(async () => {
    try {
      const response = await fetch("/api/stories", { cache: "no-store" });
      if (!response.ok) return;
      const result = (await response.json()) as { stories?: unknown };
      const active = Array.isArray(result.stories) ? result.stories.filter(isStory).filter((story) => story.expiresAt * 1000 > Date.now()) : [];
      setStories(active);
      setActiveIndex((index) => index !== null && index >= active.length ? null : index);
    } catch {
      setStories((current) => current.filter((story) => story.expiresAt * 1000 > Date.now()));
    }
  }, []);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => { void refreshStories(); }, 0);
    const refreshTimer = window.setInterval(() => void refreshStories(), 60_000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(refreshTimer);
    };
  }, [refreshStories]);

  useEffect(() => {
    if (!stories.length) return;
    const expiryTimer = window.setInterval(() => {
      const now = Date.now();
      if (stories.some((item) => item.expiresAt * 1000 <= now)) {
        setStories((current) => current.filter((item) => item.expiresAt * 1000 > now));
        setActiveIndex(null);
      }
    }, 1000);
    return () => window.clearInterval(expiryTimer);
  }, [stories]);

  const closeViewer = useCallback(() => setActiveIndex(null), []);
  const nextStory = useCallback(() => setActiveIndex((index) => index === null || index >= stories.length - 1 ? null : index + 1), [stories.length]);
  const previousStory = useCallback(() => setActiveIndex((index) => index === null ? null : Math.max(0, index - 1)), []);

  useEffect(() => {
    if (activeIndex === null) return;
    const story = stories[activeIndex];
    if (!story) return;
    const timer = window.setTimeout(nextStory, story.mediaType === "video" ? 20_000 : STORY_DURATION);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") previousStory();
      if (event.key === "ArrowLeft") nextStory();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, stories, nextStory, previousStory, closeViewer]);

  if (!stories.length) return null;
  const story = activeIndex === null ? null : stories[activeIndex];

  return (
    <>
      <section className="stories-strip fade-in -mb-6" aria-label={tx({ fa: "استوری‌های ESMAIRO", ar: "قصص ESMAIRO", en: "ESMAIRO stories" })}>
        <div className="stories-strip-heading">
          <div className="flex items-center gap-2">
            <span className="stories-strip-icon"><Camera className="h-4 w-4" /></span>
            <div>
              <h2>{tx({ fa: "لحظه‌های ESMAIRO", ar: "لحظات ESMAIRO", en: "ESMAIRO moments" })}</h2>
              <p>{tx({ fa: "استوری‌ها فقط تا ۲۴ ساعت", ar: "القصص متاحة لمدة ٢٤ ساعة", en: "Stories disappear after 24 hours" })}</p>
            </div>
          </div>
          <span className="stories-live"><span />{tx({ fa: "استوری زنده", ar: "قصة مباشرة", en: "Stories" })}</span>
        </div>
        <div className="stories-list">
          {stories.map((item, index) => {
            const isSeen = seen.includes(item.id);
            return (
              <button type="button" key={item.id} className="story-bubble" onClick={() => { setSeen((current) => current.includes(item.id) ? current : [...current, item.id]); setActiveIndex(index); }} aria-label={`${item.title}, ${tx({ fa: "بازکردن استوری", ar: "افتح القصة", en: "Open story" })}`}>
                <span className={`story-ring ${isSeen ? "is-seen" : ""}`}>
                  <span className="story-avatar" style={{ background: item.background }}>
                    {item.mediaType === "image" && item.mediaUrl ? <img src={item.mediaUrl} alt="" loading="lazy" /> : item.mediaType === "video" ? <span className="story-avatar-video">▶</span> : <span className="story-avatar-mark">E</span>}
                  </span>
                </span>
                <span className="story-bubble-title">{item.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {story && (
        <div className="story-viewer-backdrop" role="presentation" onClick={closeViewer}>
          <div className="story-viewer" role="dialog" aria-modal="true" aria-label={story.title} onClick={(event) => event.stopPropagation()}>
            <div className="story-progress-track"><span key={story.id} style={{ animationDuration: `${story.mediaType === "video" ? 20 : STORY_DURATION / 1000}s` }} /></div>
            <header className="story-viewer-header">
              <span className="story-viewer-brand"><span className="story-avatar-mark">E</span><span>ESMAIRO</span><span className="story-viewer-dot">·</span><Clock3 className="h-3.5 w-3.5" /><span>{tx({ fa: "۲۴ ساعت", ar: "٢٤ ساعة", en: "24h" })}</span></span>
              <button type="button" className="story-viewer-close" onClick={closeViewer} aria-label={tx({ fa: "بستن", ar: "إغلاق", en: "Close" })}><X className="h-5 w-5" /></button>
            </header>
            <div className="story-viewer-content" style={{ background: story.background }}>
              {story.mediaUrl && story.mediaType === "image" && <img className="story-media" src={story.mediaUrl} alt={story.title} />}
              {story.mediaUrl && story.mediaType === "video" && <video className="story-media" src={story.mediaUrl} autoPlay muted playsInline onEnded={nextStory} />}
              <div className={`story-copy ${story.mediaUrl ? "has-media" : ""}`}>
                {!story.mediaUrl && <span className="story-copy-mark"><span className="story-avatar-mark">E</span></span>}
                <h3>{story.title}</h3>
                {story.caption && <p>{story.caption}</p>}
              </div>
            </div>
            <button type="button" className="story-nav story-nav-prev" onClick={previousStory} aria-label={tx({ fa: "استوری قبلی", ar: "القصة السابقة", en: "Previous story" })}><ChevronRight className="h-6 w-6" /></button>
            <button type="button" className="story-nav story-nav-next" onClick={nextStory} aria-label={tx({ fa: "استوری بعدی", ar: "القصة التالية", en: "Next story" })}><ChevronLeft className="h-6 w-6" /></button>
          </div>
        </div>
      )}
    </>
  );
}
