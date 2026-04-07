import { useEffect, useRef, useState } from "react";

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const FadeUp = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
};

const ACCENT = "#a3e635";

/* ── SVG illustrations (no external URLs) ─────────────────── */
const HeroIllustration = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420"
    style={{ width: "100%", height: "50vh", display: "block" }}
    preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="hg" cx="75%" cy="50%" r="65%">
        <stop offset="0%" stopColor="#1a2e10"/>
        <stop offset="100%" stopColor="#09090b"/>
      </radialGradient>
    </defs>
    <rect width="900" height="420" fill="url(#hg)"/>
    {/* plate shadow */}
    <ellipse cx="640" cy="330" rx="220" ry="18" fill="#050507" opacity="0.7"/>
    <ellipse cx="640" cy="318" rx="200" ry="13" fill="#1c1c26"/>
    {/* nigiri 1 salmon */}
    <ellipse cx="510" cy="282" rx="58" ry="26" fill="#ede0c4"/>
    <ellipse cx="510" cy="266" rx="52" ry="20" fill="#e05050" opacity="0.9"/>
    {/* nigiri 2 tuna */}
    <ellipse cx="640" cy="275" rx="58" ry="26" fill="#ede0c4"/>
    <ellipse cx="640" cy="259" rx="52" ry="20" fill="#fa8c50" opacity="0.9"/>
    {/* nigiri 3 maguro */}
    <ellipse cx="770" cy="282" rx="58" ry="26" fill="#ede0c4"/>
    <ellipse cx="770" cy="266" rx="52" ry="20" fill="#c0392b" opacity="0.88"/>
    {/* wasabi */}
    <ellipse cx="468" cy="306" rx="24" ry="12" fill="#a3e635" opacity="0.78" transform="rotate(-15 468 306)"/>
    {/* ginger */}
    <ellipse cx="815" cy="300" rx="20" ry="10" fill="#f4c5a0" opacity="0.65" transform="rotate(12 815 300)"/>
    {/* chopsticks */}
    <rect x="572" y="192" width="6" height="132" rx="3" fill="#c8a96e" transform="rotate(12 575 258)"/>
    <rect x="589" y="192" width="6" height="132" rx="3" fill="#9e7840" transform="rotate(15 592 258)"/>
    {/* shiso leaves */}
    <ellipse cx="486" cy="262" rx="24" ry="13" fill="#2d6a1e" opacity="0.82" transform="rotate(-25 486 262)"/>
    <ellipse cx="808" cy="286" rx="19" ry="11" fill="#2d6a1e" opacity="0.7" transform="rotate(22 808 286)"/>
    {/* yuzu dots */}
    <circle cx="555" cy="355" r="4" fill="#a3e635" opacity="0.4"/>
    <circle cx="642" cy="352" r="3" fill="#a3e635" opacity="0.3"/>
    <circle cx="726" cy="357" r="4" fill="#a3e635" opacity="0.4"/>
    {/* subtle grid lines */}
    <line x1="0" y1="420" x2="900" y2="420" stroke="#a3e635" strokeWidth="0.5" opacity="0.12"/>
  </svg>
);

const DishSVG = ({ type }) => {
  const views = {
    gunkan: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" style={{ width: "100%", height: 240, display: "block" }}>
        <rect width="400" height="280" fill="#170d1f"/>
        <ellipse cx="200" cy="240" rx="120" ry="14" fill="#050507" opacity="0.5"/>
        <rect x="120" y="155" width="160" height="52" rx="10" fill="#ede0c4"/>
        <ellipse cx="200" cy="157" rx="68" ry="22" fill="#1a1a26"/>
        <ellipse cx="200" cy="149" rx="62" ry="18" fill="#e05050" opacity="0.88"/>
        <circle cx="166" cy="148" r="9" fill="#f97316" opacity="0.9"/>
        <circle cx="200" cy="144" r="9" fill="#f97316" opacity="0.9"/>
        <circle cx="234" cy="148" r="9" fill="#f97316" opacity="0.9"/>
        <circle cx="166" cy="148" r="4" fill="#111" opacity="0.6"/>
        <circle cx="200" cy="144" r="4" fill="#111" opacity="0.6"/>
        <circle cx="234" cy="148" r="4" fill="#111" opacity="0.6"/>
        <ellipse cx="148" cy="183" rx="18" ry="9" fill="#a3e635" opacity="0.7" transform="rotate(-20 148 183)"/>
        <ellipse cx="258" cy="178" rx="15" ry="8" fill="#a3e635" opacity="0.5" transform="rotate(15 258 178)"/>
      </svg>
    ),
    nigiri: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" style={{ width: "100%", height: 240, display: "block" }}>
        <rect width="400" height="280" fill="#1a0d10"/>
        <ellipse cx="200" cy="240" rx="130" ry="13" fill="#050507" opacity="0.5"/>
        <ellipse cx="135" cy="175" rx="55" ry="26" fill="#ede0c4"/>
        <ellipse cx="135" cy="160" rx="50" ry="20" fill="#e05050" opacity="0.9"/>
        <ellipse cx="265" cy="175" rx="55" ry="26" fill="#ede0c4"/>
        <ellipse cx="265" cy="160" rx="50" ry="20" fill="#fa8c50" opacity="0.9"/>
        <ellipse cx="100" cy="200" rx="18" ry="9" fill="#a3e635" opacity="0.72" transform="rotate(-15 100 200)"/>
        <ellipse cx="310" cy="196" rx="15" ry="8" fill="#f4c5a0" opacity="0.6" transform="rotate(10 310 196)"/>
        <rect x="185" y="140" width="5" height="80" rx="2" fill="#c8a96e" transform="rotate(8 187 180)"/>
        <rect x="196" y="140" width="5" height="80" rx="2" fill="#9e7840" transform="rotate(11 198 180)"/>
      </svg>
    ),
    roll: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" style={{ width: "100%", height: 240, display: "block" }}>
        <rect width="400" height="280" fill="#0d1a10"/>
        <ellipse cx="200" cy="245" rx="82" ry="12" fill="#050507" opacity="0.5"/>
        {/* slice 1 */}
        <ellipse cx="140" cy="170" rx="60" ry="60" fill="#1a1a26"/>
        <ellipse cx="140" cy="170" rx="50" ry="50" fill="#ede0c4"/>
        <ellipse cx="140" cy="170" rx="36" ry="36" fill="#2d4a22"/>
        <ellipse cx="140" cy="170" rx="22" ry="22" fill="#fa8c50" opacity="0.88"/>
        <ellipse cx="140" cy="170" rx="10" ry="10" fill="#a3e635" opacity="0.9"/>
        {/* slice 2 */}
        <ellipse cx="264" cy="170" rx="60" ry="60" fill="#1a1a26"/>
        <ellipse cx="264" cy="170" rx="50" ry="50" fill="#ede0c4"/>
        <ellipse cx="264" cy="170" rx="36" ry="36" fill="#2d4a22"/>
        <ellipse cx="264" cy="170" rx="22" ry="22" fill="#e05050" opacity="0.85"/>
        <ellipse cx="264" cy="170" rx="10" ry="10" fill="#a3e635" opacity="0.9"/>
        <ellipse cx="88" cy="210" rx="18" ry="9" fill="#a3e635" opacity="0.65" transform="rotate(-20 88 210)"/>
      </svg>
    ),
    sashimi: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" style={{ width: "100%", height: 240, display: "block" }}>
        <rect width="400" height="280" fill="#1a100d"/>
        <ellipse cx="200" cy="245" rx="145" ry="13" fill="#050507" opacity="0.5"/>
        <rect x="72" y="148" width="62" height="26" rx="7" fill="#fa8072" opacity="0.9" transform="rotate(-8 103 161)"/>
        <rect x="122" y="155" width="62" height="26" rx="7" fill="#e05050" opacity="0.88" transform="rotate(-3 153 168)"/>
        <rect x="174" y="150" width="62" height="26" rx="7" fill="#fa8c50" opacity="0.9" transform="rotate(3 205 163)"/>
        <rect x="226" y="155" width="62" height="26" rx="7" fill="#fa8072" opacity="0.82" transform="rotate(8 257 168)"/>
        <ellipse cx="82" cy="195" rx="20" ry="9" fill="#a3e635" opacity="0.72" transform="rotate(-22 82 195)"/>
        <ellipse cx="330" cy="190" rx="20" ry="9" fill="#a3e635" opacity="0.65" transform="rotate(18 330 190)"/>
        <ellipse cx="200" cy="210" rx="30" ry="10" fill="#2d6a1e" opacity="0.55" transform="rotate(-5 200 210)"/>
        <circle cx="160" cy="220" r="4" fill="#f4c5a0" opacity="0.5"/>
        <circle cx="240" cy="217" r="4" fill="#f4c5a0" opacity="0.5"/>
      </svg>
    ),
  };
  return views[type] || null;
};

const dishes = [
  { name: "Ovas / Gunkan", desc: "Gunkan maki coronado con ovas de tobiko y crema de queso ahumado.", type: "gunkan" },
  { name: "Nigiri Premium", desc: "Nigiri de atún rojo y salmón atlántico sobre arroz de sushi de grano corto.", type: "nigiri" },
  { name: "Roll Especial", desc: "Uramaki con langostino tempura, palta y reducción de anguila.", type: "roll" },
  { name: "Sashimi Cortes", desc: "Selección de cortes del día: salmón, atún y reineta en láminas perfectas.", type: "sashimi" },
];

const stats = [
  { value: "+8", label: "Años de trayectoria" },
  { value: "+40", label: "Piezas en carta" },
  { value: "2", label: "Sucursales en Santiago" },
  { value: "★ 4.8", label: "Calificación promedio" },
];

export default function YuzuSushi() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full overflow-x-hidden" style={{ background: "#09090b", color: "#f4f4f5", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #a3e635; color: #09090b; }
        .accent-btn { background:#a3e635; color:#09090b; font-family:'Plus Jakarta Sans',sans-serif; font-weight:600; border:none; cursor:pointer; transition:background 0.2s,transform 0.15s; }
        .accent-btn:hover { background:#84cc16; transform:translateY(-1px); }
        .outline-btn { background:transparent; color:#a3e635; border:1.5px solid #a3e635; font-family:'Plus Jakarta Sans',sans-serif; font-weight:600; cursor:pointer; transition:background 0.2s,color 0.2s; }
        .outline-btn:hover { background:#a3e635; color:#09090b; }
        .dish-card { position:relative; overflow:hidden; border-radius:16px; }
        .dish-card svg { transition:transform 0.5s ease; display:block; }
        .dish-card:hover svg { transform:scale(1.04); }
        .dish-overlay { position:absolute; bottom:0; left:0; right:0; background:linear-gradient(to top,rgba(9,9,11,0.95) 0%,rgba(9,9,11,0.35) 70%,transparent 100%); padding:1.5rem 1.25rem 1.25rem; }
        .nav-link { cursor:pointer; font-size:14px; font-weight:500; color:#a1a1aa; transition:color 0.2s; }
        .nav-link:hover { color:#a3e635; }
        .stat-card { background:#18181b; border:1px solid #27272a; border-radius:14px; padding:1.25rem; text-align:center; }
        .mobile-menu { position:fixed; top:64px; left:0; right:0; bottom:0; background:rgba(9,9,11,0.97); z-index:40; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2rem; }
        .mobile-nav-link { font-size:1.5rem; font-weight:600; color:#f4f4f5; cursor:pointer; transition:color 0.2s; }
        .mobile-nav-link:hover { color:#a3e635; }
        @media(min-width:768px){ .hero-h{ height:72vh !important; } }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:50, background:"rgba(9,9,11,0.88)", backdropFilter:"blur(12px)", borderBottom:"1px solid #27272a", height:64, display:"flex", alignItems:"center" }}>
        <div style={{ maxWidth:1200, width:"100%", margin:"0 auto", padding:"0 1.25rem", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.3rem", fontWeight:700, letterSpacing:"0.04em" }}>
            YUZU <span style={{ color:ACCENT }}>SUSHI</span>
          </span>
          <div className="hidden md:flex" style={{ gap:"2rem", alignItems:"center" }}>
            {["menu","eventos","ubicaciones"].map(s => (
              <span key={s} className="nav-link" onClick={() => scrollTo(s)} style={{ textTransform:"capitalize" }}>{s.charAt(0).toUpperCase()+s.slice(1)}</span>
            ))}
            <button className="accent-btn" onClick={() => scrollTo("delivery")} style={{ padding:"8px 20px", borderRadius:8, fontSize:14 }}>Pedir Delivery</button>
          </div>
          <button onClick={() => setMenuOpen(o => !o)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", gap:5 }} className="md:hidden" aria-label="Menú">
            {[0,1,2].map(i => (
              <span key={i} style={{ display:"block", width:24, height:2, background:menuOpen&&i===1?"transparent":ACCENT, borderRadius:2,
                transform:menuOpen?(i===0?"rotate(45deg) translate(5px,5px)":i===2?"rotate(-45deg) translate(5px,-5px)":""):"", transition:"transform 0.2s" }} />
            ))}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu">
            {["menu","eventos","ubicaciones"].map(s => (
              <span key={s} className="mobile-nav-link" onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase()+s.slice(1)}</span>
            ))}
            <button className="accent-btn" style={{ padding:"14px 40px", borderRadius:12, fontSize:"1.1rem" }} onClick={() => scrollTo("delivery")}>Pedir Delivery</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section style={{ paddingTop:64 }}>
        <div style={{ position:"relative", width:"100%" }}>
          <div style={{ width:"100%", height:"50vh", overflow:"hidden" }} className="hero-h">
            <HeroIllustration />
          </div>
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.25) 100%)", display:"flex", alignItems:"center" }}>
            <div style={{ maxWidth:1200, width:"100%", margin:"0 auto", padding:"0 1.25rem" }}>
              <div style={{ maxWidth:560 }}>
                <span style={{ fontSize:"0.75rem", fontWeight:600, letterSpacing:"0.2em", color:ACCENT, textTransform:"uppercase" }}>
                  Fusión Japonesa · Santiago, Chile
                </span>
                <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,5vw,3.25rem)", fontWeight:900, lineHeight:1.1, color:"#f4f4f5", marginTop:"0.75rem" }}>
                  YUZU SUSHI:<br/>
                  <span style={{ color:ACCENT }}>El Sabor del Pacífico</span><br/>
                  en cada corte.
                </h1>
                <p style={{ fontSize:"clamp(0.9rem,2vw,1.05rem)", color:"#d4d4d8", marginTop:"1rem", lineHeight:1.7, maxWidth:440 }}>
                  Fusión de técnica japonesa y frescura local en el corazón de Santiago.
                </p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem", marginTop:"1.5rem" }}>
                  <button id="delivery" className="accent-btn" style={{ padding:"16px 32px", borderRadius:12, fontSize:"1rem" }}
                    onClick={() => window.open("https://wa.me/56958368413","_blank")}>
                    🛵 Pedir Delivery
                  </button>
                  <button className="outline-btn" style={{ padding:"16px 28px", borderRadius:12, fontSize:"1rem" }} onClick={() => scrollTo("menu")}>
                    Ver Menú
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background:"#0f0f11", padding:"2.5rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"0.75rem" }} className="md:grid-cols-4">
          {stats.map((s,i) => (
            <FadeUp key={i} delay={i*0.08}>
              <div className="stat-card">
                <p style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.75rem", fontWeight:700, color:ACCENT }}>{s.value}</p>
                <p style={{ fontSize:"0.78rem", color:"#71717a", marginTop:"0.25rem" }}>{s.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* MENÚ BENTO */}
      <section id="menu" style={{ padding:"4rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeUp>
            <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.2em", color:ACCENT, textTransform:"uppercase" }}>Yuzu Experiencia</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.6rem,4vw,2.5rem)", fontWeight:700, marginTop:"0.5rem", color:"#f4f4f5" }}>
              Nuestros Platos Emblema
            </h2>
            <p style={{ color:"#71717a", marginTop:"0.75rem", maxWidth:480, fontSize:"0.95rem", lineHeight:1.7 }}>
              Cada pieza es un ritual. Ingredientes frescos del Pacífico, técnica japonesa y el toque Yuzu que nos define.
            </p>
          </FadeUp>
          <div style={{ marginTop:"2rem", display:"grid", gridTemplateColumns:"repeat(1,1fr)", gap:"1rem" }} className="md:grid-cols-2 lg:grid-cols-4">
            {dishes.map((d,i) => (
              <FadeUp key={i} delay={i*0.1}>
                <div className="dish-card" style={{ background:"#18181b", border:"1px solid #27272a" }}>
                  <DishSVG type={d.type} />
                  <div className="dish-overlay">
                    <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:700, color:"#f4f4f5" }}>{d.name}</h3>
                    <p style={{ fontSize:"0.8rem", color:"#a1a1aa", marginTop:"0.35rem", lineHeight:1.5 }}>{d.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3}>
            <div style={{ textAlign:"center", marginTop:"2.5rem" }}>
              <button className="outline-btn" style={{ padding:"14px 36px", borderRadius:12, fontSize:"0.95rem" }}
                onClick={() => window.open("https://wa.me/56958368413?text=Hola%2C%20quiero%20ver%20el%20men%C3%BA%20completo","_blank")}>
                Ver carta completa →
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* PROPUESTA DE VALOR */}
      <section style={{ background:"#0f0f11", padding:"4rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:"1rem" }} className="md:grid-cols-3">
            {[
              { icon:"🐟", title:"Frescura garantizada", desc:"Ingredientes seleccionados diariamente de proveedores locales y del Pacífico sur." },
              { icon:"🔪", title:"Técnica japonesa", desc:"Maestros sushimen formados en la tradición omakase con más de 8 años de experiencia." },
              { icon:"📦", title:"Delivery en Santiago", desc:"Entrega rápida con packaging térmico que preserva temperatura y presentación." },
            ].map((item,i) => (
              <FadeUp key={i} delay={i*0.12}>
                <div style={{ background:"#18181b", border:"1px solid #27272a", borderRadius:16, padding:"1.75rem" }}>
                  <span style={{ fontSize:"2rem" }}>{item.icon}</span>
                  <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:700, color:"#f4f4f5", marginTop:"1rem" }}>{item.title}</h3>
                  <p style={{ fontSize:"0.88rem", color:"#71717a", marginTop:"0.5rem", lineHeight:1.7 }}>{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTOS */}
      <section id="eventos" style={{ padding:"4rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeUp>
            <div style={{ background:"#18181b", border:`1px solid ${ACCENT}33`, borderRadius:20, padding:"clamp(2rem,5vw,3.5rem)", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-80, right:-80, width:260, height:260, borderRadius:"50%", background:`${ACCENT}08` }}/>
              <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.2em", color:ACCENT, textTransform:"uppercase" }}>Yuzu Eventos</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.5rem,4vw,2.25rem)", fontWeight:700, color:"#f4f4f5", marginTop:"0.75rem", maxWidth:560, lineHeight:1.25 }}>
                Llevamos Yuzu Sushi a tus momentos especiales.
              </h2>
              <p style={{ color:"#a1a1aa", marginTop:"1rem", fontSize:"0.95rem", lineHeight:1.7, maxWidth:520 }}>
                Bodas, corporativos y reuniones familiares. Diseñamos una experiencia gastronómica a la medida de tu evento en Santiago.
              </p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem", marginTop:"2rem" }}>
                {["Bodas & Matrimonios","Eventos Corporativos","Reuniones Familiares"].map((tag,i) => (
                  <span key={i} style={{ background:`${ACCENT}18`, color:ACCENT, fontSize:"0.78rem", fontWeight:600, padding:"6px 14px", borderRadius:20, border:`1px solid ${ACCENT}40` }}>{tag}</span>
                ))}
              </div>
              <button className="accent-btn" style={{ marginTop:"2rem", padding:"16px 36px", borderRadius:12, fontSize:"1rem", display:"inline-block" }}
                onClick={() => window.open("https://wa.me/56958368413?text=Hola%2C%20quiero%20cotizar%20un%20evento","_blank")}>
                Cotizar Evento →
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section style={{ background:"#0f0f11", padding:"4rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeUp>
            <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.2em", color:ACCENT, textTransform:"uppercase" }}>Lo que dicen</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.5rem,4vw,2.25rem)", fontWeight:700, color:"#f4f4f5", marginTop:"0.5rem" }}>
              Clientes que volvieron
            </h2>
          </FadeUp>
          <div style={{ marginTop:"2rem", display:"grid", gridTemplateColumns:"1fr", gap:"1rem" }} className="md:grid-cols-3">
            {[
              { name:"Valentina R.", text:"El sashimi es otro nivel. Fresquísimo y la presentación impecable. Ya es mi restaurante favorito en Providencia." },
              { name:"Felipe M.", text:"Pedí delivery para una reunión de trabajo y todos quedaron encantados. El packaging mantiene todo perfecto." },
              { name:"Catalina S.", text:"Contratamos Yuzu para nuestro matrimonio. El servicio y la calidad superaron todas las expectativas." },
            ].map((r,i) => (
              <FadeUp key={i} delay={i*0.1}>
                <div style={{ background:"#18181b", border:"1px solid #27272a", borderRadius:16, padding:"1.5rem" }}>
                  <span style={{ color:ACCENT, fontSize:"1rem", letterSpacing:2 }}>★★★★★</span>
                  <p style={{ color:"#d4d4d8", fontSize:"0.88rem", lineHeight:1.7, marginTop:"0.75rem" }}>"{r.text}"</p>
                  <p style={{ color:"#52525b", fontSize:"0.8rem", marginTop:"1rem", fontWeight:600 }}>— {r.name}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* UBICACIONES */}
      <section id="ubicaciones" style={{ padding:"4rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <FadeUp>
            <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.2em", color:ACCENT, textTransform:"uppercase" }}>Dónde encontrarnos</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.5rem,4vw,2.25rem)", fontWeight:700, color:"#f4f4f5", marginTop:"0.5rem" }}>
              Nuestras Sucursales
            </h2>
          </FadeUp>
          <div style={{ marginTop:"2rem", display:"grid", gridTemplateColumns:"1fr", gap:"1rem" }} className="md:grid-cols-2">
            {[
              { sucursal:"Providencia", dir:"Francisco Noguera 217, Providencia", maps:"https://maps.google.com/?q=Francisco+Noguera+217+Providencia+Santiago" },
              { sucursal:"Santiago Centro", dir:"Santa Victoria 365, Santiago Centro", maps:"https://maps.google.com/?q=Santa+Victoria+365+Santiago+Centro" },
            ].map((loc,i) => (
              <FadeUp key={i} delay={i*0.15}>
                <div style={{ background:"#18181b", border:"1px solid #27272a", borderRadius:16, padding:"1.75rem", display:"flex", flexDirection:"column", gap:"0.75rem" }}>
                  <div style={{ display:"flex", alignItems:"flex-start", gap:"0.75rem" }}>
                    <span style={{ fontSize:"1.4rem", flexShrink:0 }}>📍</span>
                    <div>
                      <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.1rem", fontWeight:700, color:"#f4f4f5" }}>Yuzu {loc.sucursal}</h3>
                      <p style={{ color:"#a1a1aa", fontSize:"0.88rem", marginTop:"0.25rem" }}>{loc.dir}</p>
                    </div>
                  </div>
                  <button className="outline-btn" style={{ padding:"10px 20px", borderRadius:10, fontSize:"0.85rem", alignSelf:"flex-start" }}
                    onClick={() => window.open(loc.maps,"_blank")}>
                    Ver en Maps →
                  </button>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ padding:"4rem 1.25rem 5rem", background:"#0f0f11" }}>
        <div style={{ maxWidth:640, margin:"0 auto", textAlign:"center" }}>
          <FadeUp>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.6rem,4vw,2.5rem)", fontWeight:700, color:"#f4f4f5" }}>
              ¿Listo para el primer <span style={{ color:ACCENT }}>corte?</span>
            </h2>
            <p style={{ color:"#71717a", marginTop:"1rem", fontSize:"0.95rem", lineHeight:1.7 }}>
              Ordena ahora por WhatsApp o visítanos en cualquiera de nuestras dos sucursales en Santiago.
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem", marginTop:"2rem", justifyContent:"center" }}>
              <button className="accent-btn" style={{ padding:"16px 36px", borderRadius:12, fontSize:"1rem" }}
                onClick={() => window.open("https://wa.me/56958368413","_blank")}>
                🛵 Pedir por WhatsApp
              </button>
              <button className="outline-btn" style={{ padding:"16px 28px", borderRadius:12, fontSize:"1rem" }} onClick={() => scrollTo("ubicaciones")}>
                Ver Sucursales
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:"#09090b", borderTop:"1px solid #27272a", padding:"2.5rem 1.25rem" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:"2rem" }} className="md:grid-cols-3">
            <div>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.2rem", fontWeight:700 }}>
                YUZU <span style={{ color:ACCENT }}>SUSHI</span>
              </span>
              <p style={{ color:"#52525b", fontSize:"0.82rem", marginTop:"0.75rem", lineHeight:1.7 }}>
                Técnica japonesa y frescura local<br/>en el corazón de Santiago.
              </p>
            </div>
            <div>
              <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.15em", color:ACCENT, textTransform:"uppercase", marginBottom:"0.75rem" }}>Sucursales</p>
              <p style={{ color:"#a1a1aa", fontSize:"0.85rem", lineHeight:1.8 }}>
                Francisco Noguera 217, Providencia<br/>
                Santa Victoria 365, Santiago Centro
              </p>
            </div>
            <div>
              <p style={{ fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.15em", color:ACCENT, textTransform:"uppercase", marginBottom:"0.75rem" }}>Contacto</p>
              <a href="tel:+56958368413" style={{ color:"#a1a1aa", fontSize:"0.9rem", textDecoration:"none", display:"block", marginBottom:"0.5rem" }}>+56 9 5836 8413</a>
              <button className="accent-btn" style={{ padding:"10px 22px", borderRadius:10, fontSize:"0.85rem", marginTop:"0.5rem" }}
                onClick={() => window.open("https://wa.me/56958368413","_blank")}>
                WhatsApp
              </button>
            </div>
          </div>
          <div style={{ borderTop:"1px solid #27272a", marginTop:"2rem", paddingTop:"1.5rem", textAlign:"center" }}>
            <p style={{ color:"#3f3f46", fontSize:"0.78rem" }}>© 2025 Yuzu Sushi · Santiago, Chile · Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
