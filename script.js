/* =========================================================
   CEGUEIRA NOTURNA — INTERAÇÕES
   JavaScript ES6+ sem bibliotecas externas
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  setupRevealAnimations();
  setupMobileMenu();
  setupActiveNavigation();
  setupNightExperiment();
  setupFlashcards();
  setupAdaptationLab();
  setupPrototype();
  setupPhotoGallery();
  setupSignalJourney();
});

/* ---------------------------------------------------------
   Entrada gradual das seções
   --------------------------------------------------------- */

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  elements.forEach((element) => {
    const delay = Number(element.dataset.delay || 0);
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -7% 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));
}

/* ---------------------------------------------------------
   Menu móvel e links internos
   --------------------------------------------------------- */

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-menu");
  const links = menu.querySelectorAll("a");

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    menu.classList.remove("open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const willOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(willOpen));
    toggle.setAttribute("aria-label", willOpen ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("open", willOpen);
    document.body.classList.toggle("menu-open", willOpen);
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

function setupActiveNavigation() {
  const links = [...document.querySelectorAll(".main-menu a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        links.forEach((link) => {
          const matches = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", matches);
          if (matches) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-30% 0px -62% 0px", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   Experimento de abertura
   --------------------------------------------------------- */

function setupNightExperiment() {
  const button = document.querySelector("#toggle-night");
  const scene = document.querySelector("#night-scene");
  const status = document.querySelector("#scene-status");
  const meter = document.querySelector("#light-meter-fill");
  let isNight = false;

  button.addEventListener("click", () => {
    isNight = !isNight;
    scene.classList.toggle("is-night", isNight);
    scene.setAttribute(
      "aria-label",
      isNight
        ? "Rua ilustrada com pouca luz e detalhes centrais menos visíveis"
        : "Rua ilustrada durante o entardecer",
    );
    button.setAttribute("aria-pressed", String(isNight));
    button.querySelector("span").textContent = isNight
      ? "Restaurar iluminação"
      : "Reduzir iluminação";
    status.textContent = isNight
      ? "Iluminação: noite — menos detalhes percebidos"
      : "Iluminação: fim de tarde";
    meter.style.width = isNight ? "86%" : "22%";
  });
}

/* ---------------------------------------------------------
   Flashcards — conteúdo central da experiência
   --------------------------------------------------------- */

const flashcardData = [
  {
    category: "Conceito",
    question: "O que é cegueira noturna?",
    answer:
      "É a dificuldade de enxergar ou de se adaptar quando há pouca luz. É um sintoma, não uma doença única, e não significa necessariamente ausência total de visão.",
    illustration: "eye",
  },
  {
    category: "Retina",
    question: "Quem ajuda o olho a enxergar no escuro?",
    answer:
      "Principalmente os bastonetes: células da retina muito sensíveis à luz fraca. Os cones funcionam melhor em ambientes claros e participam da visão de cores.",
    illustration: "cells",
  },
  {
    category: "Cotidiano",
    question: "O que uma pessoa pode perceber?",
    answer:
      "Pode demorar para se adaptar depois de sair de um lugar claro, ter dificuldade com degraus, placas, estrelas ou caminhos pouco iluminados.",
    illustration: "route",
  },
  {
    category: "Causas",
    question: "Por que a cegueira noturna acontece?",
    answer:
      "Há várias possibilidades: miopia, catarata, doenças da retina, alguns medicamentos e deficiência de vitamina A. Só uma avaliação identifica a causa.",
    illustration: "waves",
  },
  {
    category: "Física",
    question: "Como a Física explica a pouca luz?",
    answer:
      "No escuro, menos fótons chegam à retina. O sistema visual precisa aumentar sua sensibilidade e regenerar pigmentos visuais para perceber sinais fracos.",
    illustration: "lens",
  },
  {
    category: "Investigação",
    question: "Como a dificuldade é identificada?",
    answer:
      "O oftalmologista reúne sintomas e examina os olhos. Conforme o caso, pode usar refração, exame da retina, eletrorretinografia, adaptometria ou exames de sangue.",
    illustration: "sensor",
  },
  {
    category: "Tratamento",
    question: "Existe um único tratamento?",
    answer:
      "Não. O cuidado depende da causa: corrigir um grau, tratar catarata ou repor vitamina A quando há deficiência confirmada são exemplos. Alterações hereditárias exigem acompanhamento próprio.",
    illustration: "eye",
  },
  {
    category: "Prevenção",
    question: "É possível reduzir fatores de risco?",
    answer:
      "Algumas causas podem ser evitadas ou tratadas com alimentação adequada e acompanhamento ocular. Outras, como condições genéticas, não dependem do comportamento da pessoa.",
    illustration: "route",
  },
  {
    category: "Tecnologia",
    question: "Onde entram robótica e programação?",
    answer:
      "Sensores e mecanismos controlam estímulos luminosos; programas registram tempo, intensidade e respostas. Isso pode tornar testes mais repetíveis e organizados.",
    illustration: "sensor",
  },
  {
    category: "Importância",
    question: "Por que estudar a visão noturna?",
    answer:
      "Porque ela afeta orientação, mobilidade e segurança. Entender o sintoma ajuda a procurar avaliação e mostra como ciência, máquinas e código podem trabalhar juntos.",
    illustration: "waves",
  },
];

function setupFlashcards() {
  const route = document.querySelector("#flashcard-route");
  const count = document.querySelector("#reviewed-count");
  const progress = document.querySelector("#flash-progress");
  const progressBar = document.querySelector(".progress-track");
  const reset = document.querySelector("#reset-cards");
  const completion = document.querySelector("#flash-complete");
  const reviewedCards = new Set();

  const illustrationMarkup = (type) => {
    if (type === "cells") return "<i></i><i></i><i></i>";
    if (type === "route") return "<span></span><i></i><b></b>";
    if (type === "waves") return "<span></span>";
    return "<span></span>";
  };

  flashcardData.forEach((item, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "flashcard-wrap reveal";
    wrapper.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);

    const card = document.createElement("button");
    const number = String(index + 1).padStart(2, "0");
    card.className = "flashcard";
    card.type = "button";
    card.setAttribute(
      "aria-label",
      `${item.question}. Clique para ver a resposta.`,
    );
    card.setAttribute("aria-expanded", "false");
    card.dataset.cardIndex = String(index);
    card.innerHTML = `
      <span class="flash-face flash-front" aria-hidden="false">
        <span class="flash-topline">
          <span class="flash-number">${number}</span>
          <span class="flash-category">${item.category}</span>
        </span>
        <span class="flash-illustration illustration-${item.illustration}" aria-hidden="true">
          ${illustrationMarkup(item.illustration)}
        </span>
        <strong class="flash-question">${item.question}</strong>
        <span class="flash-hint"><i aria-hidden="true"></i>Clique para ver a resposta</span>
      </span>
      <span class="flash-face flash-back" aria-hidden="true">
        <span class="flash-topline">
          <span class="flash-number">${number}</span>
          <span class="flash-category">${item.category}</span>
        </span>
        <span class="flash-back-label">Resposta</span>
        <strong class="flash-answer">${item.answer}</strong>
        <span class="flash-close"><i aria-hidden="true">↩</i>Voltar à pergunta</span>
      </span>
    `;

    card.addEventListener("click", () => {
      const isFlipped = card.classList.toggle("is-flipped");
      const front = card.querySelector(".flash-front");
      const back = card.querySelector(".flash-back");

      card.setAttribute("aria-expanded", String(isFlipped));
      card.setAttribute(
        "aria-label",
        isFlipped
          ? `Resposta: ${item.answer}. Clique para voltar à pergunta.`
          : `${item.question}. Clique para ver a resposta.`,
      );
      front.setAttribute("aria-hidden", String(isFlipped));
      back.setAttribute("aria-hidden", String(!isFlipped));

      if (isFlipped && !reviewedCards.has(index)) {
        reviewedCards.add(index);
        updateFlashProgress(
          reviewedCards.size,
          count,
          progress,
          progressBar,
          completion,
        );
      }
    });

    wrapper.appendChild(card);
    route.appendChild(wrapper);
  });

  observeNewReveals(route.querySelectorAll(".reveal"));

  reset.addEventListener("click", () => {
    reviewedCards.clear();
    route.querySelectorAll(".flashcard").forEach((card, index) => {
      const front = card.querySelector(".flash-front");
      const back = card.querySelector(".flash-back");
      card.classList.remove("is-flipped");
      card.setAttribute("aria-expanded", "false");
      card.setAttribute(
        "aria-label",
        `${flashcardData[index].question}. Clique para ver a resposta.`,
      );
      front.setAttribute("aria-hidden", "false");
      back.setAttribute("aria-hidden", "true");
    });
    updateFlashProgress(0, count, progress, progressBar, completion);
    route.querySelector(".flashcard")?.focus();
  });
}

function updateFlashProgress(total, count, progress, progressBar, completion) {
  const maximum = flashcardData.length;
  count.textContent = String(total);
  progress.style.width = `${(total / maximum) * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(total));
  completion.hidden = total !== maximum;
}

function observeNewReveals(elements) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );

  elements.forEach((element) => observer.observe(element));
}

/* ---------------------------------------------------------
   Laboratório de luz — comparação didática
   --------------------------------------------------------- */

function setupAdaptationLab() {
  const slider = document.querySelector("#light-range");
  const valueText = document.querySelector("#light-value");
  const coneValue = document.querySelector("#cone-value");
  const rodValue = document.querySelector("#rod-value");
  const coneFill = document.querySelector("#cone-fill");
  const rodFill = document.querySelector("#rod-fill");
  const windowScene = document.querySelector("#retina-window");
  const mode = document.querySelector("#retina-mode");
  const message = document.querySelector("#retina-message");

  const updateLab = () => {
    const light = Number(slider.value);
    const coneParticipation = Math.max(8, Math.round(light));
    const rodParticipation = Math.max(8, Math.round(100 - light));
    const darkness = (100 - light) / 100;

    valueText.textContent = `${light}%`;
    coneValue.textContent = `${coneParticipation}%`;
    rodValue.textContent = `${rodParticipation}%`;
    coneFill.style.width = `${coneParticipation}%`;
    rodFill.style.width = `${rodParticipation}%`;

    windowScene.style.setProperty(
      "--retina-darkness",
      String(0.08 + darkness * 0.62),
    );
    windowScene.style.setProperty(
      "--star-opacity",
      String(0.08 + darkness * 0.92),
    );
    windowScene.style.setProperty(
      "--grain-opacity",
      String(0.03 + darkness * 0.22),
    );
    windowScene.style.setProperty("--moon-y", `${light * 0.42}px`);

    if (light > 65) {
      windowScene.style.setProperty("--scene-top", "#d4ba51");
      windowScene.style.setProperty("--scene-bottom", "#b18acb");
      mode.textContent = "Cenário claro";
      message.textContent = "Cones com maior participação";
    } else if (light > 30) {
      windowScene.style.setProperty("--scene-top", "#6f4792");
      windowScene.style.setProperty("--scene-bottom", "#b28d22");
      mode.textContent = "Transição";
      message.textContent = "Olho ajustando a sensibilidade";
    } else {
      windowScene.style.setProperty("--scene-top", "#170b2d");
      windowScene.style.setProperty("--scene-bottom", "#522487");
      mode.textContent = "Baixa iluminação";
      message.textContent = "Bastonetes ganham importância";
    }
  };

  slider.addEventListener("input", updateLab);
  updateLab();
}

/* ---------------------------------------------------------
   Protótipo Rota Lúmen
   --------------------------------------------------------- */

function setupPrototype() {
  const slider = document.querySelector("#prototype-range");
  const screen = document.querySelector("#console-screen");
  const lightText = document.querySelector("#console-light");
  const stateText = document.querySelector("#console-state");
  const log = document.querySelector("#console-log");
  const runButton = document.querySelector("#run-prototype");
  const recordButton = document.querySelector("#record-response");
  const led = document.querySelector("#console-led");
  const shutter = document.querySelector(".console-shutter");

  let sequenceTimer = null;
  let sequenceStartedAt = 0;
  let step = 0;
  const sequence = [80, 62, 46, 32, 22, 14, 8];

  const updateConsole = () => {
    const light = Number(slider.value);
    const normalized = light / 100;
    const violetLift = Math.round(11 + normalized * 45);
    const targetOpacity = Math.max(0.08, normalized);

    lightText.textContent = `${light}%`;
    screen.style.setProperty(
      "--screen-bg",
      `rgb(${Math.round(23 + normalized * 42)}, ${violetLift}, ${Math.round(45 + normalized * 80)})`,
    );
    screen.style.setProperty("--target-opacity", String(targetOpacity));

    if (!sequenceTimer) {
      stateText.textContent =
        light < 25 ? "Pouca luz" : light < 60 ? "Transição" : "Aguardando";
      log.textContent = "Ajuste a luz ou inicie a sequência automática.";
    }
  };

  const finishSequence = (message) => {
    window.clearInterval(sequenceTimer);
    sequenceTimer = null;
    runButton.disabled = false;
    recordButton.disabled = true;
    led.classList.remove("running");
    stateText.textContent = "Finalizado";
    log.textContent = message;
  };

  slider.addEventListener("input", updateConsole);

  runButton.addEventListener("click", () => {
    if (sequenceTimer) return;

    step = 0;
    sequenceStartedAt = performance.now();
    slider.value = String(sequence[step]);
    updateConsole();
    runButton.disabled = true;
    recordButton.disabled = false;
    led.classList.add("running");
    stateText.textContent = "Executando";
    log.textContent =
      "A luz será reduzida em etapas. Pressione “Registrar” quando perceber a forma.";
    shutter.classList.remove("active");
    void shutter.offsetWidth;
    shutter.classList.add("active");

    sequenceTimer = window.setInterval(() => {
      step += 1;

      if (step >= sequence.length) {
        finishSequence(
          "Sequência encerrada sem registro. Este resultado não tem valor diagnóstico.",
        );
        return;
      }

      slider.value = String(sequence[step]);
      lightText.textContent = `${sequence[step]}%`;
      stateText.textContent = "Executando";

      const normalized = sequence[step] / 100;
      screen.style.setProperty(
        "--screen-bg",
        `rgb(${Math.round(23 + normalized * 42)}, ${Math.round(11 + normalized * 45)}, ${Math.round(45 + normalized * 80)})`,
      );
      screen.style.setProperty(
        "--target-opacity",
        String(Math.max(0.08, normalized)),
      );
    }, 850);
  });

  recordButton.addEventListener("click", () => {
    if (!sequenceTimer) return;

    const elapsed = ((performance.now() - sequenceStartedAt) / 1000).toFixed(1);
    const recordedLight = slider.value;
    finishSequence(
      `Demonstração registrada em ${elapsed} s, com luz em ${recordedLight}%. O valor serve apenas para explicar a coleta de dados.`,
    );
  });

  updateConsole();
}

/* ---------------------------------------------------------
   Galeria dos registros reais
   --------------------------------------------------------- */

function setupPhotoGallery() {
  const photoButtons = [...document.querySelectorAll(".record-photo")];
  const viewer = document.querySelector("#photo-viewer");
  const viewerImage = document.querySelector("#viewer-image");
  const counter = document.querySelector("#viewer-counter");
  const closeButton = document.querySelector("#viewer-close");
  const previousButton = document.querySelector("#viewer-previous");
  const nextButton = document.querySelector("#viewer-next");
  const photoSources = photoButtons.map(
    (button) => button.querySelector("img").src,
  );
  let currentPhoto = 0;
  let lastFocusedButton = null;

  const showPhoto = (index) => {
    currentPhoto = (index + photoSources.length) % photoSources.length;
    viewerImage.src = photoSources[currentPhoto];
    viewerImage.alt = `Registro ampliado ${currentPhoto + 1} da montagem`;
    counter.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photoSources.length).padStart(2, "0")}`;
  };

  const openViewer = (index, trigger) => {
    lastFocusedButton = trigger;
    showPhoto(index);
    viewer.hidden = false;
    document.body.classList.add("viewer-open");
    closeButton.focus();
  };

  const closeViewer = () => {
    viewer.hidden = true;
    document.body.classList.remove("viewer-open");
    lastFocusedButton?.focus();
  };

  photoButtons.forEach((button, index) => {
    button.addEventListener("click", () => openViewer(index, button));
  });

  closeButton.addEventListener("click", closeViewer);
  previousButton.addEventListener("click", () => showPhoto(currentPhoto - 1));
  nextButton.addEventListener("click", () => showPhoto(currentPhoto + 1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeViewer();
  });

  document.addEventListener("keydown", (event) => {
    if (viewer.hidden) return;
    if (event.key === "Escape") closeViewer();
    if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
    if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
  });
}

/* ---------------------------------------------------------
   Jornada do sinal — experiência interativa do circuito
   --------------------------------------------------------- */

const signalSteps = [
  {
    discipline: "Física e Tecnociência",
    heading: "A luz cria o estímulo.",
    description:
      "O LED varia de intensidade. Assim, o experimento representa diferentes condições de iluminação de maneira controlada.",
  },
  {
    discipline: "Medição",
    heading: "O sensor confere o ambiente.",
    description:
      "A leitura de luminosidade informa quanto de luz realmente chega à bancada, evitando depender apenas do valor programado.",
  },
  {
    discipline: "Robótica",
    heading: "O Arduino coordena as ações.",
    description:
      "O microcontrolador recebe a leitura, ajusta os componentes e mantém a sequência do experimento repetível.",
  },
  {
    discipline: "Programação",
    heading: "O código organiza a sequência.",
    description:
      "O programa relaciona intensidade, ordem das etapas e tempo de resposta para que os registros possam ser comparados.",
  },
  {
    discipline: "Resultado educativo",
    heading: "A resposta vira um dado.",
    description:
      "O sistema reúne luz e tempo em um registro simples. Ele demonstra coleta de dados, mas não realiza diagnóstico.",
  },
];

function setupSignalJourney() {
  const buttons = [...document.querySelectorAll("[data-signal-step]")];
  const nodes = [...document.querySelectorAll("[data-signal-node]")];
  const panel = document.querySelector("#signal-panel");
  const number = document.querySelector("#signal-number");
  const discipline = document.querySelector("#signal-discipline");
  const heading = document.querySelector("#signal-heading");
  const description = document.querySelector("#signal-description");
  const readingFill = document.querySelector("#signal-reading-fill");
  const readingValue = document.querySelector("#signal-reading-value");
  const playButton = document.querySelector("#play-signal");
  const status = document.querySelector("#signal-status");
  const pulse = document.querySelector("#signal-pulse");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let activeStep = 0;
  let playbackTimer = null;

  const renderStep = (index, fromPlayback = false) => {
    activeStep = index;
    const step = signalSteps[index];
    const percentage = (index + 1) * 20;

    buttons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === index;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    nodes.forEach((node, nodeIndex) => {
      node.classList.toggle("active", nodeIndex === index);
      node.classList.toggle("passed", nodeIndex < index);
    });

    panel.classList.remove("switching");
    void panel.offsetWidth;
    panel.classList.add("switching");
    number.textContent = `ETAPA ${String(index + 1).padStart(2, "0")}`;
    discipline.textContent = step.discipline;
    heading.textContent = step.heading;
    description.textContent = step.description;
    readingFill.style.width = `${percentage}%`;
    readingValue.textContent = `${percentage}%`;
    status.textContent = `Etapa ${index + 1} de ${signalSteps.length} · ${step.discipline}.`;

    if (fromPlayback && !reducedMotion) {
      pulse.classList.remove("traveling");
      void pulse.offsetWidth;
      pulse.classList.add("traveling");
    }
  };

  const stopPlayback = () => {
    window.clearInterval(playbackTimer);
    playbackTimer = null;
    playButton.setAttribute("aria-pressed", "false");
    playButton.querySelector("span").textContent = "Reproduzir fluxo";
  };

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      stopPlayback();
      renderStep(index);
    });

    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex = (index + direction + buttons.length) % buttons.length;
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });
  });

  playButton.addEventListener("click", () => {
    if (playbackTimer) {
      stopPlayback();
      status.textContent = `Fluxo pausado na etapa ${activeStep + 1}.`;
      return;
    }

    activeStep = 0;
    renderStep(activeStep, true);
    playButton.setAttribute("aria-pressed", "true");
    playButton.querySelector("span").textContent = "Pausar fluxo";

    playbackTimer = window.setInterval(
      () => {
        if (activeStep === signalSteps.length - 1) {
          stopPlayback();
          status.textContent =
            "Fluxo completo · luz, robótica e código conectados.";
          return;
        }

        renderStep(activeStep + 1, true);
      },
      reducedMotion ? 600 : 1500,
    );
  });

  renderStep(0);
}
