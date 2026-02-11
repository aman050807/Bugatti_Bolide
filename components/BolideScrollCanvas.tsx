"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface BolideScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
}

const FRAME_COUNT = 140;

export default function BolideScrollCanvas({ scrollYProgress }: BolideScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const frameIndex = i.toString().padStart(3, "0");
            img.src = `/images/Bugatti_car-sequence/ffout${frameIndex}.gif`; // Using gif as per file list, though usually sequence is jpg/png.
            // Wait, the file list showed .gif extension.
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Handle high DPI
        const dpr = window.devicePixelRatio || 1;

        // Set canvas dimensions to window size if not set or resize needed
        if (canvas.width !== window.innerWidth * dpr || canvas.height !== window.innerHeight * dpr) {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        }

        // Calculate aspect ratio to "contain" the image
        const canvasRatio = window.innerWidth / window.innerHeight;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // Window is wider than image -> fit height
            drawHeight = window.innerHeight;
            drawWidth = drawHeight * imgRatio;
            offsetX = (window.innerWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Window is taller than image -> fit width
            drawWidth = window.innerWidth;
            drawHeight = drawWidth / imgRatio;
            offsetX = 0;
            offsetY = (window.innerHeight - drawHeight) / 2;
        }

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height); // Note: clearing based on physical pixels or logical? 
        // ctx.clearRect uses coordinate space, so if scaled, we use logical.
        // Wait, if we use ctx.scale(dpr, dpr), we should clear using logical coords? 
        // Actually simpler to just set canvas width/height which clears it. 
        // But setting width/height is expensive if done every frame.
        // Better to check resonance.

        // Reset transform for clearRect to ensure full clear if needed, or just clear logical.
        // Simplest: 
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(latest * (FRAME_COUNT - 1))
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) {
            renderFrame(0);
        }
    }, [isLoaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) {
                const currentProgress = scrollYProgress.get();
                const frameIndex = Math.min(FRAME_COUNT - 1, Math.floor(currentProgress * (FRAME_COUNT - 1)));
                renderFrame(frameIndex);
            }
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded]);

    return (
        <div className="fixed inset-0 z-0 h-screen w-full bg-bolide-black">
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-bolide-gold font-orbitron">
                    LOADING...
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="block h-full w-full object-contain"
                style={{ width: "100%", height: "100%" }}
            />
        </div>
    );
}
