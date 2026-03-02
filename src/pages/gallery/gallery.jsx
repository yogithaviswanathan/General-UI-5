import React, { useRef, useState, useCallback, useEffect } from "react";
import "./gallery.css";

import gal1 from "../../assets/gal-1.png";
import gal2 from "../../assets/gal-2.png";
import gal3 from "../../assets/gal-3.png";
import gal5 from "../../assets/gal-5.png";

const images = [
    { src: gal1, alt: "South Indian Vada and Idli Platter" },
    { src: gal2, alt: "Traditional Brass Thali with Biryani" },
    { src: gal3, alt: "Authentic Curry in Brass Bowl" },
    { src: gal5, alt: "South Indian Idli and Dosa Platter" },
];

const Gallery = () => {
    const scrollRef = useRef(null);
    const barRef = useRef(null);
    const isDragging = useRef(false);
    const [scrollPct, setScrollPct] = useState(0);

    /* ── Slide width = one image + gap ── */
    const getSlideWidth = () => {
        const el = scrollRef.current;
        if (!el) return 0;
        const item = el.querySelector(".gallery-item");
        if (!item) return 0;
        const gap = parseFloat(getComputedStyle(el).gap) || 10;
        return item.offsetWidth + gap;
    };

    /* ── Update progress bar on scroll ── */
    const handleScroll = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        setScrollPct(max > 0 ? el.scrollLeft / max : 0);
    }, []);

    /* ── Click on image: slide one step forward ── */
    const handleItemClick = useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const slideW = getSlideWidth();
        const max = el.scrollWidth - el.clientWidth;
        // If already at end, jump back to start
        const next = el.scrollLeft + slideW >= max - 1 ? 0 : el.scrollLeft + slideW;
        el.scrollTo({ left: next, behavior: "smooth" });
    }, []);

    /* ── Drag progress bar: seek track ── */
    const seekToX = useCallback((clientX) => {
        const bar = barRef.current;
        const el = scrollRef.current;
        if (!bar || !el) return;
        const rect = bar.getBoundingClientRect();
        const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        const max = el.scrollWidth - el.clientWidth;
        el.scrollTo({ left: pct * max, behavior: "smooth" });
        setScrollPct(pct);
    }, []);

    /* ── Mouse drag on bar ── */
    const onBarMouseDown = (e) => { isDragging.current = true; seekToX(e.clientX); };

    useEffect(() => {
        const onMove = (e) => { if (isDragging.current) seekToX(e.clientX); };
        const onUp = () => { isDragging.current = false; };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        return () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        };
    }, [seekToX]);

    /* ── Touch drag on bar ── */
    const onBarTouchStart = (e) => { isDragging.current = true; seekToX(e.touches[0].clientX); };

    useEffect(() => {
        const onMove = (e) => {
            if (isDragging.current) { e.preventDefault(); seekToX(e.touches[0].clientX); }
        };
        const onEnd = () => { isDragging.current = false; };
        window.addEventListener("touchmove", onMove, { passive: false });
        window.addEventListener("touchend", onEnd);
        return () => {
            window.removeEventListener("touchmove", onMove);
            window.removeEventListener("touchend", onEnd);
        };
    }, [seekToX]);

    return (
        <section className="gallery-section" id="gallery">
            <h2 className="gallery-heading">Gallery</h2>

            {/* ── Scrollable image track ── */}
            <div
                className="gallery-track"
                ref={scrollRef}
                onScroll={handleScroll}
            >
                {images.map((img, i) => (
                    <div
                        key={i}
                        className="gallery-item"
                        onClick={handleItemClick}
                        title="Click to slide"
                    >
                        <img src={img.src} alt={img.alt} />
                    </div>
                ))}
            </div>

            {/* ── Draggable progress bar ── */}
            <div
                className="gallery-progress-bar"
                ref={barRef}
                onMouseDown={onBarMouseDown}
                onTouchStart={onBarTouchStart}
                role="slider"
                aria-label="Gallery scroll position"
                aria-valuenow={Math.round(scrollPct * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div className="gallery-progress-track" />
                <div className="gallery-progress-fill" style={{ width: `${scrollPct * 100}%` }} />
                <div className="gallery-progress-thumb" style={{ left: `${scrollPct * 100}%` }} />
            </div>
        </section>
    );
};

export default Gallery;
