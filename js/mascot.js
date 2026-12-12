/**
 * CyberAcademy — Interactive Kuromi Mascot & Companion Engine
 * Uses Kuromi's subtle smiling expression as her main appearance and switches
 * dynamically between excited/mischievous, celebratory, annoyed/teasing, and
 * concerned/thoughtful expressions based strictly on real CTF user actions.
 */
(function(window) {
  'use strict';

  // All 5 expressions share the unified charcoal-black, pastel-pink, and #CEB8F0 lavender palette
  const POSE_IMAGES = {
    // 1. Subtle / Main default expression (gentle smile, blush, wave)
    subtle: "assets/kuromi-subtle.png",
    welcoming: "assets/kuromi-subtle.png",
    neutral: "assets/kuromi-subtle.png",
    encouraging: "assets/kuromi-subtle.png",

    // 2. Happy / Celebratory expression (closed-eye laugh ^ ^, arms up cheering)
    celebrating: "assets/kuromi-happy.png",
    excited: "assets/kuromi-happy.png",

    // 3. Mischievous / Challenge-start expression (playful wink & grin)
    mischievous: "assets/kuromi-wink.png",

    // 4. Secretive / Hint / Detective expression ("shhh!" finger-to-lips)
    hint: "assets/kuromi-shh.png",
    detective: "assets/kuromi-shh.png",
    curious: "assets/kuromi-shh.png",

    // 5. Concerned / Thoughtful / Teasing-Annoyed expression (sitting wide-eyed pout)
    thinking: "assets/kuromi-sit.png",
    thoughtful: "assets/kuromi-sit.png",
    concerned: "assets/kuromi-sit.png",
    surprised: "assets/kuromi-sit.png",
    annoyed: "assets/kuromi-sit.png",

    // Compact navbar crest
    badge: "assets/kuromi-badge.png"
  };

  const POSE_BADGE = {
    subtle: "🎀",
    welcoming: "🎀",
    neutral: "🖤",
    encouraging: "💜",
    excited: "✨",
    mischievous: "😈",
    celebrating: "🎉",
    hint: "🤫",
    thinking: "💭",
    thoughtful: "🔍",
    concerned: "💭",
    curious: "👀",
    detective: "🤫",
    surprised: "💢",
    annoyed: "😤",
    badge: "💀"
  };

  // Reusable Categorized Message System
  const KUROMI_MESSAGES = {
    success: [
      "Wahoo!! You cracked '{title}' and earned +{points} XP! Good luck keeping this winning streak rolling on the next challenge!",
      "Hehehe, clean sweep on '{title}' (+{points} XP)! My skull badge is sparkling—good luck dominating the next lab too!",
      "BOOM—flag verified! +{points} XP logged in my victory diary! Good luck on your next target, partner!",
      "Nailed it!! That was seriously slick (+{points} XP). Take that momentum and good luck crushing the next puzzle!",
      "Yes!! '{title}' conquered! You're unstoppable right now—good luck on the rest of the track!"
    ],
    wrongFlag: [
      "Hmph! Not quite that one—close try though! Double-check your clue and give it another shot.",
      "Bzzt! Wrong flag, rookie—hehe, don't worry, even I botch a scheme before nailing it! Try again!",
      "Oops, that token didn't unlock the lock! Check your spelling and flag{...} brackets and go again.",
      "Aw, swing and a miss! Take a quick peek back at the lab output—you can retry right here!",
      "Nope, not it! Hey, no sweating—every wrong guess crosses one bad lead off the list. Try another!"
    ],
    encouragement: [
      "Hey, don't frown! Tough puzzles just mean a sweeter victory—take a breath, re-read Tab 2, or open the Hint box!",
      "Hmph... hitting a wall on '{title}'? D-don't get the wrong idea, I just know you're smart enough to crack this! Try the Hint or Toolbelt!",
      "Still stuck? Totally normal! Step back for five seconds, check what the sandbox actually outputs, and try a fresh angle.",
      "You've got this, partner! Even tricky locks crumble once you spot one tiny clue—check the Instructor Hint if you need a nudge!"
    ],
    hint: [
      "Psst—need a little backup? Here's the hint for '{title}'. Read it carefully; I'm not handing you the flag for free!",
      "Smart move checking intel! I pulled up the hint below—use it to connect the dots yourself!",
      "Alright, alright, let's peek at the clue together! Look at the hint below and see what changes in the sandbox.",
      "Gathering recon before another try? Respect! Check out the hint below and hunt down that token!"
    ],
    challengeStart: [
      "Hehehe, '{title}' is live! Let's tear into this challenge and snatch that flag before anyone else!",
      "Ooh, '{title}'—looks sneaky! Read the concept first, then let's crack the sandbox wide open!",
      "Target acquired: '{title}'! Ready to make some mischief? Let's solve this step by step!",
      "Welcome to '{title}'! Keep your eyes peeled for hidden clues—nothing gets past Kuromi's crew!",
      "Alright, new lab '{title}'! Show me what you've got, partner—let's log another win!"
    ]
  };

  // Security tips for user-triggered Tip button
  const KUROMI_TIPS = [
    "Never trust client-side JavaScript validation alone—anyone with DevTools can inspect or bypass it in seconds!",
    "A secret committed to Git history stays visible until history is rewritten and the credential is rotated.",
    "Base64 is encoding, not encryption! Anyone can decode it without a secret key using the Cyber Toolbelt.",
    "Single-byte XOR only has 256 possible keys—frequency checks or brute-forcing reveal the plaintext fast.",
    "Always inspect robots.txt during web recon; developers sometimes list sensitive admin or backup routes there.",
    "When a file looks broken, inspect its magic bytes and printable ASCII strings—headers never lie!",
    "SQL injection happens when user input is concatenated into SQL queries instead of using prepared statements.",
    "Cleartext HTTP leaks session tokens across the wire—always enforce HTTPS!",
    "Short or common passwords fall instantly to wordlist attacks. Always pair strong passphrases with salted bcrypt or Argon2id."
  ];

  // Tab guidance lines
  const TAB_PHRASES = {
    concept: [
      "Step 1: Read the theory here so you know why this flaw happens before poking the sandbox.",
      "Understand the root cause first—every vulnerability starts with a hidden assumption."
    ],
    lab: [
      "Step 2: Time to investigate! Test the interactive sandbox below and watch what happens.",
      "Poke at the inputs, inspect clues, and hunt down that secret flag!"
    ],
    defense: [
      "Step 3: Breaking it is fun, but patching production code is what makes you a real defender!",
      "Check how engineers fix this flaw so nobody can pull the same exploit twice."
    ],
    check: [
      "Step 4: Got the flag? Paste it in flag{...} format below and hit Verify!",
      "Moment of truth—drop your discovered flag token below to claim your XP!"
    ]
  };

  const MODULE_GREETINGS = {
    practice: "Module 1! Every skilled cyber specialist starts from scratch—let's master flag anatomy and encodings first!",
    web: "Web Security time! Developers put way too much trust in the browser—let's see where things break.",
    osint: "OSINT & Threat Recon! People leave digital footprints everywhere—let's investigate the clues!",
    crypto: "Cryptography & Hashes! Crack classical ciphers, XOR streams, and learn why strong hashing matters.",
    forensics: "Digital Forensics! Dig through raw bytes, hidden images, magic bytes, and packet captures!",
    terminal: "Linux CLI Essentials! Command the virtual bash shell to uncover dotfiles, permissions, and logs!"
  };

  const lastPicked = {};

  function pickFrom(categoryName, list, vars = {}) {
    if (!list || list.length === 0) return "";
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && lastPicked[categoryName] === idx) {
      idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    }
    lastPicked[categoryName] = idx;
    let out = list[idx];
    Object.keys(vars).forEach(k => {
      out = out.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
    });
    return out;
  }

  /**
   * Build Kuromi portrait markup with subtle/situational expression & mood pill
   */
  function buildKuromiVisual(pose = "subtle", size = 120, extraClass = "") {
    const src = POSE_IMAGES[pose] || POSE_IMAGES.subtle;
    const badge = POSE_BADGE[pose] || "🎀";
    const isBadgeOnly = pose === "badge" || size <= 44;

    return `
      <div class="kuromi-img-wrap kuromi-pose-${pose} ${extraClass}" style="width:${size}px; height:${size}px;">
        <img
          src="${src}"
          alt="Kuromi (${pose})"
          class="kuromi-mascot-img"
          loading="eager"
          draggable="false"
        />
        ${isBadgeOnly ? "" : `<span class="kuromi-pose-pill" aria-hidden="true">${badge}</span>`}
      </div>
    `;
  }

  const KurumiMascot = {
    messages: KUROMI_MESSAGES,

    /**
     * Reusable message selector by category:
     * 'success' | 'wrongFlag' | 'encouragement' | 'hint' | 'challengeStart'
     */
    getMessage: (category, vars = {}) => {
      const bank = KUROMI_MESSAGES[category];
      if (!bank) return "";
      return pickFrom(`msg_${category}`, bank, vars);
    },

    renderSVG: (pose = "subtle", size = 120) => buildKuromiVisual(pose, size),
    renderImage: (pose = "subtle", size = 120) => buildKuromiVisual(pose, size),

    render: (pose = "subtle", options = {}) => {
      const size = options.size || 110;
      const extraClass = options.className || "";
      const bubble = options.speech ? `<div class="kurumi-speech-bubble">${options.speech}</div>` : "";
      return `
        <div class="kurumi-mascot-container ${extraClass}" data-pose="${pose}">
          ${bubble}
          <div class="kurumi-avatar-frame">
            ${buildKuromiVisual(pose, size)}
          </div>
        </div>
      `;
    },

    renderCard: (pose = "subtle", title = "Kuromi", message = "", buttonHtml = "") => {
      return `
        <div class="kurumi-dialogue-card">
          <div class="kurumi-dialogue-avatar">
            ${buildKuromiVisual(pose, 92)}
          </div>
          <div class="kurumi-dialogue-body">
            <div class="kurumi-dialogue-header">
              <span class="kurumi-name-badge">💀 ${title}</span>
              <span class="kurumi-role-tag">CTF Companion</span>
            </div>
            <p class="kurumi-dialogue-text">${message}</p>
            ${buttonHtml ? `<div class="kurumi-dialogue-actions mt-2">${buttonHtml}</div>` : ''}
          </div>
        </div>
      `;
    },

    getRandomTip: () => pickFrom("tips", KUROMI_TIPS),
    getTabPhrase: (tab) => pickFrom(`tab_${tab}`, TAB_PHRASES[tab] || TAB_PHRASES.concept),
    getOpenChallengePhrase: (chal) => KurumiMascot.getMessage("challengeStart", { title: chal ? chal.title : "this challenge" }),
    getVictoryPhrase: (chal) => KurumiMascot.getMessage("success", { title: chal ? chal.title : "Challenge", points: chal ? chal.points : 100 }),
    getWrongFlagPhrase: () => KurumiMascot.getMessage("wrongFlag"),
    getMotivationPhrase: (chal) => KurumiMascot.getMessage("encouragement", { title: chal ? chal.title : "this challenge" }),
    getHintPhrase: (chal) => KurumiMascot.getMessage("hint", { title: chal ? chal.title : "this challenge" }),

    getModuleGreeting: (moduleId) => {
      return MODULE_GREETINGS[moduleId] || "Let's explore this cybersecurity track together!";
    },

    /**
     * Play lightweight reaction animation on Kuromi containers
     * motionType: 'entrance' | 'celebrate' | 'shake' | 'think' | 'hop' | 'wobble' | 'nod'
     */
    react: (motionType = "nod") => {
      const motionMap = {
        hop: "celebrate",
        wobble: "shake",
        nod: "think"
      };
      const normalized = motionMap[motionType] || motionType;
      const cls = `kuromi-anim-${normalized}`;
      const allClasses = [
        "kuromi-anim-entrance",
        "kuromi-anim-celebrate",
        "kuromi-anim-shake",
        "kuromi-anim-think"
      ];

      const targets = [
        document.getElementById("kurumiModalAvatar"),
        document.getElementById("kurumiTriggerAvatar")
      ].filter(Boolean);

      targets.forEach(el => {
        el.classList.remove(...allClasses);
        void el.offsetWidth;
        el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), 900);
      });
    },

    /**
     * Update the in-modal Kuromi companion panel cleanly for a challenge event
     */
    updateModalCompanion: (pose, message, animation = "think", showSparkles = false) => {
      const panel = document.getElementById("kurumiModalCompanion");
      const avatar = document.getElementById("kurumiModalAvatar");
      const text = document.getElementById("kurumiModalText");

      if (avatar) {
        avatar.innerHTML = buildKuromiVisual(pose, 58, showSparkles ? "kuromi-sparkle-burst" : "");
      }
      if (text) {
        text.textContent = message;
      }
      if (panel) {
        panel.setAttribute("data-mood", pose);
      }
      KurumiMascot.react(animation);
    },

    /**
     * Reset floating dock avatar back to subtle default expression
     */
    resetDockExpression: () => {
      const avatarContainer = document.getElementById("kurumiTriggerAvatar");
      if (avatarContainer) {
        avatarContainer.innerHTML = buildKuromiVisual("subtle", 68);
      }
    },

    /**
     * Floating companion controller (bottom-left dock, user-driven)
     */
    initCompanionWidget: () => {
      if (document.getElementById("kurumi-companion-dock")) return;

      const dock = document.createElement("div");
      dock.id = "kurumi-companion-dock";
      dock.className = "kurumi-companion-dock";
      dock.innerHTML = `
        <div class="kurumi-companion-bubble" id="kurumiCompanionBubble" style="display:none;">
          <button class="kurumi-bubble-close" id="kurumiBubbleClose" title="Dismiss speech bubble">✕</button>
          <div class="kurumi-bubble-header">
            <span class="kurumi-bubble-speaker">💀 Kuromi</span>
            <span class="kurumi-bubble-badge" id="kurumiBubbleContext">CTF Companion</span>
          </div>
          <div class="kurumi-bubble-content" id="kurumiBubbleText">Need a hand? Click me anytime for tips, hints, or a quick pep talk!</div>
          <div class="kurumi-bubble-actions">
            <button class="kurumi-bubble-btn" id="kurumiActionGuideMe" type="button">🧭 What's Next?</button>
            <button class="kurumi-bubble-btn" id="kurumiActionTip" type="button">💡 Quick Tip</button>
            <button class="kurumi-bubble-btn" id="kurumiActionMotivate" type="button">💜 Pep Talk</button>
            <button class="kurumi-bubble-btn" id="kurumiActionTools" type="button">🧰 Tools</button>
            <button class="kurumi-bubble-btn" id="kurumiActionTerminal" type="button">💻 Shell</button>
          </div>
        </div>
        <button class="kurumi-companion-trigger" id="kurumiCompanionTrigger" aria-label="Ask Kuromi for cybersecurity guidance" title="Kuromi — Your Interactive CTF Companion">
          <div class="kurumi-trigger-avatar" id="kurumiTriggerAvatar">
            ${buildKuromiVisual("subtle", 68)}
          </div>
          <span class="kurumi-pulse-ring"></span>
        </button>
      `;

      document.body.appendChild(dock);

      const trigger = document.getElementById("kurumiCompanionTrigger");
      const bubble = document.getElementById("kurumiCompanionBubble");
      const bubbleText = document.getElementById("kurumiBubbleText");
      const bubbleContext = document.getElementById("kurumiBubbleContext");
      const closeBtn = document.getElementById("kurumiBubbleClose");
      const avatarContainer = document.getElementById("kurumiTriggerAvatar");

      let isBubbleOpen = false;
      let hideTimer = null;

      const showBubble = (msg, pose = "subtle", autoCloseSeconds = 8, contextTag = "CTF Companion") => {
        if (bubbleText) bubbleText.textContent = msg;
        if (bubbleContext) bubbleContext.textContent = contextTag;
        if (avatarContainer) avatarContainer.innerHTML = buildKuromiVisual(pose, 68);
        if (bubble) bubble.style.display = "block";
        isBubbleOpen = true;

        KurumiMascot.react(pose === "celebrating" ? "celebrate" : (pose === "annoyed" || pose === "surprised" ? "shake" : "think"));

        clearTimeout(hideTimer);
        if (autoCloseSeconds > 0) {
          hideTimer = setTimeout(() => {
            if (bubble) bubble.style.display = "none";
            isBubbleOpen = false;
            KurumiMascot.resetDockExpression();
          }, autoCloseSeconds * 1000);
        }
      };

      if (trigger) {
        trigger.addEventListener("click", () => {
          if (window.SoundEngine) window.SoundEngine.click();
          if (isBubbleOpen) {
            bubble.style.display = "none";
            isBubbleOpen = false;
            clearTimeout(hideTimer);
            KurumiMascot.resetDockExpression();
          } else if (window.App && typeof window.App.getInteractiveGuidance === "function") {
            const guide = window.App.getInteractiveGuidance();
            showBubble(guide.text, guide.pose || "subtle", 11, guide.tag || "Live Guide");
          } else {
            showBubble(KurumiMascot.getRandomTip(), "thoughtful", 9, "Kuromi Tip");
          }
        });
      }

      if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (bubble) bubble.style.display = "none";
          isBubbleOpen = false;
          clearTimeout(hideTimer);
          KurumiMascot.resetDockExpression();
        });
      }

      document.getElementById("kurumiActionGuideMe")?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.SoundEngine) window.SoundEngine.click();
        if (window.App && typeof window.App.getInteractiveGuidance === "function") {
          const guide = window.App.getInteractiveGuidance();
          showBubble(guide.text, guide.pose || "subtle", 12, guide.tag || "Next Step");
        }
      });

      document.getElementById("kurumiActionTip")?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.SoundEngine) window.SoundEngine.click();
        showBubble(KurumiMascot.getRandomTip(), "thoughtful", 9, "Cyber Tip");
      });

      document.getElementById("kurumiActionMotivate")?.addEventListener("click", (e) => {
        e.stopPropagation();
        if (window.SoundEngine) window.SoundEngine.click();
        showBubble(KurumiMascot.getMotivationPhrase(window.App?.activeChallenge), "subtle", 9, "Pep Talk 💜");
      });

      document.getElementById("kurumiActionTools")?.addEventListener("click", (e) => {
        e.stopPropagation();
        document.getElementById("openToolsBtn")?.click();
        showBubble("Opened the Cyber Toolbelt! Decode Base64, Hex, or hashes cleanly.", "detective", 6, "Toolbelt");
      });

      document.getElementById("kurumiActionTerminal")?.addEventListener("click", (e) => {
        e.stopPropagation();
        window.location.hash = "#terminal";
        showBubble("Welcome to the Linux Terminal! Try 'ls -la' or 'motivate' anytime.", "subtle", 7, "Linux Shell");
      });

      window.KurumiMascot.say = showBubble;
    },

    /**
     * Floating Glide Engine — Kuromi flies to icons during guided tour
     */
    initFlightEngine: () => {
      if (document.getElementById("kurumi-floating-guide")) return;

      const guide = document.createElement("div");
      guide.id = "kurumi-floating-guide";
      guide.className = "kurumi-floating-guide";
      guide.style.display = "none";
      guide.innerHTML = `
        <div class="kurumi-flying-avatar-wrap" id="kurumiFlyingAvatarWrap">
          <div class="kurumi-flying-avatar" id="kurumiFlyingAvatar">
            ${buildKuromiVisual("subtle", 72)}
          </div>
          <div class="kurumi-flight-trail"></div>
        </div>
        <div class="kurumi-flying-bubble" id="kurumiFlyingBubble">
          <button class="kurumi-bubble-close" id="kurumiFlyingClose" title="Dismiss guide">✕</button>
          <div class="kurumi-flying-header">
            <span class="kurumi-flying-speaker">💀 Kuromi</span>
            <span class="kurumi-flying-step-badge" id="kurumiFlyingStepBadge">Tour Guide</span>
          </div>
          <div class="kurumi-flying-text" id="kurumiFlyingText">
            Welcome to CyberAcademy!
          </div>
          <div class="kurumi-flying-actions" id="kurumiFlyingActions">
            <button class="btn tiny ghost" id="kurumiFlyingPrevBtn" type="button">← Prev</button>
            <button class="btn tiny primary" id="kurumiFlyingNextBtn" type="button">Next Icon ➔</button>
          </div>
          <div class="kurumi-flying-arrow" id="kurumiFlyingArrow"></div>
        </div>
      `;

      document.body.appendChild(guide);

      document.getElementById("kurumiFlyingClose")?.addEventListener("click", () => {
        KurumiMascot.dismissFlight();
      });

      document.getElementById("kurumiFlyingNextBtn")?.addEventListener("click", () => {
        KurumiMascot.nextTourStep();
      });

      document.getElementById("kurumiFlyingPrevBtn")?.addEventListener("click", () => {
        KurumiMascot.prevTourStep();
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && guide.style.display !== "none") {
          KurumiMascot.dismissFlight();
        }
      });

      window.addEventListener("resize", () => {
        if (KurumiMascot._activeFlightTarget && guide.style.display !== "none") {
          KurumiMascot._positionFlight(KurumiMascot._activeFlightTarget, KurumiMascot._activePlacement);
        }
      });
    },

    _positionFlight: (el, placement = "auto") => {
      const guide = document.getElementById("kurumi-floating-guide");
      const arrow = document.getElementById("kurumiFlyingArrow");
      if (!guide || !el) return;

      const rect = el.getBoundingClientRect();
      const guideWidth = 320;
      const guideHeight = 180;
      const pad = 16;

      let p = placement;
      if (p === "auto") {
        if (rect.top < 160) p = "bottom";
        else if (rect.bottom > window.innerHeight - 200) p = "top";
        else if (rect.left > guideWidth + 40) p = "left";
        else p = "bottom";
      }

      let top = 0;
      let left = 0;
      const targetCenterX = rect.left + rect.width / 2;
      const targetCenterY = rect.top + rect.height / 2;

      if (p === "bottom") {
        top = Math.min(window.innerHeight - guideHeight - pad, rect.bottom + 14);
        left = Math.max(pad, Math.min(window.innerWidth - guideWidth - pad, targetCenterX - guideWidth / 2));
      } else if (p === "top") {
        top = Math.max(pad, rect.top - guideHeight - 14);
        left = Math.max(pad, Math.min(window.innerWidth - guideWidth - pad, targetCenterX - guideWidth / 2));
      } else if (p === "left") {
        top = Math.max(pad, Math.min(window.innerHeight - guideHeight - pad, targetCenterY - guideHeight / 2));
        left = Math.max(pad, rect.left - guideWidth - 14);
      } else {
        top = Math.max(pad, Math.min(window.innerHeight - guideHeight - pad, targetCenterY - guideHeight / 2));
        left = Math.min(window.innerWidth - guideWidth - pad, rect.right + 14);
      }

      guide.style.left = `${left}px`;
      guide.style.top = `${top}px`;
      guide.setAttribute("data-placement", p);

      if (arrow) {
        if (p === "bottom") {
          const arrowOffset = Math.max(20, Math.min(guideWidth - 30, targetCenterX - left));
          arrow.style.left = `${arrowOffset}px`;
          arrow.style.top = `-8px`;
        } else if (p === "top") {
          const arrowOffset = Math.max(20, Math.min(guideWidth - 30, targetCenterX - left));
          arrow.style.left = `${arrowOffset}px`;
          arrow.style.top = `auto`;
          arrow.style.bottom = `-8px`;
        }
      }
    },

    flyTo: (target, options = {}) => {
      KurumiMascot.initFlightEngine();
      const guide = document.getElementById("kurumi-floating-guide");
      const avatar = document.getElementById("kurumiFlyingAvatar");
      const textEl = document.getElementById("kurumiFlyingText");
      const badgeEl = document.getElementById("kurumiFlyingStepBadge");
      const prevBtn = document.getElementById("kurumiFlyingPrevBtn");
      const nextBtn = document.getElementById("kurumiFlyingNextBtn");

      const el = typeof target === "string" ? document.querySelector(target) : target;
      if (!el) return;

      document.querySelectorAll(".kurumi-icon-spotlight").forEach(item => item.classList.remove("kurumi-icon-spotlight"));
      el.classList.add("kurumi-icon-spotlight");
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });

      KurumiMascot._activeFlightTarget = el;
      KurumiMascot._activePlacement = options.placement || "auto";

      const pose = options.pose || "subtle";
      if (avatar) avatar.innerHTML = buildKuromiVisual(pose, 72);
      if (textEl) textEl.innerHTML = options.text || "Check this out!";
      if (badgeEl) badgeEl.textContent = options.badge || "Kuromi Guide";

      if (prevBtn) prevBtn.style.display = options.showPrev ? "inline-block" : "none";
      if (nextBtn) {
        nextBtn.style.display = options.showNext !== false ? "inline-block" : "none";
        nextBtn.textContent = options.actionText || "Next Icon ➔";
      }

      guide.style.display = "flex";
      guide.classList.remove("kurumi-flying-depart");

      setTimeout(() => {
        KurumiMascot._positionFlight(el, KurumiMascot._activePlacement);
        if (window.SoundEngine) window.SoundEngine.click();
      }, 40);
    },

    dismissFlight: () => {
      const guide = document.getElementById("kurumi-floating-guide");
      document.querySelectorAll(".kurumi-icon-spotlight").forEach(item => item.classList.remove("kurumi-icon-spotlight"));
      if (guide) {
        guide.classList.add("kurumi-flying-depart");
        setTimeout(() => {
          guide.style.display = "none";
          guide.classList.remove("kurumi-flying-depart");
        }, 320);
      }
      KurumiMascot._activeTour = null;
      KurumiMascot._activeTourIndex = 0;
      KurumiMascot._activeFlightTarget = null;
    },

    _tours: {
      academy: [
        {
          target: "#brandMascotIcon",
          placement: "bottom",
          pose: "subtle",
          badge: "Step 1 of 6",
          text: "Welcome to <b>CyberAcademy</b>! I'm <b>Kuromi</b>, your CTF companion. Let me show you the main tools!",
          actionText: "Next: Tools ➔"
        },
        {
          target: "#openToolsBtn",
          placement: "bottom",
          pose: "detective",
          badge: "Step 2 of 6",
          text: "Your offline <b>Cyber Toolbelt</b>! Decode Base64, Hex, ROT13, URLs, or compute SHA-256 hashes anytime.",
          actionText: "Next: Linux Shell ➔"
        },
        {
          target: "nav.main-nav a[data-route='terminal']",
          placement: "bottom",
          pose: "thoughtful",
          badge: "Step 3 of 6",
          text: "The <b>Terminal Lab</b>! Practice real Linux commands, inspect hidden dotfiles, and type <code>motivate</code> if you want a boost.",
          actionText: "Next: Course Tracks ➔"
        },
        {
          target: "#homeRoomsPreview",
          placement: "top",
          pose: "mischievous",
          badge: "Step 4 of 6",
          text: "Our <b>6 Course Tracks</b>! Start with Module 1: Fundamentals, or jump straight into Web Security and OSINT!",
          actionText: "Next: Leaderboard ➔"
        },
        {
          target: "nav.main-nav a[data-route='scoreboard']",
          placement: "bottom",
          pose: "encouraging",
          badge: "Step 5 of 6",
          text: "The <b>Class Leaderboard</b>! Earn Learning XP as you solve labs and climb past every rival!",
          actionText: "Next: Portfolio ➔"
        },
        {
          target: "#userHeaderChip",
          placement: "bottom",
          pose: "celebrating",
          badge: "Step 6 of 6",
          text: "Your <b>Student Portfolio</b>! Track earned skill badges and export your progress anytime. Ready to play?",
          actionText: "Let's Go! 🎀"
        }
      ],
      lab: [
        {
          target: ".lesson-tabs",
          placement: "bottom",
          pose: "subtle",
          badge: "Lab Guide 1 of 4",
          text: "Each lab walks through 4 tabs: Concept & Theory, Guided Lab, How to Defend, and Lab Check.",
          actionText: "Next: Hints ➔"
        },
        {
          target: "#chalHintDetails",
          placement: "top",
          pose: "concerned",
          badge: "Lab Guide 2 of 4",
          text: "Stuck? Open this Hint box anytime—I'll give you a nudge without spoiling the flag!",
          actionText: "Next: Sandbox ➔"
        },
        {
          target: "#chalBody",
          placement: "top",
          pose: "detective",
          badge: "Lab Guide 3 of 4",
          text: "This is your interactive sandbox! Test inputs, inspect clues, and uncover the hidden flag token.",
          actionText: "Next: Flag Submit ➔"
        },
        {
          target: "#flagInput",
          placement: "top",
          pose: "mischievous",
          badge: "Lab Guide 4 of 4",
          text: "Once you spot the flag, submit it in <code>flag{...}</code> format to claim your Learning XP!",
          actionText: "Ready! 🏁"
        }
      ]
    },

    startTour: (tourName = "academy") => {
      const tour = KurumiMascot._tours[tourName];
      if (!tour || tour.length === 0) return;
      KurumiMascot._activeTour = tour;
      KurumiMascot._activeTourIndex = 0;
      KurumiMascot._showActiveTourStep();
    },

    _showActiveTourStep: () => {
      const tour = KurumiMascot._activeTour;
      if (!tour) return;
      const idx = KurumiMascot._activeTourIndex;
      const step = tour[idx];

      KurumiMascot.flyTo(step.target, {
        placement: step.placement,
        pose: step.pose,
        badge: step.badge,
        text: step.text,
        actionText: step.actionText,
        showPrev: idx > 0,
        showNext: true
      });
    },

    nextTourStep: () => {
      if (!KurumiMascot._activeTour) {
        KurumiMascot.dismissFlight();
        return;
      }
      KurumiMascot._activeTourIndex++;
      if (KurumiMascot._activeTourIndex >= KurumiMascot._activeTour.length) {
        KurumiMascot.dismissFlight();
        if (window.KurumiMascot.say) {
          window.KurumiMascot.say("Tour complete! Pick any course or lab below and let's begin!", "celebrating", 6, "Ready!");
        }
      } else {
        KurumiMascot._showActiveTourStep();
      }
    },

    prevTourStep: () => {
      if (!KurumiMascot._activeTour || KurumiMascot._activeTourIndex <= 0) return;
      KurumiMascot._activeTourIndex--;
      KurumiMascot._showActiveTourStep();
    }
  };

  window.KurumiMascot = KurumiMascot;
  window.KuromiMascot = KurumiMascot;
})(window);
