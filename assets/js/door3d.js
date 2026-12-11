/* Eshik tuzilishi animatsiyasi: to'liq eshik → qiya burilib, bo'yiga teng o'rtasidan kesiladi → kesilgan yarmi
   oldinga keladi (kesimida X-to'r) → shu yarmi ikkiga bo'linadi (ichida X-to'r) → yana to'liq eshik.
   Barcha harakat .d3-rig dagi CSS o'zgaruvchilari orqali (door3d.css), GSAP ularni silliq o'zgartiradi. */
(() => {
  const sec = document.querySelector("#eshik-tuzilish");
  if (!sec) return;
  const rig = sec.querySelector(".d3-rig"), steps = [...sec.querySelectorAll(".d3-steps li")], cap = sec.querySelector(".d3-cap");
  const step = i => {
    steps.forEach((li, j) => li.classList.toggle("on", j === i));
    cap.textContent = steps[i] ? steps[i].textContent : "";
  };
  step(0);
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.2, defaults: { ease: "power2.inOut" } });
  tl.call(() => step(0))
    .to({}, { duration: .8 })
    // 1. eshik qiya burchakka buriladi va bo'yiga, teng o'rtasidan kesiladi
    .call(() => step(1))
    .to(rig, { "--ry": -28, "--rx": 8, duration: 1.3 })
    .to(rig, { "--cutO": 1, duration: .2 })
    .to(rig, { "--cut": 1, duration: 1.2, ease: "power1.inOut" })
    // 2. kesilgan yarmi to'g'ri oldimizga keladi — kesimida qoplama va X-to'r ko'rinadi
    .call(() => step(2))
    .to(rig, { "--open": 1, "--cutO": 0, duration: 1.6 })
    .to({}, { duration: 1.2 })
    // 3. shu yarmi ikkiga bo'linadi — old va orqa qoplama ajraladi, ichida X-to'r
    .call(() => step(3))
    .to(rig, { "--split": 1, duration: 1.4 })
    .to({}, { duration: 1.8 })
    // 4. hammasi joyiga qaytib, yana to'liq eshik bo'ladi
    .call(() => step(4))
    .to(rig, { "--split": 0, duration: 1 })
    .to(rig, { "--open": 0, "--cut": 0, duration: 1.3 })
    .to(rig, { "--ry": 0, "--rx": 0, duration: 1.2 })
    .to({}, { duration: 1 });
  window.__d3tl = tl;
  // ko'ringanda o'ynaydi, ko'rinmaganda to'xtaydi
  if (window.ScrollTrigger) {
    ScrollTrigger.create({ trigger: sec, start: "top 70%", end: "bottom 20%", onEnter: () => tl.play(), onEnterBack: () => tl.play(), onLeave: () => tl.pause(), onLeaveBack: () => tl.pause() });
  } else tl.play();
  sec.querySelector(".d3-replay").addEventListener("click", () => { tl.restart(); });
  // sichqonchaga qarab sahna biroz buriladi
  const stage = sec.querySelector(".d3-stage");
  stage.addEventListener("mousemove", e => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gsap.to(stage, { "--tx": x * 10, "--ty": -y * 6, duration: .6 });
  });
  stage.addEventListener("mouseleave", () => gsap.to(stage, { "--tx": 0, "--ty": 0, duration: .8 }));
})();
