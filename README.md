# CyberAcademy — Interactive Cybersecurity Learning Platform
**Official Mascot & Punk-Rock Mentor: Kuromi (Sanrio / *My Melody & Kuromi*)**

A beginner-friendly, browser-based **Cybersecurity Educational Platform & Hands-on Academy** designed to teach offensive security concepts and defensive software engineering through structured courses, guided lessons, simulated sandbox labs, and **Kuromi** as your interactive companion.

---

## 💀 Official Mascot & Companion: Kuromi

**CyberAcademy** is themed end-to-end around **Kuromi** from Sanrio (*Onegai My Melody* & Netflix's *My Melody & Kuromi*): a cheeky, ambitious, punk-rock rebel on the outside who secretly cares deeply, keeps meticulous notes in her black diary, and cheers you on through every tough CTF challenge.

### 1. Visual Palette & Dual Kuromi Modes
- **Dark Mode — Kuromi Midnight Punk**: Charcoal jester black (`#0d0a14`, `#1b152a`) paired with pastel lavender (`#d4befc`) and skull pink (`#f472b6`).
- **Light Mode — Kuromi Pastel Lavender**: Soft lilac/lavender canvas (`#ede4fc`, `#f4eefc`) inspired directly by the Kuromi mascot artwork, paired with crisp white cards, charcoal text (`#181126`), and vibrant pink/violet accents (`#d93b88`, `#6d28d9`).
- **Unified Kuromi Portraits** (all sharing the charcoal-black hood, pastel-pink skull/pom-poms, and `#CEB8F0` lavender backdrop):
  - [kuromi-subtle.png](assets/kuromi-subtle.png) — Subtle smiling, blushing & waving default expression.
  - [kuromi-happy.png](assets/kuromi-happy.png) — Overjoyed cheering expression (`^ ^` laugh) for correct flag celebrations.
  - [kuromi-wink.png](assets/kuromi-wink.png) — Mischievous winking expression for challenge starts.
  - [kuromi-shh.png](assets/kuromi-shh.png) — Secretive "shhh!" expression (recolored from purple to charcoal-black to match the unified palette) for hints & detective mode.
  - [kuromi-sit.png](assets/kuromi-sit.png) — Sitting wide-eyed pouting/concerned expression for wrong flags & struggling support.
  - [kuromi-badge.png](assets/kuromi-badge.png) — Header brand crest portrait.

### 2. Dynamic Appearances & Personality Hooks
Kuromi stays active across the entire learning loop with rotating, personality-rich phrases:
- **Platform & CTF Introductions**: Hero welcome card, floating companion greeting, and an interactive 6-stop guided platform tour.
- **Challenge Opening**: Fresh Kuromi greeting every time a lab dialog opens.
- **Ongoing Mid-Challenge Chatter**: Varied phrases across the 4 lesson tabs (`Concept`, `Guided Lab`, `Defense`, `Lab Check`), live `flag{...}` typing reactions, hint reactions, and periodic ambient quips.
- **Struggle & Motivation System**: Tracks missed flag attempts and delivers rotating tough-love-yet-caring motivational boosts, plus a dedicated **🔥 Motivate Me** button in both the floating dock and challenge modal, and a `motivate` / `kuromi` command in the Linux terminal.
- **Victory Celebrations**: Confetti in Kuromi's lavender-pink palette, hop animations, and celebratory diary-log phrases when a correct flag is verified.

---

## 📚 Structured Courses & Curriculum

| Module / Course | Topic Focus | Hands-on Labs Covered |
| :--- | :--- | :--- |
| **Module 1: Cyber Fundamentals** | Core security methodology & web architecture | Flag Anatomy, Base64 Encoding vs. Encryption, Inspecting DOM Comments, Reading HTTP Headers |
| **Module 2: Web Application Security** | OWASP Top 10 vulnerabilities & client-side trust | Client-Side Password Checks, LocalStorage Tampering, `robots.txt` Directory Recon, SQL Injection Login Bypass, JWT `alg: "none"` Attacks |
| **Module 3: OSINT & Threat Recon** | Gathering open-source intelligence | Landmark Geographic Triangulation, Git Commit History Auditing, Social Media Footprints & Security Questions, DNS TXT Records |
| **Module 4: Cryptography & Hashes** | Classical ciphers, bitwise math & data integrity | Caesar & ROT13, Vigenère Polyalphabetic Ciphers, Single-Byte XOR Streams, Password Hash Dictionary Attacks |
| **Module 5: Digital Forensics** | Incident investigation & artifact analysis | Extracting Printable Strings (`strings`), Steganography Contrast Analysis, Repairing PNG Magic Bytes, Sniffing Cleartext Traffic |
| **Module 6: Linux CLI Essentials** | Command line system administration | Uncovering Hidden Dotfiles (`ls -la`), Managing File Permissions (`chmod`), Log Investigation with Pattern Matching (`grep`), plus `motivate` |

---

## 🚀 How to Run the Platform

### Method 1: Direct Double Click
Double-click `index.html` to open it immediately in any modern web browser.

### Method 2: Local Web Server
```powershell
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## 📁 Code Organization

```
ctf/
├── index.html            # Main Single-Page Educational Application
├── README.md             # Documentation & Course Guide
├── assets/
│   ├── kuromi-subtle.png # Subtle smiling Kuromi default portrait
│   ├── kuromi-happy.png  # Joyful cheering Kuromi portrait (victories)
│   ├── kuromi-wink.png   # Mischievous winking Kuromi portrait (challenge start)
│   ├── kuromi-shh.png    # Secretive "shhh!" Kuromi portrait (hints/detective)
│   ├── kuromi-sit.png    # Thoughtful/concerned/annoyed sitting Kuromi portrait
│   └── kuromi-badge.png  # Cropped navbar crest portrait
├── css/
│   └── style.css         # Kuromi punk-lavender dark & light themes, mascot & modal styles
└── js/
    ├── app.js            # State management, router, lesson tabs controller, XP engine, Kuromi hooks
    ├── mascot.js         # Kuromi mascot engine (portraits, phrase banks, floating dock, tour)
    ├── challenges.js     # 24 guided lessons with concepts, real-world context, sandboxes, and defense rules
    ├── terminal.js       # In-browser virtual Linux CLI terminal engine (with motivate/kuromi command)
    ├── tools.js          # Offline Cyber Toolbelt (Base64, Hex, ROT13, URL, Hashes, Format Identifier)
    └── audio.js          # Synthesized Web Audio API sound effects
```
