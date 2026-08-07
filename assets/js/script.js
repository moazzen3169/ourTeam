/* ==========================================================================
   NOVA LABS — Vanilla JS
   Logical modules: Utils, Cursor, Particles, Stars, Reveal, Parallax,
   Tilt, Counters, Portfolio, Slider, FAQ, Form, Nav, Misc.
   All animation loops use requestAnimationFrame and are pause-aware.
   ========================================================================== */
(() => {
  "use strict";

  /* ---------------- Utils ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const FA = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
  /** تبدیل ارقام لاتین به فارسی */
  const toFa = (v) => String(v).replace(/\d/g, (d) => FA[+d]);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /** rAF-throttled event binding */
  function onFrame(target, event, handler) {
    let ticking = false;
    target.addEventListener(
      event,
      (e) => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          handler(e);
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ---------------- Cursor + mouse glow ---------------- */
  const Cursor = (() => {
    const ring = $("#cursor-ring");
    const glow = $("#mouse-glow");
    if (!fine || !ring || !glow) return { init() {} };
    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my, gx = mx, gy = my;

    function loop() {
      rx = lerp(rx, mx, 0.22);
      ry = lerp(ry, my, 0.22);
      gx = lerp(gx, mx, 0.07);
      gy = lerp(gy, my, 0.07);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      requestAnimationFrame(loop);
    }

    return {
      init() {
        window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
        $$("a, button, .tilt, input, select, textarea").forEach((el) => {
          el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
          el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
        });
        requestAnimationFrame(loop);
      },
    };
  })();

  /* ---------------- Hero particle field (canvas, depth illusion) ------------- */
  const Particles = (() => {
    const canvas = $("#particles");
    if (!canvas) return { init() {} };
    const ctx = canvas.getContext("2d", { alpha: true });
    let w = 0, h = 0, dpr = 1, parts = [], running = true, pointer = { x: 0, y: 0 };

    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      const count = clamp(Math.round((w * h) / 14000), 40, 130);
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.85 + 0.15, // depth
        r: Math.random() * 1.7 + 0.5,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
      }));
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const ox = pointer.x * 26 * p.z;
        const oy = pointer.y * 26 * p.z;
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, p.r * p.z + 0.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${i % 3 === 0 ? "34,211,238" : "165,180,252"}, ${0.16 + p.z * 0.5})`;
        ctx.fill();

        // constellation links (short range only → cheap)
        for (let j = i + 1; j < parts.length; j++) {
          const q = parts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 13000) {
            ctx.strokeStyle = `rgba(129,140,248,${0.1 * (1 - d2 / 13000)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x + ox, p.y + oy);
            ctx.lineTo(q.x + ox, q.y + oy);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    return {
      init() {
        if (reduced) return;
        resize();
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", (e) => {
          pointer.x = e.clientX / innerWidth - 0.5;
          pointer.y = e.clientY / innerHeight - 0.5;
        }, { passive: true });
        // Pause offscreen to protect the frame budget.
        new IntersectionObserver(([entry]) => {
          const wasRunning = running;
          running = entry.isIntersecting;
          if (running && !wasRunning) requestAnimationFrame(draw);
        }, { threshold: 0 }).observe(canvas);
        requestAnimationFrame(draw);
      },
    };
  })();

  /* ---------------- Star field (fixed background) ---------------- */
  const Stars = (() => {
    const canvas = $("#stars");
    if (!canvas) return { init() {} };
    const ctx = canvas.getContext("2d");
    let stars = [];

    function render() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = innerWidth, h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: clamp(Math.round(w / 6), 90, 260) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2, a: Math.random() * 0.6 + 0.15,
      }));
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226,232,240,${s.a})`;
        ctx.fill();
      });
    }

    return {
      init() {
        render();
        let t;
        window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(render, 200); });
      },
    };
  })();

  /* ---------------- Reveal on scroll (IntersectionObserver) ---------------- */
  const Reveal = {
    init() {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Number(el.dataset.delay || 0);
            setTimeout(() => el.classList.add("is-visible"), delay);
            io.unobserve(el);
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );
      $$("[data-reveal], .giant-word").forEach((el) => io.observe(el));
    },
  };

  /* ---------------- Parallax + scroll-driven effects ---------------- */
  const Parallax = {
    init() {
      const items = $$("[data-parallax]");
      const progress = $("#progress");
      const nav = $("#nav");
      const toTop = $("#to-top");
      const sections = $$("section[id]");
      const navLinks = $$(".nav-link[data-section]");

      function update() {
        const y = window.scrollY;
        const max = document.body.scrollHeight - innerHeight;
        if (progress) progress.style.transform = `scaleX(${clamp(y / (max || 1), 0, 1)})`;
        nav?.classList.toggle("is-stuck", y > 40);
        toTop?.classList.toggle("is-on", y > 700);

        if (!reduced) {
          items.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax) || 0.15;
            const rect = el.getBoundingClientRect();
            const offset = (rect.top + rect.height / 2 - innerHeight / 2) * speed * -1;
            const rot = el.dataset.parallaxRotate ? ` rotate(${offset * 0.06}deg)` : "";
            el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)${rot}`;
          });
        }

        // scroll-spy
        let current = "";
        sections.forEach((s) => {
          if (y >= s.offsetTop - 160) current = s.id;
        });
        navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.section === current));
      }

      onFrame(window, "scroll", update);
      window.addEventListener("resize", update);
      update();
    },
  };

  /* ---------------- 3D tilt + pointer sheen ---------------- */
  const Tilt = {
    init() {
      if (!fine || reduced) return;
      $$(".tilt").forEach((card) => {
        const strength = Number(card.dataset.tilt || 9);
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
          card.style.transform =
            `perspective(1000px) rotateY(${(px - 0.5) * strength * 2}deg) rotateX(${(0.5 - py) * strength * 2}deg) translateY(-6px)`;
        });
        card.addEventListener("mouseleave", () => { card.style.transform = ""; });
      });
    },
  };

  /* ---------------- Animated counters ---------------- */
  const Counters = {
    init() {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const dur = 1800;
          const start = performance.now();
          const step = (now) => {
            const t = clamp((now - start) / dur, 0, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = toFa(Math.round(target * eased).toLocaleString("en-US"));
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.unobserve(el);
        });
      }, { threshold: 0.5 });
      $$("[data-count]").forEach((el) => io.observe(el));
    },
  };

  /* ---------------- Portfolio filtering ---------------- */
  const Portfolio = {
    init() {
      const buttons = $$(".filter-btn");
      const cards = $$(".project-card");
      const empty = $("#portfolio-empty");
      if (!buttons.length) return;

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          buttons.forEach((b) => {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          const filter = btn.dataset.filter;
          let shown = 0;
          cards.forEach((card) => {
            const cats = (card.dataset.category || "").split(",").map((s) => s.trim());
            const match = filter === "all" || cats.includes(filter);
            card.classList.toggle("is-hidden", !match);
            if (match) {
              shown++;
              card.animate(
                [{ opacity: 0, transform: "translateY(18px) scale(.97)" }, { opacity: 1, transform: "none" }],
                { duration: 480, easing: "cubic-bezier(.16,1,.3,1)" }
              );
            }
          });
          if (empty) empty.hidden = shown !== 0;
        });
      });
    },
  };

  /* ---------------- Testimonials slider ---------------- */
  const Slider = {
    init() {
      const track = $("#t-track");
      if (!track) return;
      const slides = $$(".slider-slide", track);
      const dots = $$("#t-dots .dot-btn");
      const perView = () => (innerWidth >= 900 ? 2 : 1);
      let index = 0;
      let timer;

      function maxIndex() { return Math.max(0, slides.length - perView()); }
      function go(i) {
        index = clamp(i, 0, maxIndex());
        track.style.transform = `translateX(${(index * 100) / perView()}%)`;
        dots.forEach((d, di) => d.classList.toggle("is-active", di === index));
      }
      function auto() {
        clearInterval(timer);
        timer = setInterval(() => go(index >= maxIndex() ? 0 : index + 1), 5200);
      }

      $("#t-prev")?.addEventListener("click", () => { go(index - 1); auto(); });
      $("#t-next")?.addEventListener("click", () => { go(index >= maxIndex() ? 0 : index + 1); auto(); });
      dots.forEach((d, di) => d.addEventListener("click", () => { go(di); auto(); }));
      track.parentElement.addEventListener("mouseenter", () => clearInterval(timer));
      track.parentElement.addEventListener("mouseleave", auto);
      window.addEventListener("resize", () => go(index));
      go(0);
      auto();
    },
  };

  /* ---------------- FAQ accordion ---------------- */
  const Faq = {
    init() {
      const items = $$(".faq-item");
      items.forEach((item) => {
        const summary = $("summary", item);
        summary.addEventListener("click", (e) => {
          e.preventDefault();
          const isOpen = item.classList.contains("is-open");
          items.forEach((other) => {
            other.classList.remove("is-open");
            $("summary", other).setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            item.classList.add("is-open");
            summary.setAttribute("aria-expanded", "true");
          }
        });
      });
    },
  };

  /* ---------------- Project request form ---------------- */
  const Form = {
    init() {
      const form = $("#project-form");
      if (!form) return;
      const pop = $("#success-pop");

      // keep floating labels correct for selects
      $$("select", form).forEach((sel) => {
        const sync = () => sel.setAttribute("data-filled", String(!!sel.value));
        sel.addEventListener("change", sync);
        sync();
      });

      // technology chips
      const chips = $$("#tech-chips .chip");
      chips.forEach((chip) =>
        chip.addEventListener("click", () => {
          chip.classList.toggle("is-on");
          chip.setAttribute("aria-pressed", String(chip.classList.contains("is-on")));
        })
      );

      // file upload UI (visual only — no upload endpoint)
      const drop = $("#dropzone");
      const fileInput = $("#file");
      const fileName = $("#file-name");
      if (drop && fileInput) {
        drop.addEventListener("click", () => fileInput.click());
        drop.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); }
        });
        ["dragenter", "dragover"].forEach((ev) =>
          drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("is-drag"); })
        );
        ["dragleave", "drop"].forEach((ev) =>
          drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("is-drag"); })
        );
        drop.addEventListener("drop", (e) => {
          if (e.dataTransfer?.files?.length) {
            fileInput.files = e.dataTransfer.files;
            fileName.textContent = fileInput.files[0].name;
          }
        });
        fileInput.addEventListener("change", () => {
          fileName.textContent = fileInput.files[0] ? fileInput.files[0].name : "فایلی انتخاب نشده است";
        });
      }

      const rules = {
        name: (v) => (v.trim().length >= 2 ? "" : "لطفاً نام و نام خانوادگی را وارد کنید."),
        email: (v) => (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? "" : "ایمیل معتبر وارد کنید."),
        phone: (v) => (v === "" || /^[+\d][\d\s()-]{6,}$/.test(v) ? "" : "شماره تماس معتبر وارد کنید."),
        projectType: (v) => (v ? "" : "نوع پروژه را انتخاب کنید."),
        budget: (v) => (v ? "" : "محدوده بودجه را انتخاب کنید."),
        description: (v) => (v.trim().length >= 20 ? "" : "کمی بیشتر توضیح دهید (حداقل ۲۰ کاراکتر)."),
      };

      function validateField(input) {
        const rule = rules[input.name];
        if (!rule) return true;
        const message = rule(input.value);
        const field = input.closest(".field");
        field.classList.toggle("has-error", !!message);
        const errEl = $(".error", field);
        if (errEl) errEl.textContent = message;
        input.setAttribute("aria-invalid", String(!!message));
        return !message;
      }

      $$("input, select, textarea", form).forEach((input) => {
        input.addEventListener("blur", () => validateField(input));
        input.addEventListener("input", () => {
          if (input.closest(".field").classList.contains("has-error")) validateField(input);
        });
      });

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let ok = true;
        let firstBad = null;
        $$("input, select, textarea", form).forEach((input) => {
          const valid = validateField(input);
          if (!valid && !firstBad) firstBad = input;
          ok = ok && valid;
        });
        if (!ok) { firstBad?.focus(); return; }

        pop.classList.add("is-open");
        document.body.classList.add("no-scroll");
        form.reset();
        chips.forEach((c) => c.classList.remove("is-on"));
        if (fileName) fileName.textContent = "فایلی انتخاب نشده است";
        $$("select", form).forEach((el) => el.setAttribute("data-filled", "false"));
      });

      $("#success-close")?.addEventListener("click", () => {
        pop.classList.remove("is-open");
        document.body.classList.remove("no-scroll");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && pop.classList.contains("is-open")) $("#success-close").click();
      });
    },
  };

  /* ---------------- Navigation & misc ---------------- */
  const Nav = {
    init() {
      const toggle = $("#nav-toggle");
      const menu = $("#mobile-menu");
      toggle?.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      $$("#mobile-menu a").forEach((a) =>
        a.addEventListener("click", () => {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        })
      );
      $("#to-top")?.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
      );
    },
  };

  /* ---------------- Boot ---------------- */
  function boot() {
    Cursor.init();
    Particles.init();
    Stars.init();
    Reveal.init();
    Parallax.init();
    Tilt.init();
    Counters.init();
    Portfolio.init();
    Slider.init();
    Faq.init();
    Form.init();
    Nav.init();
    document.getElementById("year").textContent = toFa(new Intl.DateTimeFormat("en-u-ca-persian", { year: "numeric" }).format(new Date()).replace(/\D/g, ""));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
