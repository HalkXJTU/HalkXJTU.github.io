"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { photos, series, type Photo, type SeriesId } from "./photo-data";
import { ResponsiveImage } from "./responsive-image";
import { useLanguage } from "./language";

type GalleryFilter = "all" | SeriesId;

type GalleryProps = {
  initialSeries?: GalleryFilter;
  initialPhotoId?: string;
  photoIds?: readonly string[];
  showFilters?: boolean;
  showHeading?: boolean;
  heading?: string;
  eyebrow?: string;
};

export function Gallery({
  initialSeries = "all",
  initialPhotoId,
  photoIds,
  showFilters = true,
  showHeading = true,
  heading = "THE INDEX",
  eyebrow = "PHOTOGRAPHY ARCHIVE",
}: GalleryProps) {
  const { language } = useLanguage();
  const t = (zh: string, en: string) => language === "zh" ? zh : en;
  const [filter, setFilter] = useState<GalleryFilter>(initialSeries);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(
    initialPhotoId && photos.some((photo) => photo.id === initialPhotoId) ? initialPhotoId : null,
  );
  const [showInfo, setShowInfo] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const sourcePhotos = useMemo(
    () => photoIds ? photoIds.map((id) => photos.find((photo) => photo.id === id)).filter((photo): photo is Photo => Boolean(photo)) : [...photos],
    [photoIds],
  );
  const visiblePhotos = useMemo(
    () => filter === "all" ? sourcePhotos : sourcePhotos.filter((photo) => photo.series === filter),
    [filter, sourcePhotos],
  );
  const activeIndex = activeId ? visiblePhotos.findIndex((photo) => photo.id === activeId) : -1;
  const activePhoto = activeIndex >= 0 ? visiblePhotos[activeIndex] : null;
  const activeSeries = activePhoto ? series.find((item) => item.id === activePhoto.series) : null;

  const closeLightbox = () => {
    if (new URLSearchParams(location.search).has("photo")) { const url=new URL(location.href); url.searchParams.delete("photo"); history.replaceState(null,"",url); }
    setActiveId(null);
    setShowInfo(false);
    window.setTimeout(() => previousFocus.current?.focus(), 0);
  };

  const openLightbox = (photo: Photo, trigger: HTMLElement) => {
    previousFocus.current = trigger;
    setActiveId(photo.id);
    setShowInfo(false);
  };

  const chooseSeries = (choice: GalleryFilter) => {
    setFilter(choice);
    const url=new URL(location.href);
    url.searchParams.delete("photo");
    if(choice==="all")url.searchParams.delete("series"); else url.searchParams.set("series", choice);
    history.replaceState(null, "", url);
  };
  const move = (direction: 1 | -1) => {
    if (activeIndex < 0) return;
    const next = (activeIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    setActiveId(visiblePhotos[next].id);
  };

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.08, rootMargin: "0px 0px -6%" },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filter]);

  useEffect(() => {
    if (!activePhoto) return;
    document.body.classList.add("lightbox-open");
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".lightbox");
        const focusable = dialog?.querySelectorAll<HTMLElement>("button, a[href]");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [activePhoto, activeIndex, visiblePhotos.length]);

  return (
    <section className="gallery-section" id="gallery" aria-labelledby={showHeading ? "gallery-title" : undefined}>
      {showHeading && (
        <div className="gallery-heading" data-reveal>
          <div><p className="section-label">{eyebrow}</p><h2 id="gallery-title">{heading}</h2></div>
          <p>{sourcePhotos.length} {t("幅作品 / 非时间顺序", "FRAMES / NO CHRONOLOGY")}<br />{t("按地点与观看节奏组织", "Organized by place and visual rhythm")}</p>
        </div>
      )}

      {showFilters && (
        <div className="filter-bar" id="filters" role="toolbar" aria-label={t("按地点筛选照片", "Filter photographs by place")}>
          <button className={filter === "all" ? "is-active" : ""} aria-pressed={filter === "all"} onClick={() => chooseSeries("all")} type="button">{t("全部", "ALL")} <span>{sourcePhotos.length}</span></button>
          {series.map((item) => {
            const count = sourcePhotos.filter((photo) => photo.series === item.id).length;
            return (
              <button className={filter === item.id ? "is-active" : ""} aria-pressed={filter===item.id} onClick={() => chooseSeries(item.id)} type="button" key={item.id}>
                {item.name.split(",")[0]} <span>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={`photo-grid ${hovered ? "has-hover" : ""}`} aria-live="polite">
        {visiblePhotos.map((photo, index) => {
          const currentSeries = series.find((item) => item.id === photo.series);
          return (
            <article
              className={`photo-card photo-card--${photo.orientation} ${hovered === photo.id ? "is-hovered" : ""}`}
              data-reveal
              style={{ "--card-index": index } as React.CSSProperties}
              key={photo.id}
              onMouseEnter={() => setHovered(photo.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <button className="photo-button" type="button" onClick={(event) => openLightbox(photo, event.currentTarget)} aria-label={`${t("全屏查看", "View fullscreen")} ${photo.title}`}>
                <span className="photo-media">
                  <ResponsiveImage photo={photo} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 36vw" />
                  <span className="photo-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="photo-open">VIEW +</span>
                </span>
                <span className="photo-caption">
                  <span><b>{photo.title}</b><small>{photo.location}</small></span>
                  <small>{currentSeries?.name}</small>
                </span>
              </button>
            </article>
          );
        })}
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activePhoto.title} ${t("全屏查看器", "fullscreen viewer")}`}
          onTouchStart={(event) => (touchStart.current = event.changedTouches[0].clientX)}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(delta) > 48) move(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <div className="lightbox-topbar">
            <span>HALK / {activeSeries?.name ?? activePhoto.title}</span>
            <span>{String(activeIndex + 1).padStart(2, "0")} — {String(visiblePhotos.length).padStart(2, "0")}</span>
            <button ref={closeRef} type="button" onClick={closeLightbox} aria-label={t("关闭全屏看图", "Close fullscreen viewer")}>{t("关闭", "CLOSE")} ×</button>
          </div>
          <button className="lightbox-arrow lightbox-arrow--prev" type="button" onClick={() => move(-1)} aria-label={t("上一张照片", "Previous photograph")}>←</button>
          <div className="lightbox-image-wrap"><ResponsiveImage photo={activePhoto} sizes="100vw" priority /></div>
          <button className="lightbox-arrow lightbox-arrow--next" type="button" onClick={() => move(1)} aria-label={t("下一张照片", "Next photograph")}>→</button>
          <div className={`lightbox-info ${showInfo ? "is-open" : ""}`}>
            <button type="button" onClick={() => setShowInfo((value) => !value)} aria-expanded={showInfo}>{showInfo ? t("隐藏信息", "HIDE INFO") : t("照片信息", "PHOTO INFO")} <span>{showInfo ? "−" : "+"}</span></button>
            <div className="lightbox-info-content">
              <h3>{activePhoto.title}</h3>
              <dl>
                <div><dt>{t("系列", "SERIES")}</dt><dd>{activeSeries?.name}</dd></div>
                <div><dt>{t("地点", "LOCATION")}</dt><dd>{activePhoto.location}</dd></div>
                <div><dt>{t("相机", "CAMERA")}</dt><dd>{activePhoto.camera}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
