let lastScrollY = window.scrollY;
const header = document.querySelector("header");
function handleIntersection(e) {
  e.forEach((e) => {
    e.isIntersecting && e.target.classList.add("block-visible");
  });
}
window.addEventListener("scroll", () => {
  let e = window.scrollY;
  e > lastScrollY && e > 100
    ? header.classList.add("hide")
    : header.classList.remove("hide"),
    (lastScrollY = e);
}),
  document.querySelectorAll(".accordion-header").forEach((e) => {
    e.addEventListener("click", () => {
      let t = e.parentElement,
        l = t.querySelector(".accordion-content"),
        r = l.classList.contains("open");
      document.querySelectorAll(".accordion-content").forEach((e) => {
        (e.style.maxHeight = null),
          e.classList.remove("open"),
          e.previousElementSibling.classList.remove("active");
      }),
        r ||
          ((l.style.maxHeight = l.scrollHeight + "px"),
          l.classList.add("open"),
          e.classList.add("active"));
    });
  }),
  window.addEventListener("resize", () => {
    document.querySelectorAll(".accordion-content.open").forEach((e) => {
      e.style.maxHeight = e.scrollHeight + "px";
    });
  }),
  (function () {
    let e = document.querySelector(".carousel-track"),
      t = document.querySelector(".carousel-track-wrapper"),
      l = Array.from(document.querySelectorAll(".carousel-card")),
      r = document.querySelector(".carousel-button.prev"),
      a = document.querySelector(".carousel-button.next");
    if (!e || !t || 0 === l.length || !r || !a) return;
    let s = 0,
      n = 0,
      i = 1,
      o = 0;
    function c() {
      let e = l[0].getBoundingClientRect(),
        r = 0;
      if (l[1]) {
        let a = l[1].getBoundingClientRect();
        (isNaN((r = Math.round(a.left - e.right))) || r < 0) && (r = 0);
      } else r = 0;
      (n = Math.round(e.width + r)),
        (i = Math.max(1, Math.floor(t.clientWidth / Math.max(1, e.width)))),
        (s = Math.min(s, (o = Math.max(0, l.length - i))));
    }
    function d(t = !0) {
      t ? (e.style.transition = "") : (e.style.transition = "none"),
        (e.style.transform = `translateX(-${s * n}px)`),
        t ||
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              e.style.transition = "";
            });
          });
    }
    a.addEventListener("click", (e) => {
      e.preventDefault(), s < o ? s++ : (s = 0), d();
    }),
      r.addEventListener("click", (e) => {
        e.preventDefault(), s > 0 ? s-- : (s = o), d();
      }),
      window.addEventListener("load", () => {
        c(), d(!1);
      });
    let u;
    window.addEventListener("resize", () => {
      clearTimeout(u),
        (u = setTimeout(() => {
          let e = n;
          c(), n !== e ? d(!1) : d();
        }, 80));
    }),
      setTimeout(() => {
        c(), d(!1);
      }, 200);
  })();
let observerOptions = { threshold: [0.5] },
  visibilityWatcher = new IntersectionObserver(
    handleIntersection,
    observerOptions
  ),
  animatedBlocks = document.querySelectorAll(".block-to-animate");
for (let block of animatedBlocks) visibilityWatcher.observe(block);
window.addEventListener("load", () => {
  let e = document.querySelector(".intro-screen"),
    t = document.querySelector(".intro-title");
  setTimeout(() => {
    t.classList.add("show");
  }, 150),
    setTimeout(() => {
      e.classList.add("hide");
    }, 1800);
});
const fadeOverlay = document.createElement("div");
fadeOverlay.classList.add("fade-overlay"),
  document.body.appendChild(fadeOverlay),
  document.querySelectorAll(".btn-tariffs").forEach((e) => {
    e.addEventListener("click", (e) => {
      e.preventDefault(),
        fadeOverlay.classList.add("active"),
        setTimeout(() => {
          window.location.href = "https://mhfsi.tb.ru/page2";
        }, 600);
    });
  });
const burger = document.getElementById("burger"),
  mobileMenu = document.getElementById("mobileMenu");
burger &&
  mobileMenu &&
  (burger.addEventListener("click", () => {
    burger.classList.toggle("active"), mobileMenu.classList.toggle("active");
  }),
  mobileMenu.addEventListener("click", (e) => {
    (e.target === mobileMenu || "A" === e.target.tagName) &&
      (burger.classList.remove("active"),
      mobileMenu.classList.remove("active"));
  }));
const btnWhatsApp = document.querySelector(".btn-first");
btnWhatsApp &&
  btnWhatsApp.addEventListener("click", (e) => {
    e.preventDefault();
    let t = encodeURIComponent(
        "Добрый день! Меня заинтересовала программа \xabКонтакт\xbb. Подскажите, пожалуйста, как записаться на бесплатную консультацию?"
      ),
      l = `https://wa.me/79220167788?text=${t}`;
    window.open(l, "_blank");
  }),
  window.addEventListener("pageshow", (e) => {
    let t = document.querySelector(".fade-overlay");
    t && t.classList.contains("active") && t.classList.remove("active");
  });
