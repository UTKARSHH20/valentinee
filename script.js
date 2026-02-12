/**
 * Cinematic Valentine Experience - Phase 2 (Enhanced)
 */

// --- Particle System ---
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById("starfield");
        this.ctx = this.canvas.getContext("2d");
        this.particles = [];
        this.resize();
        window.addEventListener("resize", () => this.resize());
        this.animate();
    }
    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    createHeart(x, y) {
        return {
            x: x || Math.random() * this.width,
            y: y || this.height + Math.random() * 100,
            size: Math.random() * 20 + 5,
            speed: Math.random() * 1 + 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            wobble: Math.random() * Math.PI * 2
        };
    }
    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        if (this.particles.length < 60 && Math.random() < 0.05) { // Increased density for Phase 2
            this.particles.push(this.createHeart());
        }
        for (let i = 0; i < this.particles.length; i++) {
            let p = this.particles[i];
            p.y -= p.speed;
            p.x += Math.sin(p.wobble) * 0.5;
            p.wobble += 0.05;
            this.ctx.fillStyle = `rgba(255, 0, 50, ${p.opacity})`;
            this.ctx.font = `${p.size}px serif`;
            this.ctx.fillText("❤️", p.x, p.y);
            if (p.y < -50) {
                this.particles.splice(i, 1);
                i--;
            }
        }
        requestAnimationFrame(() => this.animate());
    }
}

// --- Typewriter ---
class Typewriter {
    constructor(element, text, speed = 40, onComplete) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.onComplete = onComplete;
        this.index = 0;
        this.cursor = document.createElement("span");
        this.cursor.className = "cursor";
    }
    start() {
        this.element.innerHTML = "";
        this.element.appendChild(this.cursor);
        this.type();
    }
    type() {
        if (this.index < this.text.length) {
            this.cursor.before(this.text.charAt(this.index));
            this.index++;
            setTimeout(() => this.type(), this.speed);
        } else {
            this.cursor.remove();
            if (this.onComplete) this.onComplete();
        }
    }
}

// --- Cinematic Controller ---
class CinematicController {
    constructor() {
        this.screens = {
            landing: document.getElementById("landing-screen"),
            story: document.getElementById("story-screen"),
            proposal: document.getElementById("proposal-screen"),
            finale: document.getElementById("finale-screen") // The Gallery/Finale Screen
        };
        this.storyText = document.getElementById("story-text");
        this.yesBtn = document.getElementById("yes-btn");
        this.noBtn = document.getElementById("no-btn");
        this.finaleBtn = document.getElementById("finale-btn");

        // Phase 2: Full Story Slides
        this.slides = [
            "Hey... I've been meaning to ask you something important. ❤️",
            "When I look at you, I see my favorite person.",
            "The little things you do make my life magical.",
            "I can't imagine my world without your smile.",
            "I want to make memories with you forever.",
            "Which brings me to this..."
        ];
        this.slideIndex = 0;
        this.init();
    }

    init() {
        new ParticleSystem();
        document.getElementById("start-btn").addEventListener("click", () => {
            this.transition(this.screens.landing, this.screens.story);
            this.playStory();
        });

        this.screens.story.addEventListener("click", () => this.nextSlide());

        // Proposal
        this.yesBtn.addEventListener("click", () => {
            this.transition(this.screens.proposal, this.screens.finale);
            setTimeout(() => this.revealMemories(), 500);
        });

        // Evasive No Button
        this.noBtn.addEventListener("mouseover", () => this.moveNoButton());
        this.noBtn.addEventListener("touchstart", (e) => { e.preventDefault(); this.moveNoButton(); });
        this.noBtn.addEventListener("focus", () => {
            this.noBtn.classList.add("shake");
            setTimeout(() => this.noBtn.classList.remove("shake"), 500);
        });

        // Finale Button
        this.finaleBtn.addEventListener("click", () => this.showGrandFinale());
    }

    transition(from, to) {
        from.classList.remove("active");
        from.classList.add("hidden");
        to.classList.remove("hidden");
        setTimeout(() => to.classList.add("active"), 50);
    }

    playStory() {
        if (this.slideIndex < this.slides.length) {
            new Typewriter(this.storyText, this.slides[this.slideIndex], 40).start();
        } else {
            this.transition(this.screens.story, this.screens.proposal);
        }
    }

    nextSlide() {
        this.slideIndex++;
        this.playStory();
    }

    moveNoButton() {
        const container = this.screens.proposal;
        const rect = container.getBoundingClientRect();
        const btnRect = this.noBtn.getBoundingClientRect();
        const maxX = Math.min(80, (rect.width - btnRect.width) / 2);
        const maxY = Math.min(80, (rect.height - btnRect.height) / 3);
        const x = (Math.random() * 2 - 1) * maxX;
        const y = (Math.random() * 2 - 1) * maxY;
        this.noBtn.style.transform = `translate(${x}px, ${y}px)`;
    }

    // --- Phase 3: Luxury Memory Reveal (Orchestrated Entrance) ---
    revealMemories() {
        // Step 1: Fade in background gradient
        const bg = document.getElementById("luxury-bg");
        if (bg) bg.classList.add("luxury-visible");

        // Step 2: Start ambient particles
        this._luxuryParticles = new LuxuryParticleSystem();

        // Step 3: Start desktop-only tilt
        this._luxuryTilt = new LuxuryTilt("luxury-tilt-container");

        // Step 4: Title reveal (after 400ms)
        const title = document.getElementById("luxury-title");
        setTimeout(() => {
            if (title) title.classList.add("luxury-reveal");
        }, 400);

        // Step 5: Stagger cards (0.15s intervals, starting at 800ms)
        const cards = document.querySelectorAll(".luxury-card");
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add("luxury-reveal");
            }, 800 + index * 150);
        });

        // Step 6: Show finale button after all cards
        setTimeout(() => {
            this.finaleBtn.classList.add("luxury-reveal");
        }, 800 + cards.length * 150 + 600);
    }

    // --- Phase 3: Grand Finale (Cinematic Climax — Emotionally Paced) ---
    showGrandFinale() {
        // Hide tilt container content
        const tiltContainer = document.getElementById("luxury-tilt-container");
        if (tiltContainer) {
            tiltContainer.style.opacity = "0";
            tiltContainer.style.pointerEvents = "none";
            tiltContainer.style.transition = "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
        }

        // Cleanup tilt
        if (this._luxuryTilt) this._luxuryTilt.destroy();

        const finalMsg = document.getElementById("final-message");
        const divider = document.getElementById("luxury-divider");
        const sub1 = document.getElementById("luxury-sub-1");
        const sub2 = document.getElementById("luxury-sub-2");
        const finaleTitle = document.getElementById("luxury-finale-title");
        const hiddenWrap = document.getElementById("luxury-hidden-msg-wrap");

        // === Orchestrated Emotional Sequence ===

        // 1. Fade in the overlay (title auto-reveals via CSS)
        setTimeout(() => {
            if (finalMsg) finalMsg.classList.add("luxury-visible");
        }, 600);

        // 2. Expand gold divider from center
        setTimeout(() => {
            if (divider) divider.classList.add("luxury-divider-active");
        }, 2200);

        // 3. First subtitle — "To my forever person."
        setTimeout(() => {
            if (sub1) sub1.classList.add("luxury-sub-active");
        }, 3400);

        // 4. Deliberate pause... then second subtitle
        setTimeout(() => {
            if (sub2) sub2.classList.add("luxury-sub-active");
        }, 5000);

        // 5. Hidden message click interaction (attach after text is visible)
        setTimeout(() => {
            if (finaleTitle && hiddenWrap) {
                finaleTitle.addEventListener("click", () => {
                    hiddenWrap.classList.toggle("luxury-expanded");
                });
            }
        }, 5500);
    }
}

// ============================================================
// LUXURY PARTICLE SYSTEM — Ambient Gold/Pink Canvas Particles
// ============================================================
class LuxuryParticleSystem {
    constructor() {
        this.canvas = document.getElementById("luxuryParticles");
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        this.particles = [];
        this.maxParticles = 25;
        this.running = true;

        // Warm gold/pink palette
        this.colors = [
            "rgba(201, 168, 76,",   // gold
            "rgba(255, 215, 0,",    // bright gold
            "rgba(255, 180, 200,",  // pink
            "rgba(245, 222, 179,",  // wheat
            "rgba(255, 200, 150,",  // warm peach
        ];

        this._resize = this._resize.bind(this);
        this._animate = this._animate.bind(this);

        this._resize();
        window.addEventListener("resize", this._resize);
        this._seed();
        this._animate();
    }

    _resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.width = rect.width;
        this.height = rect.height;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    _seed() {
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push(this._createParticle(true));
        }
    }

    _createParticle(randomY) {
        return {
            x: Math.random() * this.width,
            y: randomY ? Math.random() * this.height : this.height + 10,
            size: Math.random() * 2.5 + 1,
            speedY: -(Math.random() * 0.3 + 0.1),
            speedX: (Math.random() - 0.5) * 0.15,
            opacity: Math.random() * 0.2 + 0.08,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            wobblePhase: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.008 + 0.003,
        };
    }

    _animate() {
        if (!this.running) return;
        this.ctx.clearRect(0, 0, this.width, this.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.y += p.speedY;
            p.wobblePhase += p.wobbleSpeed;
            p.x += p.speedX + Math.sin(p.wobblePhase) * 0.2;

            // Draw soft circle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color + p.opacity + ")";
            this.ctx.fill();

            // Recycle particle when it drifts off top
            if (p.y < -10) {
                this.particles[i] = this._createParticle(false);
            }
        }

        requestAnimationFrame(this._animate);
    }

    destroy() {
        this.running = false;
        window.removeEventListener("resize", this._resize);
    }
}

// ============================================================
// LUXURY TILT — Desktop-Only Mouse Parallax (max ±7°)
// ============================================================
class LuxuryTilt {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        // Only enable on devices with fine pointer (no touch)
        this.enabled = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!this.enabled) return;

        this._onMouseMove = this._onMouseMove.bind(this);
        this._onMouseLeave = this._onMouseLeave.bind(this);

        this.container.addEventListener("mousemove", this._onMouseMove);
        this.container.addEventListener("mouseleave", this._onMouseLeave);
    }

    _onMouseMove(e) {
        const rect = this.container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Normalize to -1..1
        const normX = (e.clientX - centerX) / (rect.width / 2);
        const normY = (e.clientY - centerY) / (rect.height / 2);

        // Clamp to max ±7 degrees
        const maxDeg = 7;
        const rotateY = normX * maxDeg;
        const rotateX = -normY * maxDeg;

        this.container.style.transform =
            `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }

    _onMouseLeave() {
        this.container.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    }

    destroy() {
        if (!this.container || !this.enabled) return;
        this.container.removeEventListener("mousemove", this._onMouseMove);
        this.container.removeEventListener("mouseleave", this._onMouseLeave);
        this.container.style.transform = "";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new CinematicController();
});
