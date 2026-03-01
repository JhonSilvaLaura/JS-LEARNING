

// ---- Animación de entrada ----
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

// 1. Calculadora aparece con rebote
tl.to(".calculadora", {
  opacity: 1,
  y: 0,
  scale: 1,
  duration: 0.8,
  ease: "back.out(1.4)"
});

// 2. Botones en cascada
tl.to("button", {
  opacity: 1,
  y: 0,
  duration: 0.4,
  stagger: { each: 0.04, from: "start" },
  ease: "power2.out"
}, "-=0.3");


// ---- Micro interacciones en cada botón ----
document.querySelectorAll("button").forEach(btn => {

  btn.addEventListener("mouseenter", () => {
    gsap.to(btn, { scale: 1.06, duration: 0.18, ease: "power2.out" });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, { scale: 1, duration: 0.22, ease: "power2.out" });
  });

  btn.addEventListener("mousedown", () => {
    gsap.to(btn, { scale: 0.91, duration: 0.1, ease: "power2.in" });
  });

  btn.addEventListener("mouseup", () => {
    gsap.to(btn, {
      scale: 1.04,
      duration: 0.12,
      ease: "back.out(2)",
      onComplete: () => gsap.to(btn, { scale: 1, duration: 0.15, ease: "power2.out" })
    });
  });
});


// ---- Efectos especiales del botón = ----
const btnEqual = document.querySelector("button:last-child");

// Glow al presionar
btnEqual.addEventListener("mousedown", () => {
  gsap.to(btnEqual, { boxShadow: "0 0 40px rgba(124,58,237,0.8)", duration: 0.15 });
});
btnEqual.addEventListener("mouseup", () => {
  gsap.to(btnEqual, {
    boxShadow: "0 4px 20px rgba(124,58,237,0.35)",
    duration: 0.4,
    ease: "power2.out"
  });
});

// Flash del display al calcular
btnEqual.addEventListener("click", () => {
  const input = document.getElementById("resultado");
  gsap.fromTo(input,
    { color: "#a78bfa" },
    { color: "#f1f0ff", duration: 0.5, ease: "power2.out" }
  );
});
