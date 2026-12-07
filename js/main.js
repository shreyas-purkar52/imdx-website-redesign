/**
 * IMDX — India Mobility Data Exchange (Tecmotiv Solutions Pvt. Ltd.)
 * Cinematic Redesign Interactive & Motion Controller
 * Combines GSAP + ScrollTrigger (bundled locally) with accessible vanilla JS fallbacks.
 */

(function () {
  "use strict";

  var $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  var $$ = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Header Scroll Transition, Mobile Drawer & Scroll-Spy
     ------------------------------------------------------------------------ */
  var siteHeader = $("#siteHeader");
  var menuBtn = $("#menuToggle");
  var mobileDrawer = $("#mobileDrawer");
  var navLinks = $$(".nav-links a[href^='#']");
  var navTargets = navLinks
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var sec = id ? document.getElementById(id) : null;
      return sec ? { link: link, section: sec } : null;
    })
    .filter(Boolean);

  function setDrawerState(open) {
    if (!menuBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (siteHeader) siteHeader.classList.toggle("is-drawer-open", open);
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      setDrawerState(!mobileDrawer.classList.contains("is-open"));
    });

    $$("#mobileDrawer a, #mobileDrawer button").forEach(function (el) {
      el.addEventListener("click", function () {
        setDrawerState(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerState(false);
        menuBtn.focus();
      }
    });
  }

  function updateHeaderAndSpy() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 56);
    }

    if (navTargets.length) {
      var activeItem = navTargets[0];
      for (var i = 0; i < navTargets.length; i++) {
        var top = navTargets[i].section.getBoundingClientRect().top;
        if (top <= 160) activeItem = navTargets[i];
      }
      navTargets.forEach(function (item) {
        item.link.classList.toggle("is-current", item === activeItem);
      });
    }
  }

  window.addEventListener("scroll", updateHeaderAndSpy, { passive: true });
  updateHeaderAndSpy();

  /* ------------------------------------------------------------------------
     2. Hero Video Playback & Poster / Reduced-Motion Fallback
     ------------------------------------------------------------------------ */
  var heroMediaLayer = $("#heroMediaLayer");
  var heroVideo = $("#heroVideo");
  var heroMediaModeText = $("#heroMediaModeText");

  function setHeroVideoFallback(modeLabel) {
    if (heroMediaLayer) {
      heroMediaLayer.classList.remove("has-video");
      heroMediaLayer.classList.add("is-video-fallback");
    }
    if (heroVideo) {
      try {
        heroVideo.pause();
      } catch (err) {}
    }
    if (heroMediaModeText && modeLabel) {
      heroMediaModeText.textContent = modeLabel;
    }
  }

  function activateHeroVideo() {
    if (!heroMediaLayer || !heroVideo) return;
    heroMediaLayer.classList.add("has-video");
    heroMediaLayer.classList.remove("is-video-fallback");
    if (heroMediaModeText) heroMediaModeText.textContent = "Automotive Manufacturing · Loop";
  }

  if (heroMediaLayer && heroVideo) {
    if (prefersReduced) {
      setHeroVideoFallback("Reduced Motion · Static Poster Frame");
    } else {
      heroMediaLayer.classList.add("is-video-fallback");

      if (heroVideo.readyState >= 2) {
        activateHeroVideo();
      }

      heroVideo.addEventListener("loadeddata", function () {
        if (heroVideo.readyState >= 2) activateHeroVideo();
      });

      heroVideo.addEventListener("canplay", function () {
        activateHeroVideo();
      });

      heroVideo.addEventListener("playing", function () {
        activateHeroVideo();
      });

      $$("source", heroVideo).forEach(function (src) {
        src.addEventListener("error", function () {
          setHeroVideoFallback("Poster Backdrop Active");
        });
      });

      heroVideo.addEventListener("error", function () {
        setHeroVideoFallback("Poster Backdrop Active");
      });

      var playAttempt = heroVideo.play();
      if (playAttempt && typeof playAttempt.catch === "function") {
        playAttempt.catch(function () {
          setHeroVideoFallback("Poster Backdrop Active · Autoplay Blocked");
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. GSAP + ScrollTrigger Motion System (with Visibility Safety Guarantee)
     ------------------------------------------------------------------------ */
  var hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var revealNodes = $$("[data-gs]");

  function forceVisibleCheck() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealNodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      if (rect.top <= vh * 1.04) {
        if (hasGSAP) {
          window.gsap.set(el, { opacity: 1, y: 0, clipPath: "none" });
        } else {
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      }
    });
  }

  if (hasGSAP && !prefersReduced) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Hero staggered entrance
    gsap.from(".hero-title .line-inner", {
      yPercent: 110,
      opacity: 0,
      duration: 1.0,
      stagger: 0.14,
      ease: "power3.out",
      clearProps: "transform"
    });

    gsap.from([".hero-top-meta", ".hero-lead", ".hero-actions", ".hero-bottom-bar"], {
      y: 22,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      delay: 0.25,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    // Subtle Hero parallax on scroll
    if (heroMediaLayer) {
      gsap.to(heroMediaLayer, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: "#overview",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    // Section scroll reveals
    revealNodes.forEach(function (el) {
      var mode = el.getAttribute("data-gs");
      if (mode === "mask") {
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 0% 8% 0% round 20px)", opacity: 0.25 },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true
            }
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true
            }
          }
        );
      }
    });

    // 08. Cinematic Brand Transition Curtain + Crest Reveal
    var transitionSection = $("#brand-transition");
    if (transitionSection) {
      var tlTransition = gsap.timeline({
        scrollTrigger: {
          trigger: transitionSection,
          start: "top 80%",
          end: "center center",
          scrub: 0.6
        }
      });
      tlTransition
        .to("#curtainLeft", { xPercent: -52, ease: "power2.out" }, 0)
        .to("#curtainRight", { xPercent: 52, ease: "power2.out" }, 0)
        .fromTo(
          "#brandCrest",
          { scale: 0.88, opacity: 0.45 },
          { scale: 1, opacity: 1, ease: "power2.out" },
          0
        );
    }

    window.addEventListener("scroll", function () {
      window.requestAnimationFrame(forceVisibleCheck);
    }, { passive: true });
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function () {
        window.setTimeout(forceVisibleCheck, 350);
      });
    });
  } else {
    revealNodes.forEach(function (el) {
      el.style.opacity = "1";
    });
  }

  /* ------------------------------------------------------------------------
     4. India's Mobility Ecosystem Interactive Network
     ------------------------------------------------------------------------ */
  var ecoData = {
    oems: {
      cat: "B2B · Manufacturing",
      title: "Automotive Manufacturers",
      desc: "Coordinate supplier sustainability disclosures, component quality records, and cross-tier supply visibility with verified ecosystem partners under owner-defined contracts.",
      role: "Data Consumer & Provider",
      apps: "Battery Passport · Supply Chain Analytics"
    },
    suppliers: {
      cat: "B2B · Supply Chain",
      title: "Tier-1 & Supply-Chain Partners",
      desc: "Deliver verified regulatory and component disclosures to OEM customers while keeping proprietary manufacturing recipes protected inside local enterprise systems.",
      role: "Data Provider & Consumer",
      apps: "Battery Passport · ERP / PLM Integration"
    },
    battery: {
      cat: "B2B · Electrification",
      title: "Battery Ecosystem",
      desc: "Prepare EV, industrial (>2 kWh), and light transport battery traceability records aligned with Regulation (EU) 2023/1542 and Catena-X models.",
      role: "Data Provider",
      apps: "Battery Passport · Readiness Assessment"
    },
    operators: {
      cat: "B2B · Operations",
      title: "Mobility & Fleet Operators",
      desc: "Share commercial fleet and shared mobility telemetry selectively under governed usage policies to improve corridor efficiency and multimodal transit.",
      role: "Data Provider & Consumer",
      apps: "Urban Transport Planning · Performance Analytics"
    },
    government: {
      cat: "B2G · Public Agencies",
      title: "Government & Public Organisations",
      desc: "Collaborate with automotive industry partners through B2G dataspace governance for mobility programmes, pilot corridors, and urban infrastructure strategy.",
      role: "Data Consumer & Steward",
      apps: "Urban Planning · Urban Transport Planning"
    },
    tech: {
      cat: "Platform · Digital & AI",
      title: "Technology Partners",
      desc: "Deploy analytics, AI forecasting models, dashboards, and enterprise connectors atop the IMDX dataspace—or engineer custom dataspaces with Tecmotiv.",
      role: "Intelligence & Platform Partner",
      apps: "Intelligence Layer · Custom Dataspace Builds"
    },
    planners: {
      cat: "B2G · Urban Authorities",
      title: "Urban Planners",
      desc: "Unite land zoning, road infrastructure, energy grid capacity, and mobility demand datasets to validate EV charging locations prior to capital spend.",
      role: "Data Consumer",
      apps: "Urban Planning · EV Charging Siting"
    }
  };

  var ecoPills = $$(".eco-pill");
  var ecoSvgNodes = $$(".eco-svg-node");
  var ecoFlowPaths = $$(".eco-flow-path");

  function setActiveEco(key) {
    var d = ecoData[key];
    if (!d) return;

    ecoPills.forEach(function (pill) {
      var active = pill.getAttribute("data-eco") === key;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-pressed", String(active));
    });

    ecoSvgNodes.forEach(function (node) {
      var active = node.getAttribute("data-eco") === key;
      node.classList.toggle("is-active", active);
      var dot = node.querySelector("circle");
      var pillRect = node.querySelector("rect");
      var textEl = node.querySelector("text");
      if (dot) {
        dot.setAttribute("fill", active ? "#B7D83D" : "#FFFFFF");
        dot.setAttribute("r", active ? "7" : "6");
      }
      if (pillRect) {
        pillRect.setAttribute("fill", active ? "#121413" : "#FFFFFF");
        pillRect.setAttribute("stroke", active ? "#121413" : "#C7CCC4");
      }
      if (textEl) {
        textEl.setAttribute("fill", active ? "#FFFFFF" : "#121413");
      }
    });

    ecoFlowPaths.forEach(function (path) {
      path.classList.toggle("is-active", path.getAttribute("data-flow") === key);
    });

    if ($("#ecoCategory")) $("#ecoCategory").textContent = d.cat;
    if ($("#ecoTitle")) $("#ecoTitle").textContent = d.title;
    if ($("#ecoDesc")) $("#ecoDesc").textContent = d.desc;
    if ($("#ecoRole")) $("#ecoRole").textContent = d.role;
    if ($("#ecoApps")) $("#ecoApps").textContent = d.apps;
  }

  ecoPills.concat(ecoSvgNodes).forEach(function (el) {
    var key = el.getAttribute("data-eco");
    el.addEventListener("mousedown", function (e) {
      e.preventDefault();
    });
    el.addEventListener("click", function () {
      setActiveEco(key);
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActiveEco(key);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Featured Applications Carousel + EU Countdown
     ------------------------------------------------------------------------ */
  var appSlides = $$(".app-slide");
  var appPillTabs = $$(".app-pill-tab");
  var appSlideNum = $("#appSlideNum");
  var appPrevBtn = $("#appPrevBtn");
  var appNextBtn = $("#appNextBtn");
  var currentAppIndex = 0;

  function showAppSlide(index) {
    var total = appSlides.length;
    if (!total) return;
    currentAppIndex = ((index % total) + total) % total;

    appPillTabs.forEach(function (tab, i) {
      var active = i === currentAppIndex;
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });

    appSlides.forEach(function (slide, i) {
      var active = i === currentAppIndex;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
      if (active && hasGSAP && !prefersReduced) {
        window.gsap.fromTo(
          slide,
          { opacity: 0.4, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", clearProps: "transform" }
        );
      }
    });

    if (appSlideNum) {
      appSlideNum.textContent = "0" + (currentAppIndex + 1);
    }
  }

  if (appPrevBtn) {
    appPrevBtn.addEventListener("click", function () {
      showAppSlide(currentAppIndex - 1);
    });
  }

  if (appNextBtn) {
    appNextBtn.addEventListener("click", function () {
      showAppSlide(currentAppIndex + 1);
    });
  }

  appPillTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var idx = parseInt(tab.getAttribute("data-app-index"), 10);
      if (!isNaN(idx)) showAppSlide(idx);
    });
  });

  $$("[data-focus-app]").forEach(function (link) {
    link.addEventListener("click", function () {
      var idx = parseInt(link.getAttribute("data-focus-app"), 10);
      if (!isNaN(idx)) showAppSlide(idx);
    });
  });

  var euDaysEl = $("#euDeadlineDays");
  if (euDaysEl) {
    var targetMs = Date.UTC(2027, 1, 18);
    var daysLeft = Math.ceil((targetMs - Date.now()) / 86400000);
    euDaysEl.textContent = String(daysLeft > 0 ? daysLeft : 0);
  }

  /* ------------------------------------------------------------------------
     6. Connected Mobility Experience Hotspots
     ------------------------------------------------------------------------ */
  var hotspotData = {
    identity: {
      tag: "01 · Trust Gate",
      title: "Verified Corporate Identity",
      desc: "Tecmotiv Solutions confirms every enterprise and public agency before credentials are issued—keeping unverified actors outside the exchange boundary."
    },
    policy: {
      tag: "02 · Usage Rules Engine",
      title: "Owner-Defined Usage Policies",
      desc: "Data owners specify who may access datasets, under what conditions, and for what purpose before any bilateral exchange occurs."
    },
    connector: {
      tag: "03 · Direct Transport",
      title: "Approved Enterprise Connectors",
      desc: "Verified data moves directly between participant connectors linked to ERP, PLM, telematics, charging, or municipal platforms."
    },
    catalogue: {
      tag: "04 · Private Discovery",
      title: "Restricted Member Catalogue",
      desc: "Schema definitions and partner offers remain strictly behind member authentication—never exposed on the public web."
    }
  };

  var hotspotBtns = $$("[data-hotspot]");

  function selectHotspot(key) {
    var d = hotspotData[key];
    if (!d) return;

    hotspotBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-hotspot") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if ($("#hotspotTag")) $("#hotspotTag").textContent = d.tag;
    if ($("#hotspotTitle")) $("#hotspotTitle").textContent = d.title;
    if ($("#hotspotDesc")) $("#hotspotDesc").textContent = d.desc;
  }

  hotspotBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectHotspot(btn.getAttribute("data-hotspot"));
    });
  });

  /* ------------------------------------------------------------------------
     7. How IMDX Works — Numbered Process Track
     ------------------------------------------------------------------------ */
  var processWrap = $("#processTrackWrap");
  var processRailFill = $("#processRailFill");
  var processCards = $$(".process-card");
  var stepTimer = null;
  var stepAnimated = false;

  function setProcessStep(idx) {
    processCards.forEach(function (card, i) {
      var active = i === idx;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });
    if (processRailFill) {
      processRailFill.style.width = Math.min(100, (idx + 1) * 25) + "%";
    }
  }

  processCards.forEach(function (card) {
    card.addEventListener("click", function () {
      stepAnimated = true;
      if (stepTimer) {
        window.clearInterval(stepTimer);
        stepTimer = null;
      }
      var idx = parseInt(card.getAttribute("data-step-idx"), 10);
      if (!isNaN(idx)) setProcessStep(idx);
    });
  });

  if (processWrap && processCards.length && !prefersReduced && "IntersectionObserver" in window) {
    var stepObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !stepAnimated) {
            stepAnimated = true;
            stepObs.unobserve(processWrap);
            var step = 0;
            stepTimer = window.setInterval(function () {
              step += 1;
              if (step >= processCards.length) {
                window.clearInterval(stepTimer);
                stepTimer = null;
                return;
              }
              setProcessStep(step);
            }, 640);
          }
        });
      },
      { threshold: 0.25 }
    );
    stepObs.observe(processWrap);
  }

  /* ------------------------------------------------------------------------
     8. Intelligence Layer 4-Stage Flow
     ------------------------------------------------------------------------ */
  var intelConsole = $("#intelConsole");
  var intelBtns = $$(".intel-stage-btn");
  var intelFlowLines = $$(".intel-flow-line");
  var intelStageBoxes = $$("[data-stage-box]");
  var intelIdx = 0;
  var intelTimer = null;

  function setIntelStage(idx) {
    intelIdx = idx;
    intelBtns.forEach(function (btn, i) {
      var active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    intelStageBoxes.forEach(function (grp) {
      var gIdx = parseInt(grp.getAttribute("data-stage-box"), 10);
      var active = gIdx === idx;
      $$("rect", grp).forEach(function (r) {
        if (r.getAttribute("fill") === "#121413") return;
        r.setAttribute("fill", active ? "#25332C" : "#1A1C1B");
        r.setAttribute("stroke", active ? "#B7D83D" : "rgba(255,255,255,0.16)");
        r.setAttribute("stroke-width", active ? "1.6" : "1");
      });
    });

    intelFlowLines.forEach(function (line) {
      var linkIdx = parseInt(line.getAttribute("data-link"), 10);
      var lit =
        (idx === 0 && linkIdx === 0) ||
        (idx === 1 && (linkIdx === 0 || linkIdx === 1)) ||
        (idx === 2 && (linkIdx === 1 || linkIdx === 2)) ||
        (idx === 3 && linkIdx === 2);
      line.classList.toggle("is-active", lit);
    });
  }

  intelBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (intelTimer) {
        window.clearInterval(intelTimer);
        intelTimer = null;
      }
      var idx = parseInt(btn.getAttribute("data-intel-idx"), 10);
      if (!isNaN(idx)) setIntelStage(idx);
    });
  });

  if (intelConsole && intelBtns.length && !prefersReduced && "IntersectionObserver" in window) {
    var intelObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!intelTimer) {
              intelTimer = window.setInterval(function () {
                setIntelStage((intelIdx + 1) % intelBtns.length);
              }, 2600);
            }
          } else if (intelTimer) {
            window.clearInterval(intelTimer);
            intelTimer = null;
          }
        });
      },
      { threshold: 0.2 }
    );
    intelObs.observe(intelConsole);
  }

  /* ------------------------------------------------------------------------
     9. Membership Scope Tabs & Policy Dialog
     ------------------------------------------------------------------------ */
  var scopeData = {
    public: {
      title: "Publicly Accessible Documentation",
      status: "Open Access",
      desc: "Open architecture overview detailing how IMDX verification works, connector trust principles, and sample participation terms prior to onboarding.",
      rows: [
        ["Connector Architecture Guide", "Public Reference"],
        ["Onboarding Stages", "Apply · Verify · Connect · Exchange"],
        ["Participation Agreement Structure", "Sample Overview"]
      ]
    },
    catalogue: {
      title: "Private Data Catalogue",
      status: "Members Only",
      desc: "Verified members browse dataset definitions, semantic schemas, and active participant offers—strictly concealed from public search or unverified visitors.",
      rows: [
        ["Dataset Catalogue Definitions", "Private Member Access"],
        ["Catena-X Semantic Alignments", "Schema Registry"],
        ["Public Catalogue Exposure", "None"]
      ]
    },
    connectors: {
      title: "Connector Setup & Endpoints",
      status: "Members Only",
      desc: "Issued post-verification to enforce bilateral usage agreements and exchange operational records directly between enterprise or city environments.",
      rows: [
        ["Connector Credentials", "Provisioned Upon Verification"],
        ["Enterprise Adapters", "ERP · PLM · Telematics · City"],
        ["Public Endpoints", "Disabled (Members Only)"]
      ]
    },
    agreements: {
      title: "Executed Usage Agreements",
      status: "Members Only",
      desc: "Legally binding participation rules and bilateral usage contracts guaranteeing data owners retain sovereignty over downstream consumption.",
      rows: [
        ["Participation Contract", "Executed During Onboarding"],
        ["Usage Rule Enforcement", "Automatic Inside Connector"],
        ["Intellectual Property Retention", "100% Data Owner"]
      ]
    }
  };

  var scopeTabs = $$(".scope-tab");
  scopeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var key = tab.getAttribute("data-scope");
      var d = scopeData[key];
      if (!d) return;

      scopeTabs.forEach(function (t) {
        t.setAttribute("aria-selected", String(t === tab));
      });

      if ($("#scopeTitle")) $("#scopeTitle").textContent = d.title;
      if ($("#scopeStatus")) $("#scopeStatus").textContent = d.status;
      if ($("#scopeDesc")) $("#scopeDesc").textContent = d.desc;

      var listEl = $("#scopeList");
      if (listEl) {
        listEl.innerHTML = "";
        d.rows.forEach(function (pair) {
          var li = document.createElement("li");
          var s1 = document.createElement("span");
          s1.textContent = pair[0];
          var s2 = document.createElement("span");
          s2.textContent = pair[1];
          li.appendChild(s1);
          li.appendChild(s2);
          listEl.appendChild(li);
        });
      }
    });
  });

  var loginDialog = $("#loginDialog");
  var closeDialogBtn = $("#closeLoginDialog");
  var dismissDialogBtn = $("#dialogDismissBtn");

  function closeModal() {
    if (!loginDialog) return;
    if (typeof loginDialog.close === "function") loginDialog.close();
    else loginDialog.removeAttribute("open");
  }

  $$("[data-open-login]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!loginDialog) return;
      if (typeof loginDialog.showModal === "function") loginDialog.showModal();
      else loginDialog.setAttribute("open", "");
    });
  });

  if (closeDialogBtn) closeDialogBtn.addEventListener("click", closeModal);
  if (dismissDialogBtn) dismissDialogBtn.addEventListener("click", closeModal);
  if (loginDialog) {
    loginDialog.addEventListener("click", function (e) {
      if (e.target === loginDialog) closeModal();
    });
    $$("[data-close-on-nav]", loginDialog).forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion
     ------------------------------------------------------------------------ */
  $$(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var expanded = trigger.getAttribute("aria-expanded") === "true";
      var panelId = trigger.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* ------------------------------------------------------------------------
     11. Contact Form Validation & Prefill
     ------------------------------------------------------------------------ */
  var contactForm = $("#contactForm");
  var interestSelect = $("#contactInterest");
  var contactNameInput = $("#contactName");

  $$("[data-prefill-interest]").forEach(function (cta) {
    cta.addEventListener("click", function () {
      var val = cta.getAttribute("data-prefill-interest");
      if (interestSelect && val) interestSelect.value = val;
      if (cta.hasAttribute("data-focus-form") && contactNameInput) {
        window.setTimeout(function () {
          contactNameInput.focus();
        }, 320);
      }
    });
  });

  if (contactForm) {
    var requiredCfg = [
      { id: "contactName", errId: "errName", label: "Full name" },
      { id: "contactCompany", errId: "errCompany", label: "Company or organisation" },
      { id: "contactEmail", errId: "errEmail", label: "Work email", isEmail: true },
      { id: "contactCountry", errId: "errCountry", label: "Country / HQ" }
    ];

    requiredCfg.forEach(function (cfg) {
      var input = document.getElementById(cfg.id);
      var err = document.getElementById(cfg.errId);
      if (input && err) {
        input.addEventListener("input", function () {
          err.textContent = "";
          input.removeAttribute("aria-invalid");
        });
      }
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      var formStatus = $("#contactFormStatus");

      requiredCfg.forEach(function (cfg) {
        var input = document.getElementById(cfg.id);
        var err = document.getElementById(cfg.errId);
        if (!input || !err) return;
        var val = input.value.trim();
        var msg = "";
        if (!val) msg = cfg.label + " is required.";
        else if (cfg.isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg = "Enter a valid work email address.";
        }
        err.textContent = msg;
        if (msg) {
          input.setAttribute("aria-invalid", "true");
          if (!firstInvalid) firstInvalid = input;
        } else {
          input.removeAttribute("aria-invalid");
        }
      });

      if (firstInvalid) {
        formStatus.textContent = "Please complete the highlighted required fields.";
        formStatus.classList.add("is-error");
        firstInvalid.focus();
        return;
      }

      var submittedName = $("#contactName").value.trim();
      var selectedInterest = interestSelect ? interestSelect.value : "IMDX Membership";
      formStatus.classList.remove("is-error");
      formStatus.textContent =
        "Thank you, " +
        submittedName +
        ". Validation passed (" +
        selectedInterest +
        "). Frontend demonstration only—no backend is connected; please email info@tecmotivsolutions.com for live inquiries.";
      contactForm.reset();
    });
  }
})();
