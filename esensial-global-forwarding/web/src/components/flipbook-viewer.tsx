"use client";

import * as React from "react";
import {
  BookOpen,
  Columns2,
  ExternalLink,
  Maximize2,
  Minimize2,
  RectangleHorizontal,
  RotateCcw,
} from "lucide-react";

import { LogoMark } from "@/components/brand/logo";

export interface FlipbookViewerLabels {
  viewerTitle: string;
  editionBadge: string;
  jumpLabel: string;
  coverTab: string;
  spreadModeLabel: string;
  doublePageTab: string;
  singlePageTab: string;
  reloadLabel: string;
  fullscreenEnter: string;
  fullscreenExit: string;
  openNewTab: string;
  embedTitle: string;
  loadingText: string;
  tipText: string;
  spreadPrefix: string;
}

interface FlipbookViewerProps {
  baseUrl: string;
  defaultPage?: number;
  labels: FlipbookViewerLabels;
}

/**
 * Native PDF page dimensions inside Heyzine flipbook 8575ae7bea:
 * - Single page: 841 × 595 (max rendered by Heyzine: 950 × 672 px)
 * - 2-page spread: 1682 × 595 (max rendered by Heyzine: 1900 × 672 px)
 *
 * Heyzine's #canvas applies deterministic viewport padding based on iframe width:
 * - iframe width >= 790px: left/right 52px (20 canvas + 32 arrows), top 20px, bottom 44px (20 + 24 slider)
 * - iframe width <= 750px: left/right 10px, top 10px, bottom 34px (10 + 24 slider)
 *
 * Using `?ctl=0&dp={1|2}&page={N}&pl=br` hides Heyzine's floating toolbar, avoids
 * hash-fragment scroll hijacking, shows a subtle corner-peel cue, and lets our
 * aspect-locked clip container crop 100% of Heyzine's background, slider, and watermark.
 */
const PAGE_WIDTH = 841;
const PAGE_HEIGHT = 595;
const MAX_SINGLE_BOOK_WIDTH = 950;
const MAX_DOUBLE_BOOK_WIDTH = 1900;
const DESKTOP_STAGE_MIN_WIDTH = 686; // 686 + 106 = 792px (>= 790px desktop threshold)

export function FlipbookViewer({
  baseUrl,
  defaultPage = 8,
  labels,
}: FlipbookViewerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const stageMeasureRef = React.useRef<HTMLDivElement>(null);

  const [activePage, setActivePage] = React.useState<number>(defaultPage);
  const [reloadNonce, setReloadNonce] = React.useState<number>(0);
  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(false);
  const [availableWidth, setAvailableWidth] = React.useState<number>(1200);
  const [preferredDisplay, setPreferredDisplay] = React.useState<"double" | "single">("double");

  const isCompactStage = availableWidth < DESKTOP_STAGE_MIN_WIDTH;
  // On compact screens (< 686px) the single-page layout stays large and legible.
  // The cover also always renders alone (Heyzine never pairs page 1 with another page).
  const effectiveDisplay: "double" | "single" =
    isCompactStage || activePage === 1 ? "single" : preferredDisplay;

  const dpParam = effectiveDisplay === "double" ? 1 : 2;
  const aspectRatioValue =
    effectiveDisplay === "double"
      ? (PAGE_WIDTH * 2) / PAGE_HEIGHT
      : PAGE_WIDTH / PAGE_HEIGHT;
  const maxBookWidth =
    effectiveDisplay === "double" ? MAX_DOUBLE_BOOK_WIDTH : MAX_SINGLE_BOOK_WIDTH;

  // Exact Heyzine #canvas padding compensation (+1px inset to prevent subpixel edge bleed)
  const crop = isCompactStage
    ? { padX: 11, padTop: 11, padBottom: 35 }
    : { padX: 53, padTop: 21, padBottom: 45 };

  const directUrl = `${baseUrl}#page/${activePage}`;
  const embedUrl = `${baseUrl}?ctl=0&dp=${dpParam}&page=${activePage}&pl=br`;

  React.useEffect(() => {
    const el = stageMeasureRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const update = () => {
      const style = window.getComputedStyle(el);
      const padLeft = parseFloat(style.paddingLeft) || 0;
      const padRight = parseFloat(style.paddingRight) || 0;
      const innerWidth = Math.round(el.getBoundingClientRect().width - padLeft - padRight);
      if (innerWidth > 0) setAvailableWidth(innerWidth);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  function selectPage(page: number) {
    setActivePage(page);
    setReloadNonce((prev) => prev + 1);
  }

  function handleDisplayModeChange(mode: "double" | "single") {
    setPreferredDisplay(mode);
    // The cover can never share a spread, so 2-page mode from the cover opens
    // the first real spread (pages 2–3). Any other page stays where it is.
    if (mode === "double" && activePage === 1) {
      setActivePage(2);
    }
    setReloadNonce((prev) => prev + 1);
  }

  function handleReload() {
    setReloadNonce((prev) => prev + 1);
  }

  async function toggleFullscreen() {
    const node = containerRef.current;
    if (!node) return;

    try {
      if (document.fullscreenElement === node) {
        await document.exitFullscreen();
      } else if (node.requestFullscreen) {
        await node.requestFullscreen();
      } else {
        window.open(directUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      window.open(directUrl, "_blank", "noopener,noreferrer");
    }
  }

  const chapters = [{ page: 1, label: labels.coverTab, icon: BookOpen }];

  // Footer indicator follows the selected mode: single page or the spread it belongs to.
  // Heyzine always pairs spreads as [even, even + 1], so an odd current page shows (page-1)–page.
  const pad = (page: number) => String(page).padStart(2, "0");
  const spreadStart = activePage - (activePage % 2);
  const pageLabel =
    effectiveDisplay === "double" && activePage > 1
      ? `${pad(spreadStart)}–${pad(spreadStart + 1)}`
      : pad(activePage);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col overflow-hidden border border-[#1e3366]/45 bg-[#020724] shadow-[0_28px_72px_rgba(0,2,29,0.24)] ${
        isFullscreen ? "h-screen w-screen rounded-none" : "rounded-2xl"
      }`}
    >
      {/* Top Control-Tower Viewer Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#01051e] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 items-center rounded-md border border-[#2967ff]/35 bg-[#0746d3]/20 px-2">
            <LogoMark theme="dark" className="h-3.5 w-auto" />
          </span>
          <div className="flex items-center gap-2">
            <strong className="text-xs font-bold tracking-tight text-white sm:text-[13px]">
              {labels.viewerTitle}
            </strong>
            <span className="hidden items-center gap-1.5 rounded border border-brand-cyan/25 bg-brand-cyan/10 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-wider text-brand-cyan sm:inline-flex">
              <i className="status-dot !h-1.5 !w-1.5" />
              {labels.editionBadge}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Page Presets */}
          <div
            className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#040b30] p-1"
            role="group"
            aria-label={labels.jumpLabel}
          >
            {chapters.map((chapter) => {
              const Icon = chapter.icon;
              const selected = activePage === chapter.page;
              return (
                <button
                  key={chapter.page}
                  type="button"
                  onClick={() => selectPage(chapter.page)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    selected
                      ? "bg-brand-blue text-white shadow-[0_4px_14px_rgba(7,70,211,0.45)]"
                      : "text-[#8ea5cc] hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{chapter.label}</span>
                </button>
              );
            })}
          </div>

          {/* 2-Page Spread vs 1-Page Large View Toggle (Desktop) */}
          {!isCompactStage && (
            <div
              className="hidden items-center gap-1 rounded-lg border border-white/10 bg-[#040b30] p-1 md:flex"
              role="group"
              aria-label={labels.spreadModeLabel}
            >
              <button
                type="button"
                onClick={() => handleDisplayModeChange("double")}
                aria-pressed={effectiveDisplay === "double"}
                title={labels.doublePageTab}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  effectiveDisplay === "double"
                    ? "bg-white/12 text-white"
                    : "text-[#8ea5cc] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                <span>{labels.doublePageTab}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDisplayModeChange("single")}
                aria-pressed={effectiveDisplay === "single"}
                title={labels.singlePageTab}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  effectiveDisplay === "single"
                    ? "bg-white/12 text-white"
                    : "text-[#8ea5cc] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <RectangleHorizontal className="h-3.5 w-3.5" />
                <span>{labels.singlePageTab}</span>
              </button>
            </div>
          )}

          {/* Utility Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleReload}
              title={labels.reloadLabel}
              aria-label={labels.reloadLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] text-[#9fb4d8] transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? labels.fullscreenExit : labels.fullscreenEnter}
              aria-label={isFullscreen ? labels.fullscreenExit : labels.fullscreenEnter}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-2.5 text-[11px] font-semibold text-[#dce6f7] transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5 text-brand-cyan" />
                  <span className="hidden sm:inline">{labels.fullscreenExit}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5 text-brand-cyan" />
                  <span className="hidden sm:inline">{labels.fullscreenEnter}</span>
                </>
              )}
            </button>

            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#3b82f6]/35 bg-[#0746d3]/25 px-2.5 text-[11px] font-semibold text-[#8ab6ff] transition-colors hover:bg-[#0746d3]/45 hover:text-white"
            >
              <span className="hidden lg:inline">{labels.openNewTab}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Pure Cropped Flipbook Stage (Zero Heyzine Background / Zero Watermark) */}
      <div
        ref={stageMeasureRef}
        className={`relative bg-[#020724] bg-[radial-gradient(circle_at_50%_50%,rgba(7,70,211,0.18),transparent_70%)] p-2.5 sm:p-4 ${
          isFullscreen
            ? "flex min-h-0 flex-1 items-center justify-center p-4 sm:p-6"
            : ""
        }`}
      >
        <div
          style={
            isFullscreen
              ? {
                  aspectRatio: `${aspectRatioValue}`,
                  width: `min(${maxBookWidth}px, 100%, calc((100vh - 124px) * ${aspectRatioValue}))`,
                }
              : {
                  aspectRatio: `${aspectRatioValue}`,
                  maxWidth: `${maxBookWidth}px`,
                }
          }
          className="relative mx-auto w-full overflow-hidden rounded-lg bg-white shadow-[0_22px_54px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
        >
          {/* Underlying loading state (covered seamlessly once the book pages paint) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-3 bg-white text-brand-steel"
          >
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-brand-blue/20 border-t-brand-blue" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              {labels.loadingText}
            </span>
          </div>

          <iframe
            key={`${activePage}-${effectiveDisplay}-${reloadNonce}`}
            src={embedUrl}
            title={labels.embedTitle}
            style={{
              position: "absolute",
              top: `-${crop.padTop}px`,
              left: `-${crop.padX}px`,
              width: `calc(100% + ${crop.padX * 2}px)`,
              height: `calc(100% + ${crop.padTop + crop.padBottom}px)`,
            }}
            className="z-10 border-0 bg-transparent"
            allow="fullscreen; clipboard-write"
            allowFullScreen
          />
        </div>
      </div>

      {/* Bottom Status Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#01051e] px-4 py-2.5 font-mono text-[9px] tracking-wider text-[#7c93ba] sm:px-5">
        <span>{labels.tipText}</span>
        <span className="uppercase text-[#9db4db]">
          {labels.spreadPrefix} {pageLabel}
        </span>
      </div>
    </div>
  );
}
