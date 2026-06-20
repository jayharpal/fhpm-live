import { useCallback, useEffect, useRef, useState } from "react";

interface BeforeAfterSliderProps {
    imageBefore: string;
    imageAfter: string;
    altBefore?: string;
    altAfter?: string;
    className?: string;
}

const BeforeAfterSlider = ({
    imageBefore,
    imageAfter,
    altBefore = "Before",
    altAfter = "After",
    className = "",
}: BeforeAfterSliderProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState(50); // percentage 0–100
    const isDragging = useRef(false);

    const clamp = (val: number, min: number, max: number) =>
        Math.min(max, Math.max(min, val));

    const updatePosition = useCallback((clientX: number) => {
        const container = containerRef.current;
        if (!container) return;
        const { left, width } = container.getBoundingClientRect();
        const pct = clamp(((clientX - left) / width) * 100, 2, 98);
        setPosition(pct);
    }, []);

    // Mouse events
    const onMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        isDragging.current = true;
    };

    useEffect(() => {
        const onMouseMove = (e: MouseEvent) => {
            if (!isDragging.current) return;
            updatePosition(e.clientX);
        };
        const onMouseUp = () => {
            isDragging.current = false;
        };
        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("mouseup", onMouseUp);
        return () => {
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseup", onMouseUp);
        };
    }, [updatePosition]);

    // Touch events
    const onTouchStart = (e: React.TouchEvent) => {
        isDragging.current = true;
        updatePosition(e.touches[0].clientX);
    };

    useEffect(() => {
        const onTouchMove = (e: TouchEvent) => {
            if (!isDragging.current) return;
            e.preventDefault();
            updatePosition(e.touches[0].clientX);
        };
        const onTouchEnd = () => {
            isDragging.current = false;
        };
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("touchend", onTouchEnd);
        return () => {
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
        };
    }, [updatePosition]);

    return (
        <div
            ref={containerRef}
            className={`relative select-none overflow-hidden rounded-lg ${className}`}
            style={{ cursor: "col-resize" }}
            onMouseDown={(e) => {
                // allow drag from anywhere on the container
                isDragging.current = true;
                updatePosition(e.clientX);
            }}
            onTouchStart={onTouchStart}
        >
            {/* After image (full width, underneath) */}
            <img
                src={imageBefore}
                alt={altBefore}
                className="block h-full w-full object-cover"
                draggable={false}
            />

            {/* Before image (clipped to left portion) */}
            <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${position}%` }}
            >
                <img
                    src={imageAfter}
                    alt={altAfter}
                    className="block h-full w-full object-cover"
                    style={{ minWidth: containerRef.current?.offsetWidth ?? "100%" }}
                    draggable={false}
                />
            </div>

            {/* Divider line */}
            <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_6px_rgba(0,0,0,0.4)]"
                style={{ left: `calc(${position}% - 1px)` }}
            />

            {/* Drag handle */}
            <div
                className="pointer-events-none absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
                style={{ left: `${position}%` }}
                onMouseDown={onMouseDown}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#27323c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                >
                    <polyline points="15 18 9 12 15 6" />
                    <polyline points="9 18 3 12 9 6" transform="translate(12 0)" />
                </svg>
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-3 top-3 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                Before
            </span>
            <span className="pointer-events-none absolute right-3 top-3 rounded bg-black/60 px-2 py-0.5 text-xs font-semibold text-white">
                After
            </span>
        </div>
    );
};

export default BeforeAfterSlider;
