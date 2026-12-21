/* ===== NEW HAIR — logique du site ===== */
const BRAND = "NEWHAIR";
const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0 });
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = (id) => PRODUCTS.find((p) => p.id === id);

function ph(p, i = 0, cls = "") {
  const [c1, c2] = p.colors || ["#d9cbb8", "#8b6f55"];
  const a = i % 2 ? c2 : c1, b = i % 2 ? c1 : c2;
  const img = p.images && p.images[i] ? `<img src="${p.images[i]}" alt="${p.name}" loading="lazy">` : "";
  return `<div class="ph ${cls}" style="--c1:${a};--c2:${b}">${img}</div>`;
}
const stars = (p) => p.rating ? `<div class="stars">${"★".repeat(Math.round(p.rating))}<small>(${p.reviews})</small></div>` : "";
function priceHtml(p, extra = 0, from = false) {
  const now = p.price + extra;
  const pre = from && p.extras && p.extras.some((x) => x) ? "À partir de " : "";
  return p.compareAt
    ? `<div class="price"><span class="now sale">${pre}${eur(now)}</span><s>${eur(p.compareAt + extra)}</s></div>`
    : `<div class="price"><span class="now">${pre}${eur(now)}</span></div>`;
}
function badge(p) {
  if (p.soldOut) return `<span class="badge out">Rupture</span>`;
  if (p.compareAt) return `<span class="badge sale">En solde</span>`;
  if (p.isNew) return `<span class="badge new">Nouveau</span>`;
  if (p.bestSeller) return `<span class="badge">Best-seller</span>`;
  return "";
}
function card(p) {
  return `<article class="card">
    <div class="card-visual"><a href="product.html?id=${p.id}" class="card-media">${badge(p)}${ph(p, 0)}${ph(p, 1, "alt")}</a>
    <button class="quick-add" data-add="${p.id}" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Rupture de stock" : p.options ? "Choisir les options" : "Ajouter au panier"}</button></div>
    <div class="card-info">
      <a href="product.html?id=${p.id}" class="card-title">${p.name}</a>
      <div class="card-sub">${p.texture || ""}</div>
      ${priceHtml(p, 0, true)}${stars(p)}
    </div></article>`;
}

/* ---------- Layout commun ---------- */
const ICON = {
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
};
function layout() {
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="announce caps"><div class="announce-track">
    <span>Commandes ouvertes du 5 au 15 de chaque mois</span><span>Nombre de commandes limité · premier arrivé, premier servi</span>
    <span>Livraison Colissimo suivie · France, Europe & international</span><span>Carte bancaire · PayPal · Virement</span></div></div>
  <header class="site">
    <div class="container header-inner">
      <div><button class="burger" aria-label="Menu">${ICON.menu}</button></div>
      <a href="index.html" class="logo" aria-label="NEWHAIR, accueil"><span class="logo-mark">NH.</span><span class="logo-word">NEWHAIR.</span></a>
      <div class="header-icons">
        <a href="collection.html" aria-label="Rechercher">${ICON.search}</a>
        <a href="#" aria-label="Compte">${ICON.user}</a>
        <button class="cart-btn" aria-label="Panier">${ICON.bag}<span class="cart-count">0</span></button>
      </div>
    </div>
    <nav class="main caps"><ul>
      <li><a href="index.html">Accueil</a></li>
      <li><a href="collection.html?c=perruques">Nos perruques</a><ul class="dropdown">
        <li><a href="collection.html?c=perruques&s=virgin">Virgin Hair</a></li><li><a href="collection.html?c=perruques&s=raw">Raw Hair</a></li></ul></li>
      <li><a href="collection.html?c=bundles">Nos bundles</a><ul class="dropdown">
        <li><a href="collection.html?c=bundles&s=virgin">Virgin Hair</a></li><li><a href="collection.html?c=bundles&s=raw">Raw Hair</a></li></ul></li>
      <li><a href="collection.html?c=closures">Closures & Frontals</a></li>
      <li><a href="collection.html?c=accessoires">Accessoires</a></li>
      <li><a href="rendez-vous.html">Services</a><ul class="dropdown">
        <li><a href="rendez-vous.html?s=pose-perruque">Pose & customisation</a></li><li><a href="rendez-vous.html?s=coloration">Coloration</a></li><li><a href="rendez-vous.html">Prendre rendez-vous</a></li></ul></li>
      <li><a href="#contact">Contact</a></li>
    </ul></nav>
  </header>`);

  document.body.insertAdjacentHTML("beforeend", `
  <section class="newsletter"><div class="container">
    <div class="section-head" style="margin:0"><span class="caps">Le cercle NEWHAIR</span><h2>Restons connectées</h2></div>
    <p>-10 % sur votre première commande et un accès en avant-première aux nouvelles collections.</p>
    <form id="nl"><input type="email" required placeholder="Votre adresse e-mail"><button>S'inscrire</button></form>
    <small>En vous inscrivant, vous acceptez de recevoir nos e-mails. Désinscription possible à tout moment.</small>
  </div></section>
  <footer class="site" id="contact"><div class="container">
    <div class="footer-grid">
      <div><div class="logo"><span class="logo-mark">NH.</span><span class="logo-word">NEWHAIR.</span></div>
        <p class="footer-quote">Tissages · Extensions · Beauté capillaire</p>
        <p class="caps" style="font-size:10px;color:var(--gold);margin-bottom:14px">Beauté · Qualité · Durabilité</p>
        <p>Instagram : @newhair<br><a href="https://wa.me/${WHATSAPP}" target="_blank">WhatsApp : +${WHATSAPP}</a></p></div>
      <div><h4>Boutique</h4><ul><li><a href="collection.html?c=perruques">Perruques</a></li><li><a href="collection.html?c=bundles">Bundles</a></li>
        <li><a href="collection.html?c=closures">Closures & Frontals</a></li><li><a href="collection.html?c=accessoires">Accessoires</a></li></ul></div>
      <div><h4>Infos</h4><ul><li><a href="#">Suivre ma commande</a></li><li><a href="#">FAQ</a></li><li><a href="#">Guide d'entretien</a></li><li><a href="#">Contact</a></li></ul></div>
      <div><h4>Légal</h4><ul><li><a href="#">Mentions légales</a></li><li><a href="#">CGV</a></li><li><a href="#">Livraison & retours</a></li><li><a href="#">Confidentialité</a></li></ul></div>
    </div>
    <div class="payments"><span>© ${new Date().getFullYear()} ${BRAND}</span>
      <div class="pay"><span>VISA</span><span>MASTERCARD</span><span>CB</span><span>AMEX</span><span>PAYPAL</span><span>VIREMENT</span></div></div>
  </div></footer>
  <div class="overlay"></div>
  <aside class="drawer" aria-label="Panier">
    <div class="drawer-head"><h3>Panier (<span class="cart-count-text">0</span>)</h3><button class="close" aria-label="Fermer">×</button></div>
    <div class="ship-bar"></div><div class="drawer-body"></div>
    <div class="drawer-foot"></div>
  </aside><div class="toast"></div>`);

  $(".burger").onclick = () => $("nav.main").classList.toggle("open");
  $(".cart-btn").onclick = openCart;
  $(".overlay").onclick = closeCart;
  $(".drawer .close").onclick = closeCart;
  $("#nl").onsubmit = (e) => { e.preventDefault(); e.target.reset(); toast("Merci ! Votre code : BIENVENUE10"); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const p = byId(b.dataset.add);
    if (p.options) { location.href = `product.html?id=${p.id}`; return; }
    addToCart(p.id, {}, 1);
  });
}

/* ---------- Panier (localStorage) ---------- */
const CART_KEY = "newhair_cart";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const saveCart = (c) => { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); };
function unitPrice(p, opts) {
  const len = opts && opts.Longueur;
  const i = p.options && p.options.Longueur ? p.options.Longueur.indexOf(len) : -1;
  return p.price + (i >= 0 && p.extras ? p.extras[i] || 0 : 0);
}
function addToCart(id, opts, qty) {
  const cart = getCart();
  const key = id + JSON.stringify(opts);
  const line = cart.find((l) => l.key === key);
  line ? (line.qty += qty) : cart.push({ key, id, opts, qty });
  saveCart(cart);
  openCart();
}
function renderCart() {
  const cart = getCart();
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + unitPrice(byId(l.id), l.opts) * l.qty, 0);
  $$(".cart-count").forEach((e) => (e.textContent = count));
  $(".cart-count-text").textContent = count;
  const left = FREE_SHIPPING - total;
  $(".ship-bar").innerHTML = (left > 0 ? `Plus que <b>${eur(left)}</b> pour la livraison offerte` : `<b>Félicitations !</b> La livraison est offerte`) +
    `<div class="track"><div class="fill" style="width:${Math.min(100, (total / FREE_SHIPPING) * 100)}%"></div></div>`;
  if (!cart.length) {
    $(".drawer-body").innerHTML = `<div class="empty"><p>Votre panier est vide</p><a class="btn" href="collection.html?c=perruques">Découvrir nos perruques</a></div>`;
    $(".drawer-foot").innerHTML = "";
    return;
  }
  $(".drawer-body").innerHTML = cart.map((l, i) => {
    const p = byId(l.id);
    const opts = Object.entries(l.opts || {}).map(([k, v]) => `${k} : ${v}`).join(" · ");
    return `<div class="line">${ph(p)}<div><h4>${p.name}</h4><div class="opts">${opts || p.texture || ""}</div>
      <div class="qty"><button data-q="${i}" data-d="-1">−</button><span>${l.qty}</span><button data-q="${i}" data-d="1">+</button></div>
      <button class="remove" data-rm="${i}">Retirer</button></div><div>${eur(unitPrice(p, l.opts) * l.qty)}</div></div>`;
  }).join("");
  const ship = total >= FREE_SHIPPING ? 0 : SHIPPING_COST;
  const grand = total + ship;
  const lines = cart.map((l) => {
    const p = byId(l.id);
    const o = Object.values(l.opts || {}).join(", ");
    return `${l.qty} x ${p.name}${o ? " (" + o + ")" : ""} — ${eur(unitPrice(p, l.opts) * l.qty)}`;
  });
  $(".drawer-foot").innerHTML = `<div class="total"><span>Sous-total</span><span>${eur(total)}</span></div>
    <div class="total"><span>Livraison</span><span>${ship ? eur(ship) : "Offerte"}</span></div>
    <div class="total"><span class="caps">Total</span><b>${eur(grand)}</b></div>
    <small>Taxes incluses. Paiement sécurisé par PayPal.</small>
    <button class="btn full" id="checkout">Commander</button>
    <button class="btn full outline" id="wa-order" style="margin-top:8px">Commander via WhatsApp</button>`;
  $("#checkout").onclick = () => checkoutForm(lines, ship, grand);
  $("#wa-order").onclick = () => {
    const msg = `Bonjour ${BRAND} ! Je souhaite commander :\n• ${lines.join("\n• ")}\nLivraison : ${ship ? eur(ship) : "offerte"}\nTotal : ${eur(grand)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  $$("[data-q]").forEach((b) => (b.onclick = () => {
    const c = getCart(); c[b.dataset.q].qty += +b.dataset.d;
    if (c[b.dataset.q].qty < 1) c.splice(b.dataset.q, 1); saveCart(c);
  }));
  $$("[data-rm]").forEach((b) => (b.onclick = () => { const c = getCart(); c.splice(b.dataset.rm, 1); saveCart(c); }));
}

/* ---------- Commande : formulaire (Netlify Forms) + paiement par lien PayPal.me ---------- */
function checkoutForm(lines, ship, grand) {
  const f = (n, label, type = "text", req = true) =>
    `<label class="field"><span>${label}</span><input name="${n}" type="${type}" ${req ? "required" : ""}></label>`;
  $(".drawer-foot").innerHTML = "";
  $(".drawer-body").innerHTML = `<form id="order-form" class="order-form">
    <p class="caps" style="margin:14px 0 4px">Vos coordonnées de livraison</p>
    ${f("nom", "Nom et prénom")}${f("email", "E-mail", "email")}${f("telephone", "Téléphone", "tel")}
    ${f("adresse", "Adresse")}<div class="field-row">${f("code_postal", "Code postal")}${f("ville", "Ville")}</div>
    <label class="field"><span>Note (facultatif)</span><textarea name="note" rows="2"></textarea></label>
    <div class="total" style="margin-top:10px"><span class="caps">Total à payer</span><b>${eur(grand)}</b></div>
    <button class="btn full">Valider et payer avec PayPal</button>
    <button type="button" class="remove" id="back" style="margin:12px auto">← Retour au panier</button>
  </form>`;
  $("#back").onclick = renderCart;
  $("#order-form").onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector(".btn");
    btn.disabled = true; btn.textContent = "Envoi…";
    const ref = "NH-" + Date.now().toString(36).toUpperCase().slice(-6);
    const data = new FormData(e.target);
    data.append("form-name", "commande");
    data.append("reference", ref);
    data.append("articles", lines.join("\n"));
    data.append("livraison", ship ? eur(ship) : "Offerte");
    data.append("total", eur(grand));
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data).toString() });
      if (!r.ok) throw new Error(r.status);
    } catch (err) {
      btn.disabled = false; btn.textContent = "Valider et payer avec PayPal";
      toast("Envoi impossible, réessayez ou commandez via WhatsApp");
      return;
    }
    localStorage.removeItem(CART_KEY);
    const link = `https://paypal.me/${PAYPAL_ME}/${grand.toFixed(2)}EUR`;
    $(".drawer-body").innerHTML = `<div class="empty" style="color:var(--ink)">
      <p class="caps">Commande enregistrée</p>
      <p>Votre référence : <b>${ref}</b><br>Dernière étape : réglez <b>${eur(grand)}</b> avec PayPal.<br>
      <small>Indiquez la référence <b>${ref}</b> dans la note du paiement.</small></p>
      <a class="btn" href="${link}" target="_blank" rel="noopener">Payer ${eur(grand)} avec PayPal</a>
      <p style="margin-top:18px"><small>Vous préférez le virement ? <a style="text-decoration:underline" target="_blank" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Bonjour, je souhaite régler ma commande " + ref + " par virement.")}">Demandez-nous le RIB sur WhatsApp</a>.</small></p></div>`;
    $$(".cart-count").forEach((x) => (x.textContent = 0));
    $(".cart-count-text").textContent = 0;
  };
}
function openCart() { $(".drawer").classList.add("open"); $(".overlay").classList.add("open"); }
function closeCart() { $(".drawer").classList.remove("open"); $(".overlay").classList.remove("open"); }
function toast(msg) { const t = $(".toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }

/* ---------- Pages ---------- */
function pageHome() {
  $("#new-grid").innerHTML = PRODUCTS.filter((p) => p.cat === "perruques")
    .sort((a, b) => !!b.images - !!a.images).slice(0, 8).map(card).join("");
  const lb = $("#lightbox");
  $$(".poster").forEach((b) => (b.onclick = () => { $("img", lb).src = b.dataset.full; $("img", lb).alt = $("img", b).alt; lb.hidden = false; }));
  lb.onclick = (e) => { if (e.target.tagName !== "IMG") lb.hidden = true; };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
  $("#acc-grid").innerHTML = PRODUCTS.filter((p) => p.cat === "accessoires").map(card).join("");
}

function pageCollection() {
  const q = new URLSearchParams(location.search);
  const c = q.get("c"), s = q.get("s");
  const cat = CATEGORIES[c];
  $("#col-title").textContent = cat ? cat.name + (s ? " · " + SUBCATS[s] : "") : "Toute la boutique";
  $("#col-desc").textContent = cat ? cat.desc : "Perruques, bundles, closures et accessoires.";
  document.title = `${$("#col-title").textContent} — ${BRAND}`;
  let sub = s;
  const chips = $("#chips");
  if (cat && ["perruques", "bundles"].includes(c)) {
    chips.innerHTML = [["", "Tout"], ["virgin", "Virgin Hair"], ["raw", "Raw Hair"]]
      .map(([k, n]) => `<button class="chip ${k === (sub || "") ? "active" : ""}" data-s="${k}">${n}</button>`).join("");
    chips.onclick = (e) => { const b = e.target.closest(".chip"); if (!b) return; sub = b.dataset.s;
      $$(".chip", chips).forEach((x) => x.classList.toggle("active", x === b)); draw(); };
  }
  const draw = () => {
    let list = PRODUCTS.filter((p) => (!c || p.cat === c) && (!sub || p.sub === sub));
    const sort = $("#sort").value;
    const sorters = { "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price,
      "az": (a, b) => a.name.localeCompare(b.name), "za": (a, b) => b.name.localeCompare(a.name),
      "best": (a, b) => b.reviews - a.reviews };
    if (sorters[sort]) list = [...list].sort(sorters[sort]);
    $("#count").textContent = `${list.length} produit${list.length > 1 ? "s" : ""}`;
    $("#col-grid").innerHTML = list.map(card).join("") || "<p>Aucun produit.</p>";
  };
  $("#sort").onchange = draw;
  draw();
}

function pageProduct() {
  const p = byId(new URLSearchParams(location.search).get("id")) || PRODUCTS[0];
  document.title = `${p.name} — ${BRAND}`;
  const sel = {};
  let qty = 1;
  const opts = p.options ? Object.entries(p.options).map(([k, vals]) => {
    sel[k] = vals[0];
    return `<div class="option"><label class="caps">${k} : <span data-lbl="${k}">${vals[0]}</span></label>
      <div class="swatches">${vals.map((v, i) => `<button class="swatch ${i ? "" : "active"}" data-k="${k}" data-v="${v}">${v}</button>`).join("")}</div></div>`;
  }).join("") : "";
  $("#crumb").innerHTML = `<a href="index.html">Accueil</a> / <a href="collection.html?c=${p.cat}">${CATEGORIES[p.cat].name}</a> / ${p.name}`;
  const shots = p.images ? p.images.map((_, i) => i) : [0, 1];
  $("#pdp").innerHTML = `
    <div class="gallery"><div class="thumbs">${shots.map((i) => ph(p, i, i ? "" : "active")).join("")}</div>
      <div class="main-img">${badge(p)}${ph(p, 0)}</div></div>
    <div class="pdp-info">
      <span class="caps" style="color:var(--gold)">${CATEGORIES[p.cat].name}${p.sub ? " · " + SUBCATS[p.sub] : ""}</span>
      <h1>${p.name}</h1><div class="card-sub">${p.texture || ""}</div>
      <div id="pdp-price"></div>${stars(p)}
      <div class="installments" id="inst"></div>
      ${opts}
      <div class="stock ${p.soldOut ? "out" : ""}">${p.soldOut ? "Rupture de stock — réassort prochainement" : "Confectionnée avec soin · envoi Colissimo suivi"}</div>
      <div class="pdp-actions">
        <div class="qty"><button id="qm">−</button><span id="qv">1</span><button id="qp">+</button></div>
        <button class="btn" id="add" ${p.soldOut ? "disabled" : ""}>${p.soldOut ? "Rupture de stock" : "Ajouter au panier"}</button>
      </div>
      <div class="accordion">
        <div class="acc open"><button>Description</button><div class="acc-body"><div>
          ${p.cat === "accessoires" ? `${p.name} : ${p.texture}. Formule pensée pour les lace wigs, testée dans notre atelier.` :
          `${p.name} est confectionnée à la main à partir de cheveux 100 % humains ${p.sub === "raw" ? "raw, non traités, issus d'un seul donneur" : "vierges, cuticules alignées"}. Lace HD ultra-fine qui se fond sur toutes les carnations.`}
        </div></div></div>
        ${p.cat !== "accessoires" ? `<div class="acc"><button>Caractéristiques</button><div class="acc-body"><div><ul>
          <li>Texture : ${p.texture}</li><li>Cheveux 100 % humains ${p.sub === "raw" ? "raw" : "vierges"}</li>
          <li>Peut être lissée, bouclée et colorée</li><li>Bonnet respirant ajustable + élastique</li><li>Durée de vie : 1 à 3 ans selon l'entretien</li></ul></div></div></div>` : ""}
        <div class="acc"><button>Nos conseils d'entretien</button><div class="acc-body"><div><ul>
          <li><b>Lavage doux :</b> shampooing adapté aux cheveux et perruques, à l'eau tiède. Évitez les lavages trop fréquents.</li>
          <li><b>Hydratation :</b> soin sans rinçage sur les longueurs et les pointes.</li>
          <li><b>Démêlage :</b> peigne à dents larges, en commençant par les pointes.</li>
          <li><b>Chaleur modérée :</b> protecteur thermique avant fer à lisser ou à boucler.</li>
          <li><b>Protection :</b> bonnet en satin ou en soie la nuit.</li>
          <li><b>Rangement :</b> sur un support pour garder sa forme.</li></ul></div></div></div>
        <div class="acc"><button>Paiement & expédition</button><div class="acc-body"><div><ul>
          <li><b>Paiement :</b> carte bancaire (Visa, Mastercard, American Express), PayPal ou virement. Commande validée dès réception du paiement.</li>
          <li><b>France :</b> Colissimo, Lettre suivie et avec signature, 24 à 72 h en métropole.</li>
          <li><b>Europe :</b> Colissimo International et Lettre suivie, 5 à 10 jours.</li>
          <li><b>Hors Europe :</b> Colissimo International, 7 à 14 jours ouvrés.</li>
          <li>Un numéro de suivi vous est envoyé par e-mail dès l'expédition.</li></ul></div></div></div>
      </div>
    </div>`;
  const refresh = () => {
    const u = unitPrice(p, sel);
    $("#pdp-price").innerHTML = priceHtml(p, u - p.price);
    $("#inst").innerHTML = `Paiement par <b>carte bancaire</b>, <b>PayPal</b> ou <b>virement</b>. Votre commande est validée dès réception du paiement.`;
  };
  $$(".swatch").forEach((b) => (b.onclick = () => {
    sel[b.dataset.k] = b.dataset.v;
    $$(`.swatch[data-k="${b.dataset.k}"]`).forEach((x) => x.classList.toggle("active", x === b));
    $(`[data-lbl="${b.dataset.k}"]`).textContent = b.dataset.v;
    refresh();
  }));
  $$(".thumbs .ph").forEach((t, i) => (t.onclick = () => {
    $$(".thumbs .ph").forEach((x) => x.classList.toggle("active", x === t));
    $(".main-img .ph").outerHTML = ph(p, shots[i]);
  }));
  $$(".acc button").forEach((b) => (b.onclick = () => b.parentElement.classList.toggle("open")));
  $("#qm").onclick = () => { qty = Math.max(1, qty - 1); $("#qv").textContent = qty; };
  $("#qp").onclick = () => { qty++; $("#qv").textContent = qty; };
  $("#add").onclick = () => addToCart(p.id, { ...sel }, qty);
  refresh();
  $("#related").innerHTML = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4).map(card).join("");
}

/* ---------- Réservation (Cal.com) ---------- */
function pageBooking() {
  const pre = new URLSearchParams(location.search).get("s");
  let current = SERVICES.find((s) => s.slug === pre) || SERVICES[0];
  $("#services").innerHTML = SERVICES.map((s) => `
    <button class="service" data-slug="${s.slug}">
      <span class="service-top"><b>${s.name}</b><span>${s.price ? eur(s.price) : "Offert"}</span></span>
      <span class="service-desc">${s.desc}</span><span class="caps service-dur">${s.duration}</span>
    </button>`).join("");
  const show = () => {
    $$(".service").forEach((b) => b.classList.toggle("active", b.dataset.slug === current.slug));
    const box = $("#cal-box");
    if (!CAL_USERNAME) {
      const msg = encodeURIComponent(`Bonjour ${BRAND} ! Je souhaite réserver : ${current.name}. Mes disponibilités : `);
      box.innerHTML = `<div class="cal-empty"><p class="caps">${current.name} · ${current.duration}</p>
        <p>Réservez votre créneau directement avec nous sur WhatsApp.</p>
        <a class="btn" target="_blank" href="https://wa.me/${WHATSAPP}?text=${msg}">Réserver via WhatsApp</a></div>`;
      return;
    }
    box.innerHTML = `<iframe title="Calendrier de réservation" src="https://cal.com/${CAL_USERNAME}/${current.slug}?embed=true&layout=month_view&theme=dark"></iframe>`;
  };
  $("#services").onclick = (e) => {
    const b = e.target.closest(".service"); if (!b) return;
    current = SERVICES.find((s) => s.slug === b.dataset.slug); show();
    if (innerWidth < 1000) $("#cal-box").scrollIntoView({ behavior: "smooth" });
  };
  show();
}

document.addEventListener("DOMContentLoaded", () => {
  layout();
  renderCart();
  const page = document.body.dataset.page;
  ({ home: pageHome, collection: pageCollection, product: pageProduct, booking: pageBooking })[page]?.();
});
