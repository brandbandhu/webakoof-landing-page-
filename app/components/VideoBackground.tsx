"use client";

import { useEffect, useRef, useState } from "react";

interface VideoBackgroundProps {
  videoSrc?: string; // Optional: path to video file in public folder
}

export default function VideoBackground({ videoSrc }: VideoBackgroundProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Enhanced particle system with multiple types
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      type: 'code' | 'dot' | 'line';
      text?: string;
      life: number;
      maxLife: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 80;
    const codeSnippets = [
      "React", "Next.js", "TypeScript", "CSS", "HTML", "JS", "API", "Node",
      "const", "function", "async", "await", "export", "import", "return"
    ];

    // Create diverse particles
    for (let i = 0; i < maxParticles; i++) {
      const type = Math.random() > 0.6 ? 'code' : Math.random() > 0.5 ? 'dot' : 'line';
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: type === 'code' ? 12 + Math.random() * 8 : type === 'dot' ? 2 + Math.random() * 3 : 1,
        opacity: 0.1 + Math.random() * 0.4,
        color: type === 'code' 
          ? (Math.random() > 0.5 ? "#60a5fa" : "#ff2e63")
          : type === 'dot'
          ? ["#60a5fa", "#a855f7", "#ec4899", "#06b6d4", "#10b981"][Math.floor(Math.random() * 5)]
          : "#ffffff",
        type,
        text: type === 'code' ? codeSnippets[Math.floor(Math.random() * codeSnippets.length)] : undefined,
        life: Math.random() * 1000,
        maxLife: 1000 + Math.random() * 2000,
      });
    }

    // Network connections
    const connections: Array<{ p1: number; p2: number }> = [];
    const connectionDistance = 150;

    // Create connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < connectionDistance && Math.random() > 0.95) {
          connections.push({ p1: i, p2: j });
        }
      }
    }

    let time = 0;

    // Enhanced animation loop
    const animate = () => {
      time += 0.01;
      
      // Clear with fade effect
      ctx.fillStyle = "rgba(10, 10, 10, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle, index) => {
        // Update position with smooth movement
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Boundary wrapping
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Update life for pulsing effect
        particle.life += 1;
        if (particle.life > particle.maxLife) particle.life = 0;

        // Draw based on type
        ctx.save();
        const pulse = Math.sin(particle.life * 0.01) * 0.3 + 0.7;
        ctx.globalAlpha = particle.opacity * pulse;

        if (particle.type === 'code' && particle.text) {
          ctx.fillStyle = particle.color;
          ctx.font = `bold ${particle.size}px 'Courier New', monospace`;
          ctx.fillText(particle.text, particle.x, particle.y);
        } else if (particle.type === 'dot') {
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          // Glow effect
          ctx.shadowBlur = 10;
          ctx.shadowColor = particle.color;
          ctx.fill();
        } else if (particle.type === 'line') {
          ctx.strokeStyle = particle.color;
          ctx.lineWidth = particle.size;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.x + particle.vx * 20, particle.y + particle.vy * 20);
          ctx.stroke();
        }

        ctx.restore();
      });

      // Draw connections with dynamic opacity
      connections.forEach((conn) => {
        const p1 = particles[conn.p1];
        const p2 = particles[conn.p2];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          ctx.save();
          const opacity = (1 - dist / connectionDistance) * 0.2;
          ctx.globalAlpha = opacity;
          ctx.strokeStyle = "#60a5fa";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.restore();
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Handle video if provided
  useEffect(() => {
    if (videoSrc && videoRef.current) {
      const video = videoRef.current;
      video.addEventListener("loadeddata", () => setVideoLoaded(true));
      video.loop = true;
      video.muted = true;
      video.play().catch(() => {
        setVideoLoaded(false);
      });
    }
  }, [videoSrc]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Optional Video Background */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? "opacity-30" : "opacity-0"
          }`}
          playsInline
          autoPlay
          muted
          loop
        />
      )}

      {/* Dynamic gradient background with multiple layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/25 via-purple-900/20 to-pink-900/25 animate-gradient-shift" />
        <div className="absolute inset-0 bg-gradient-to-tl from-cyan-900/15 via-transparent to-indigo-900/15 animate-gradient-shift-reverse" />
      </div>

      {/* Canvas for advanced particle system */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 opacity-40"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Animated circuit/network grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(96,165,250,0.15)_1px,_transparent_0)] bg-[size:40px_40px] animate-grid-move" />

      {/* Morphing geometric shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-blue-400/20 rounded-lg animate-morph-1" />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 border-2 border-pink-400/20 rounded-full animate-morph-2" />
        <div className="absolute bottom-1/4 left-1/3 w-40 h-40 border-2 border-purple-400/20 rotate-45 animate-morph-3" />
        <div className="absolute bottom-1/3 right-1/3 w-28 h-28 border-2 border-cyan-400/20 rounded-lg rotate-12 animate-morph-4" />
      </div>

      {/* Flowing code brackets with enhanced animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 text-8xl sm:text-9xl text-blue-400/20 font-mono animate-float-1 font-bold blur-[1px]">
          {"{"}
        </div>
        <div className="absolute top-1/3 right-1/4 text-8xl sm:text-9xl text-pink-400/20 font-mono animate-float-2 font-bold blur-[1px]">
          {"}"}
        </div>
        <div className="absolute bottom-1/4 left-1/3 text-8xl sm:text-9xl text-purple-400/20 font-mono animate-float-3 font-bold blur-[1px]">
          {"<"}
        </div>
        <div className="absolute bottom-1/3 right-1/3 text-8xl sm:text-9xl text-cyan-400/20 font-mono animate-float-4 font-bold blur-[1px]">
          {"/>"}
        </div>
      </div>

      {/* Enhanced glowing orbs with movement */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-500/12 rounded-full blur-3xl animate-orb-float-1" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/12 rounded-full blur-3xl animate-orb-float-2" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-500/12 rounded-full blur-3xl animate-orb-float-3" />
      <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-orb-float-4" />
      <div className="absolute top-1/2 right-1/4 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl animate-orb-float-5" />

      {/* Animated wave patterns */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-blue-500/5 via-transparent to-transparent animate-wave" />
      <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-pink-500/5 via-transparent to-transparent animate-wave-reverse" />
    </div>
  );
}
