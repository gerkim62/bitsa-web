"use client";

import { useEffect, useRef } from 'react';

class Particle {
    x: number;
    y: number;
    directionX: number;
    directionY: number;
    size: number;
    color: string;

    constructor(x: number, y: number, directionX: number, directionY: number, size: number, color: string) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = 'rgba(147, 197, 253, 0.5)';
        ctx.fill();
    }

    update(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
        if (this.x > canvas.clientWidth || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.clientHeight || this.y < 0) {
            this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw(ctx);
    }
}

export function HeroParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const tempCtx = canvas.getContext('2d');
        if (!tempCtx) return;

        const ctx: CanvasRenderingContext2D = tempCtx;
        const safeCanvas: HTMLCanvasElement = canvas;
        const particlesArray: Particle[] = [];
        let animationFrameId: number;

        const setCanvasDimensions = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = safeCanvas.getBoundingClientRect();
            safeCanvas.width = rect.width * dpr;
            safeCanvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        };

        function init() {
            setCanvasDimensions();
            particlesArray.length = 0;
            const numberOfParticles = (safeCanvas.clientWidth * safeCanvas.clientHeight) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                const size = (Math.random() * 2) + 1;
                const x = (Math.random() * ((safeCanvas.clientWidth - size * 2) - (size * 2)) + size * 2);
                const y = (Math.random() * ((safeCanvas.clientHeight - size * 2) - (size * 2)) + size * 2);
                const directionX = (Math.random() * 0.2) - 0.1;
                const directionY = (Math.random() * 0.2) - 0.1;
                const color = '#93C5FD';
                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function animate() {
            ctx.clearRect(0, 0, safeCanvas.clientWidth, safeCanvas.clientHeight);
            for (let i = 0; i < particlesArray.length; i++) {
                const particle = particlesArray[i];
                if (particle) {
                    particle.update(ctx, safeCanvas);
                }
            }
            connect();
            animationFrameId = requestAnimationFrame(animate);
        }

        function connect() {
            for (let a = 0; a < particlesArray.length; a++) {
                const particleA = particlesArray[a];
                if (!particleA) continue;
                for (let b = a; b < particlesArray.length; b++) {
                    const particleB = particlesArray[b];
                    if (!particleB) continue;
                    const distance = ((particleA.x - particleB.x) * (particleA.x - particleB.x))
                        + ((particleA.y - particleB.y) * (particleA.y - particleB.y));
                    if (distance < (safeCanvas.clientWidth / 7) * (safeCanvas.clientHeight / 7)) {
                        const opacityValue = 1 - (distance / 20000);
                        ctx.strokeStyle = `rgba(147, 197, 253, ${opacityValue})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particleA.x, particleA.y);
                        ctx.lineTo(particleB.x, particleB.y);
                        ctx.stroke();
                    }
                }
            }
        }

        const handleResize = () => {
            cancelAnimationFrame(animationFrameId);
            init();
            animate();
        };

        window.addEventListener('resize', handleResize);

        init();
        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <canvas ref={canvasRef} className="w-full h-full" style={{ width: '100%', height: '100%' }}></canvas>
        </div>
    );
}
