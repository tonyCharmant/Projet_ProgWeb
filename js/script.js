/* ===== 1. Typing effect (badge pill) ===== */
const roles = ["Computer Engineering Student @ IIT", "Passionné de Cybersécurité", "Reverse Engineer", "Cloud & Virtualization"];
const typedEl = document.getElementById("typed");
if (typedEl) {
  let ri = 0, ci = 0, deleting = false;
  (function type() {
    const word = roles[ri];
    typedEl.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(type, 70); }
    else if (!deleting) { deleting = true; setTimeout(type, 1600); }
    else if (ci > 0) { ci--; setTimeout(type, 35); }
    else { deleting = false; ri = (ri + 1) % roles.length; setTimeout(type, 400); }
  })();
}

/* ===== 2. Lien de navigation actif ===== */
document.querySelectorAll(".main-nav a").forEach(a => {
  if (new URL(a.href, location.href).pathname === location.pathname) {
    a.classList.add("active");
  }
});

/* ===== 3. Menu Hamburger (Mobile) ===== */
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
    navToggle.textContent = mainNav.classList.contains("open") ? "✕" : "☰";
  });
}

/* ===== 4. QUIZ - Logique JavaScript ===== */
const ANSWERS = { q1:1, q2:2, q3:0, q4:1, q5:2, q6:1, q7:0, q8:1, q9:2, q10:2, q11:2, q12:0 };
const CORRECT = {
  q1: "Un espace mémoire nommé pour stocker une donnée", q2: "Le point-virgule (;)", q3: "Le processeur (CPU)",
  q4: "Gérer les ressources matérielles et logicielles de l'ordinateur", q5: "Structured Query Language",
  q6: "127.0.0.1", q7: "Une pile (Stack)", q8: "200 OK", q9: "8 bits", q10: "O(log n)",
  q11: "git commit", q12: "DDoS (Déni de service distribué)"
};
const QUESTIONS = {
  q1: "Qu'est-ce qu'une variable en programmation ?", q2: "En langage C, quel caractère termine une instruction ?",
  q3: "Quel composant est le 'cerveau' de l'ordinateur ?", q4: "Quel est le rôle principal d'un OS ?",
  q5: "Que signifie l'acronyme SQL ?", q6: "Quelle adresse IP est utilisée pour localhost ?",
  q7: "Quelle structure de données suit le principe LIFO ?", q8: "Quel code HTTP indique un succès ?",
  q9: "Combien de bits y a-t-il dans un octet ?", q10: "Complexité temporelle d'une recherche binaire ?",
  q11: "Quelle commande Git enregistre les modifications locales ?", q12: "Quelle attaque inonde un serveur de requêtes ?"
};

const quizForm = document.getElementById("quiz-form");
if (quizForm) {
  quizForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(quizForm);
    let score = 0, unanswered = 0;
    const keys = Object.keys(ANSWERS);
    keys.forEach(k => { if (!data.has(k)) unanswered++; });
    if (unanswered > 0) { alert(`⚠️ Tu as ${unanswered} question(s) sans réponse.`); return; }
    keys.forEach(k => { if (parseInt(data.get(k)) === ANSWERS[k]) score++; });
    const box = document.getElementById("quiz-result");
    const pct = Math.round((score / keys.length) * 100);
    const msg = pct >= 80 ? "🏆 Excellent !" : pct >= 50 ? "👍 Bien joué !" : "💪 Continue à réviser !";
    box.innerHTML = `<p class="score">${msg} — Ta note : ${score} / ${keys.length} (${pct}%)</p>
      <h4 style="margin-top:1rem;color:#CFE9F5">✅ Réponses correctes :</h4>
      <ol>${keys.map(k => `<li>${QUESTIONS[k]} → <b>${CORRECT[k]}</b></li>`).join("")}</ol>`;
    box.style.display = "block";
    box.scrollIntoView({ behavior: "smooth" });
  });
}

/* ===== 5. Contact - Envoi via mailto ===== */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const n = document.getElementById("name").value.trim();
    const em = document.getElementById("email").value.trim();
    const m = document.getElementById("message").value.trim();
    window.location.href = `mailto:egerimanatonycharmant@gmail.com?subject=Message de ${n}&body=${encodeURIComponent(m + "\n\n— " + n + " <" + em + ">")}`;
  });
}

/* ===== 6. Animation dynamique des barres de compétences ===== */
const skillBars = document.querySelectorAll('.bar i');
if (skillBars.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.getAttribute('data-width');
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  skillBars.forEach(bar => observer.observe(bar));
}

/* ===== 8. Cartes réactives : tilt 3D + spotlight ===== */
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -7;
    const ry = ((x / r.width) - 0.5) * 7;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ===== 9. Révélation au scroll (.reveal) ===== */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
}