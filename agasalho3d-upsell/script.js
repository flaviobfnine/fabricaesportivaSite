(() => {
  // TEMPO DE DELAY (em segundos) baseado no tempo real assistido no vídeo do Vimeo.
  // Minuto 4 do vídeo = 240 segundos.
  const DELAY_SEGUNDOS = 240;

  const delayedCtas = document.querySelectorAll(".delayed-cta");
  const delayedOffer = document.getElementById("delayedOffer");
  const delayedSections = document.querySelectorAll(".delayed-section");
  const delayWaitingBanner = document.getElementById("delayWaitingBanner");
  let offerUnlocked = false;

  function unlockOfferAndContent() {
    if (offerUnlocked) return;
    offerUnlocked = true;
    delayedSections.forEach((sec) => sec.classList.add("is-unlocked"));
    delayedCtas.forEach((btn) => btn.classList.add("is-unlocked"));
    if (delayedOffer) delayedOffer.classList.add("is-unlocked");
    if (delayWaitingBanner) delayWaitingBanner.classList.add("is-hidden");
  }

  // Controle de Autoplay + Ativar Som + Contagem pelo Play Real do Vimeo
  const vslIframe = document.getElementById("vslPlayer");
  const unmuteBtn = document.getElementById("unmuteBtn");
  if (vslIframe && typeof Vimeo !== "undefined") {
    const player = new Vimeo.Player(vslIframe);

    if (unmuteBtn) {
      unmuteBtn.addEventListener("click", () => {
        player.setMuted(false).then(() => {
          player.setVolume(1);
          player.setCurrentTime(0);
          player.play();
        }).catch(() => {});
        unmuteBtn.classList.add("is-hidden");
      });
    }

    // Só libera a página e os CTAs quando o vídeo atingir 4 minutos (240s) de reprodução
    if (delayedSections.length || delayedCtas.length || delayedOffer) {
      player.on("timeupdate", (data) => {
        if (data && data.seconds >= DELAY_SEGUNDOS) {
          unlockOfferAndContent();
        }
      });
    }
  } else {
    if (unmuteBtn) {
      unmuteBtn.addEventListener("click", () => unmuteBtn.classList.add("is-hidden"));
    }
    if (delayedSections.length || delayedCtas.length || delayedOffer) {
      setTimeout(unlockOfferAndContent, DELAY_SEGUNDOS * 1000);
    }
  }

  // Ajuste automático de link entre Vercel (cleanUrls) e arquivo local (file://)
  document.querySelectorAll("a[data-route]").forEach((link) => {
    const route = link.getAttribute("data-route");
    if (window.location.protocol === "file:") {
      link.setAttribute("href", `../${route}/index.html`);
    } else {
      link.setAttribute("href", `/${route}`);
    }
  });

  // 1. Barra de progresso no header, botão Voltar ao Topo e Scroll Sticky dos agasalhos
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const closingShell = document.getElementById("closingStickyShell");
  const closingViewport = document.getElementById("closingViewport");
  const closingTrack = document.getElementById("closingScrollTrack");

  function updateStickyTrack() {
    if (!closingShell || !closingViewport || !closingTrack) return;
    const headerOffset = 68;
    const scrollable = closingShell.offsetHeight - (window.innerHeight - headerOffset);
    if (scrollable <= 0) return;

    const scrolled = headerOffset - closingShell.getBoundingClientRect().top;
    const ratio = Math.min(1, Math.max(0, scrolled / scrollable));

    const viewW = closingViewport.clientWidth;
    const trackW = closingTrack.scrollWidth;
    const startX = viewW * 0.15;
    const endX = Math.min(0, -(trackW - viewW * 0.85));
    const shiftPx = startX + ratio * (endX - startX);

    closingTrack.style.transform = `translate3d(${shiftPx}px, 0, 0)`;
  }

  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 600);
    updateStickyTrack();
  });

  window.addEventListener("resize", updateStickyTrack);
  updateStickyTrack();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 2. Reveal ao rolar a página
  const revealEls = document.querySelectorAll(".reveal");
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => revealObs.observe(el));

  // 3. Galeria de Variações Infinitas em Minutos (6 estampas do mesmo molde)
  const projects = [
    {
      num: "01",
      title: "Agasalho Laranja Pro",
      desc: "Com a base 3D montada no CLO3D, você aplica novas artes e cores em minutos para fechar encomendas de R$ 200 a R$ 350 sem refazer o molde.",
      img: "/agasalho3d-upsell/assets/mockup-01-laranja.png",
    },
    {
      num: "02",
      title: "Agasalho Dourado",
      desc: "Mesmo molde, nova identidade em minutos: grafismos geométricos e caimento realista pronto para enviar ao cliente.",
      img: "/agasalho3d-upsell/assets/mockup-02-dourado.png",
    },
    {
      num: "03",
      title: "Agasalho Rubro",
      desc: "Degradê nas mangas e tronco com costuras alinhadas e iluminação de estúdio sem precisar fotografar peça piloto.",
      img: "/agasalho3d-upsell/assets/mockup-03-vermelho.png",
    },
    {
      num: "04",
      title: "Agasalho Azul Noite",
      desc: "Acabamento minimalista em preto e azul-marinho com aplicação de escudo e etiqueta lateral simulada em 3D.",
      img: "/agasalho3d-upsell/assets/mockup-04-azul-noite.png",
    },
    {
      num: "05",
      title: "Agasalho Floral",
      desc: "Estampa corrida com encaixe perfeito no zíper frontal, mostrando ao cliente cada detalhe antes de cortar o tecido.",
      img: "/agasalho3d-upsell/assets/mockup-05-floral.png",
    },
    {
      num: "06",
      title: "Agasalho Verde Neon",
      desc: "Recorte superior em verde neon com contraste em preto fosco — mais uma variação gerada em minutos a partir do mesmo molde.",
      img: "/agasalho3d-upsell/assets/mockup-06-verde-neon.png",
    },
  ];

  let currentProject = 0;
  const mainImg = document.getElementById("galleryMainImg");
  const watermark = document.getElementById("galleryWatermark");
  const counter = document.getElementById("galleryCounter");
  const label = document.getElementById("galleryLabel");
  const title = document.getElementById("galleryTitle");
  const desc = document.getElementById("galleryDesc");
  const segs = document.querySelectorAll("#gallerySegments .seg");
  const thumbs = document.querySelectorAll(".thumb-card");
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");
  const autoStatus = document.getElementById("galleryAutoStatus");

  if (mainImg) {
    function renderProject(index) {
      currentProject = (index + projects.length) % projects.length;
      const item = projects[currentProject];

      mainImg.classList.add("is-switching");
      setTimeout(() => {
        mainImg.src = item.img;
        mainImg.alt = `${item.title} desenvolvido no CLO3D`;
        mainImg.classList.remove("is-switching");
      }, 160);

      watermark.textContent = item.num;
      counter.textContent = `${item.num} / 06 VARIAÇÕES EM MINUTOS`;
      label.textContent = `VARIAÇÃO DO MESMO MOLDE / ${item.num}`;
      title.textContent = item.title;
      desc.textContent = item.desc;

      segs.forEach((s, i) => s.classList.toggle("active", i === currentProject));
      thumbs.forEach((t, i) => t.classList.toggle("active", i === currentProject));
    }

    let autoTimer = setInterval(() => renderProject(currentProject + 1), 5000);
    function pauseAuto() {
      clearInterval(autoTimer);
      if (autoStatus) autoStatus.textContent = "NAVEGAÇÃO MANUAL";
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        pauseAuto();
        renderProject(currentProject - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        pauseAuto();
        renderProject(currentProject + 1);
      });
    }
    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        pauseAuto();
        renderProject(Number(btn.dataset.index));
      });
    });
  }
})();
