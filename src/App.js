import { useState, useEffect } from "react";

const modules = [
  { id: "canciones", icon: "🎵", label: "Canciones Infantiles", color: "#FF6B9D", bg: "#FFF0F5" },
  { id: "juegos", icon: "🎮", label: "Juegos Educativos", color: "#7C5CBF", bg: "#F3EFFF" },
  { id: "actividades", icon: "🎨", label: "Actividades Pedagógicas", color: "#FF8C42", bg: "#FFF4EE" },
  { id: "desarrollo", icon: "🌱", label: "Desarrollo Infantil", color: "#2ECC71", bg: "#EDFBF3" },
  { id: "planificaciones", icon: "📋", label: "Planificaciones", color: "#3BAFDA", bg: "#EFF9FD" },
  { id: "primeros_auxilios", icon: "🩺", label: "Primeros Auxilios", color: "#E74C3C", bg: "#FEF0EF" },
  { id: "biblioteca", icon: "📚", label: "Biblioteca Digital", color: "#F39C12", bg: "#FFFBEF" },
  { id: "evaluaciones", icon: "✏️", label: "Evaluaciones", color: "#9B59B6", bg: "#F9F0FF" },
  { id: "practica", icon: "🏫", label: "Práctica Profesional", color: "#1ABC9C", bg: "#EDFAF6" },
  { id: "recursos", icon: "📥", label: "Recursos Descargables", color: "#E67E22", bg: "#FFF6EE" },
];

const badges = [
  { icon: "⭐", label: "Asistente Inicial", pts: 0, color: "#F1C40F" },
  { icon: "🌟", label: "Educadora en Formación", pts: 200, color: "#3BAFDA" },
  { icon: "📌", label: "Planificadora Experta", pts: 500, color: "#9B59B6" },
  { icon: "🧠", label: "Especialista D.I.", pts: 1000, color: "#2ECC71" },
  { icon: "👑", label: "Líder Pedagógica", pts: 2000, color: "#E74C3C" },
];

const cancionesData = [
  { title: "Buenos Días", tipo: "Rutinas", objetivo: "Desarrollar sentido de pertenencia y bienvenida al grupo", emoji: "🌅" },
  { title: "Las Vocales", tipo: "Aprendizaje", objetivo: "Reconocer las vocales y su sonido", emoji: "🔤" },
  { title: "El Baile del Cuerpo", tipo: "Motricidad", objetivo: "Desarrollar coordinación motriz gruesa", emoji: "🕺" },
  { title: "Soy una Taza", tipo: "Expresión Corporal", objetivo: "Fomentar expresión corporal y creatividad", emoji: "🫖" },
  { title: "A Guardar", tipo: "Rutinas", objetivo: "Establecer hábitos de orden y responsabilidad", emoji: "🧹" },
  { title: "Los Animales", tipo: "Aprendizaje", objetivo: "Reconocer animales y sus sonidos", emoji: "🐾" },
];

const juegosData = [
  { title: "Memorama Emociones", desc: "Encuentra los pares de emociones y aprende a identificarlas", icon: "🃏", puntos: 50, nivel: "Fácil" },
  { title: "¿Qué objeto es?", desc: "Asocia imágenes con palabras del mundo escolar", icon: "🖼️", puntos: 30, nivel: "Fácil" },
  { title: "¿Cómo me siento?", desc: "Identifica emociones en situaciones cotidianas", icon: "😊", puntos: 40, nivel: "Medio" },
  { title: "Ordena la Secuencia", desc: "Organiza imágenes en secuencias lógicas correctas", icon: "🔢", puntos: 60, nivel: "Medio" },
  { title: "Clasifica los Objetos", desc: "Agrupa objetos por categorías pedagógicas", icon: "📦", puntos: 45, nivel: "Fácil" },
  { title: "Hitos del Desarrollo", desc: "Relaciona hitos de desarrollo con las edades correctas", icon: "🧩", puntos: 80, nivel: "Difícil" },
];

const desarrolloData = [
  { area: "Cognitivo", icon: "🧠", color: "#7C5CBF", desc: "Atención, memoria, pensamiento lógico y resolución de problemas. Los niños construyen su conocimiento a través de la exploración activa del entorno.", hitos: ["0-6m: Reconoce caras familiares", "6-12m: Permanencia del objeto", "1-2a: Juego simbólico inicial", "2-3a: Pensamiento preoperacional", "4-6a: Conservación básica"] },
  { area: "Motor", icon: "🏃", color: "#2ECC71", desc: "Desarrollo motor grueso y fino. Progresión desde movimientos reflejos hasta control voluntario preciso.", hitos: ["0-3m: Sostiene la cabeza", "6m: Se sienta con apoyo", "1a: Primeros pasos", "2a: Corre y salta", "5a: Coordina manos-vista"] },
  { area: "Socioemocional", icon: "❤️", color: "#FF6B9D", desc: "Vínculos afectivos, autoestima, regulación emocional e interacción social con pares y adultos.", hitos: ["0-2m: Sonrisa social", "8m: Ansiedad por separación", "2a: Juego paralelo", "3-4a: Juego cooperativo", "5-6a: Empatía desarrollada"] },
  { area: "Lenguaje", icon: "💬", color: "#3BAFDA", desc: "Comunicación verbal y no verbal. Desde el balbuceo hasta la narración de historias complejas.", hitos: ["2-3m: Balbuceo", "12m: Primeras palabras", "2a: Frases de 2 palabras", "3a: Oraciones completas", "5-6a: Narrativa elaborada"] },
];

const primerosAuxData = [
  { titulo: "Atragantamiento", icon: "😮‍💨", color: "#E74C3C", pasos: ["Verificar si el niño puede toser o hablar", "Si no puede respirar: 5 golpes en la espalda", "5 compresiones abdominales (Maniobra Heimlich)", "Repetir hasta despejar la vía aérea", "Llamar al 131 si no mejora"] },
  { titulo: "Caídas y Golpes", icon: "🤕", color: "#E67E22", pasos: ["Evaluar nivel de consciencia", "No mover si hay dolor cervical", "Aplicar hielo envuelto 20 min", "Observar signos de alarma: vómito, somnolencia", "Derivar a urgencias si hay pérdida de consciencia"] },
  { titulo: "Quemaduras", icon: "🔥", color: "#F39C12", pasos: ["Enfriar con agua fría 20 minutos", "No aplicar pasta de dientes ni aceite", "Cubrir con gasa estéril", "No reventar ampollas", "Consultar médico en quemaduras extensas"] },
  { titulo: "Convulsiones", icon: "⚡", color: "#9B59B6", pasos: ["Proteger la cabeza del suelo", "Alejar objetos peligrosos", "No introducir nada en la boca", "Posición lateral de seguridad al terminar", "Llamar al 131 si dura más de 5 minutos"] },
  { titulo: "RCP Básica", icon: "💓", color: "#E74C3C", pasos: ["Verificar consciencia y respiración", "Llamar al 131 inmediatamente", "30 compresiones torácicas (centro del pecho)", "2 respiraciones boca a boca", "Continuar ciclos hasta ayuda profesional"] },
];

const evaluacionData = [
  {
    pregunta: "¿Cuál es el principal objetivo de las Bases Curriculares de Educación Parvularia?",
    opciones: ["Enseñar lecto-escritura temprana", "Favorecer el desarrollo integral del niño/a", "Preparar para la educación básica", "Evaluar el rendimiento académico"],
    correcta: 1,
    tipo: "multiple"
  },
  {
    pregunta: "La zona de desarrollo próximo fue desarrollada por:",
    opciones: ["Piaget", "Vygotsky", "Freud", "Montessori"],
    correcta: 1,
    tipo: "multiple"
  },
  {
    pregunta: "El juego simbólico aparece aproximadamente a los 18-24 meses.",
    opciones: ["Verdadero", "Falso"],
    correcta: 0,
    tipo: "vof"
  },
  {
    pregunta: "¿Qué núcleo de aprendizaje aborda el desarrollo de la identidad y autonomía?",
    opciones: ["Lenguajes artísticos", "Convivencia y ciudadanía", "Identidad y autonomía", "Exploración del entorno"],
    correcta: 2,
    tipo: "multiple"
  },
];

// ---- QUIZ MINI-GAME ----
function QuizGame({ onBack, onPoints }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = evaluacionData[idx];

  function handleAnswer(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correcta) setScore(s => s + 25);
  }

  function next() {
    if (idx + 1 >= evaluacionData.length) {
      setFinished(true);
      onPoints(score + (selected === q.correcta ? 25 : 0));
    } else {
      setIdx(i => i + 1);
      setSelected(null);
    }
  }

  if (finished) return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <div style={{ fontSize: "4rem" }}>🎉</div>
      <h2 style={{ fontFamily: "'Nunito', sans-serif", color: "#7C5CBF", marginBottom: "0.5rem" }}>¡Evaluación Completada!</h2>
      <p style={{ color: "#888", marginBottom: "1.5rem" }}>Obtuviste {score} / {evaluacionData.length * 25} puntos</p>
      <div style={{ background: "linear-gradient(135deg, #7C5CBF, #FF6B9D)", borderRadius: "16px", padding: "1.5rem", color: "white", marginBottom: "1.5rem" }}>
        <div style={{ fontSize: "2rem", fontWeight: 900 }}>{score} pts</div>
        <div style={{ opacity: 0.9, fontSize: "0.9rem" }}>añadidos a tu perfil</div>
      </div>
      <button onClick={onBack} style={{ background: "#7C5CBF", color: "white", border: "none", borderRadius: "12px", padding: "0.8rem 2rem", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}>Volver</button>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <span style={{ background: "#F3EFFF", color: "#7C5CBF", padding: "0.3rem 0.8rem", borderRadius: "20px", fontWeight: 700, fontSize: "0.85rem" }}>
          {idx + 1} / {evaluacionData.length}
        </span>
        <span style={{ background: "#FFF0F5", color: "#FF6B9D", padding: "0.3rem 0.8rem", borderRadius: "20px", fontWeight: 700, fontSize: "0.85rem" }}>
          ⭐ {score} pts
        </span>
      </div>
      <div style={{ background: "linear-gradient(135deg, #7C5CBF, #9B59B6)", borderRadius: "16px", padding: "1.5rem", color: "white", marginBottom: "1.5rem" }}>
        <div style={{ fontSize: "0.75rem", opacity: 0.8, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{q.tipo === "vof" ? "Verdadero o Falso" : "Selección Múltiple"}</div>
        <p style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "1rem", margin: 0, lineHeight: 1.5 }}>{q.pregunta}</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {q.opciones.map((op, i) => {
          let bg = "white";
          let border = "2px solid #eee";
          let color = "#333";
          if (selected !== null) {
            if (i === q.correcta) { bg = "#EDFBF3"; border = "2px solid #2ECC71"; color = "#1a8a4a"; }
            else if (i === selected && i !== q.correcta) { bg = "#FEF0EF"; border = "2px solid #E74C3C"; color = "#c0392b"; }
          }
          return (
            <button key={i} onClick={() => handleAnswer(i)} style={{ background: bg, border, borderRadius: "12px", padding: "0.9rem 1rem", textAlign: "left", fontFamily: "'Nunito', sans-serif", fontWeight: 600, fontSize: "0.95rem", color, cursor: selected !== null ? "default" : "pointer", transition: "all 0.2s" }}>
              {i === q.correcta && selected !== null ? "✅ " : i === selected && i !== q.correcta ? "❌ " : ""}
              {op}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <button onClick={next} style={{ marginTop: "1.5rem", width: "100%", background: "linear-gradient(135deg, #7C5CBF, #FF6B9D)", color: "white", border: "none", borderRadius: "12px", padding: "1rem", fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}>
          {idx + 1 >= evaluacionData.length ? "Ver Resultados 🎉" : "Siguiente →"}
        </button>
      )}
    </div>
  );
}

// ---- MEMORAMA MINI-GAME ----
const emojiPairs = ["😊", "😢", "😡", "😨", "😴", "🤩"];
function MemorGame({ onBack, onPoints }) {
  const initCards = () => {
    const pairs = [...emojiPairs, ...emojiPairs].map((e, i) => ({ id: i, emoji: e, flipped: false, matched: false }));
    return pairs.sort(() => Math.random() - 0.5);
  };
  const [cards, setCards] = useState(initCards());
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  function flip(idx) {
    if (flipped.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    const newCards = [...cards];
    newCards[idx].flipped = true;
    const newFlipped = [...flipped, idx];
    setCards(newCards);
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = newFlipped;
      if (newCards[a].emoji === newCards[b].emoji) {
        newCards[a].matched = true;
        newCards[b].matched = true;
        setCards([...newCards]);
        setFlipped([]);
        if (newCards.every(c => c.matched)) { setWon(true); onPoints(80); }
      } else {
        setTimeout(() => {
          newCards[a].flipped = false;
          newCards[b].flipped = false;
          setCards([...newCards]);
          setFlipped([]);
        }, 900);
      }
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
        <span style={{ background: "#F3EFFF", color: "#7C5CBF", padding: "0.3rem 0.8rem", borderRadius: "20px", fontWeight: 700, fontSize: "0.85rem" }}>Movimientos: {moves}</span>
        <span style={{ background: "#FFF0F5", color: "#FF6B9D", padding: "0.3rem 0.8rem", borderRadius: "20px", fontWeight: 700, fontSize: "0.85rem" }}>🃏 Memorama</span>
      </div>
      {won && (
        <div style={{ textAlign: "center", background: "linear-gradient(135deg, #2ECC71, #1ABC9C)", borderRadius: "16px", padding: "1.5rem", color: "white", marginBottom: "1rem" }}>
          <div style={{ fontSize: "2rem" }}>🎉</div>
          <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "1.2rem" }}>¡Ganaste en {moves} movimientos!</div>
          <div style={{ opacity: 0.9 }}>+80 puntos</div>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem", marginBottom: "1.5rem" }}>
        {cards.map((card, i) => (
          <div key={card.id} onClick={() => flip(i)} style={{ height: "70px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", cursor: "pointer", background: card.flipped || card.matched ? "white" : "linear-gradient(135deg, #7C5CBF, #9B59B6)", border: card.matched ? "2px solid #2ECC71" : "2px solid #eee", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", transition: "all 0.3s" }}>
            {card.flipped || card.matched ? card.emoji : ""}
          </div>
        ))}
      </div>
      <button onClick={onBack} style={{ width: "100%", background: "#7C5CBF", color: "white", border: "none", borderRadius: "12px", padding: "0.8rem", fontFamily: "'Nunito', sans-serif", fontWeight: 700, cursor: "pointer" }}>
        {won ? "Volver al menú" : "← Salir"}
      </button>
    </div>
  );
}

// ---- SCREEN COMPONENTS ----

function HomeScreen({ onNav, user, darkMode }) {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #7C5CBF 0%, #FF6B9D 100%)", borderRadius: "20px", padding: "1.5rem", marginBottom: "1.5rem", color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -30, right: 30, width: 70, height: 70, background: "rgba(255,255,255,0.08)", borderRadius: "50%" }} />
        <p style={{ margin: "0 0 0.3rem", opacity: 0.9, fontSize: "0.9rem" }}>¡Bienvenida,</p>
        <h2 style={{ margin: "0 0 0.8rem", fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "1.5rem" }}>{user.name}! 👋</h2>
        <div style={{ display: "flex", gap: "1rem" }}>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "12px", padding: "0.6rem 1rem", textAlign: "center" }}>
            <div style={{ fontWeight: 900, fontSize: "1.2rem" }}>{user.points}</div>
            <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>puntos</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "12px", padding: "0.6rem 1rem", textAlign: "center" }}>
            <div style={{ fontWeight: 900, fontSize: "1.2rem" }}>{user.badge}</div>
            <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>insignia</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "12px", padding: "0.6rem 1rem", textAlign: "center" }}>
            <div style={{ fontWeight: 900, fontSize: "1.2rem" }}>{user.level}</div>
            <div style={{ fontSize: "0.75rem", opacity: 0.9 }}>nivel</div>
          </div>
        </div>
      </div>
      <h3 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, marginBottom: "1rem", color: darkMode ? "#f0f0f0" : "#333", fontSize: "1.1rem" }}>Módulos de Aprendizaje</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
        {modules.map(m => (
          <button key={m.id} onClick={() => onNav(m.id)} style={{ background: darkMode ? "#2a2a3a" : m.bg, border: `2px solid ${m.color}22`, borderRadius: "16px", padding: "1rem", textAlign: "left", cursor: "pointer", transition: "transform 0.15s", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <span style={{ fontSize: "1.8rem" }}>{m.icon}</span>
            <span style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: darkMode ? "#f0f0f0" : m.color, lineHeight: 1.3 }}>{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const cancionesDetalle = [
  { letra: "Buenos días, buenos días,\ncómo están, cómo están.\nYo muy bien, yo muy bien,\ngracias a ti, gracias a ti.\n\n¡Hola amigos, hola amigos!\nQué alegría estar aquí,\njuntos vamos a aprender\ny crecer felices hoy.", notas: [261,293,329,349,392,440,493,523,493,440,392,349,329,293,261,293], dur: 5 },
  { letra: "A, E, I, O, U —\nel burro sabe más que tú.\nA de árbol, E de estrella,\nI de iglú tan bonita y bella.\n\nO de oso, U de uva dulce,\nvocales que el corazón impulse.\nA, E, I, O, U —\naprendo contigo tú a tú.", notas: [392,440,493,523,587,523,493,440,392,349,329,392,440,493,523,587], dur: 5 },
  { letra: "Muevo mis manos, muevo mis pies,\ngiro mi cuerpo una, dos, tres.\nSalto y me agacho, vuelvo a saltar,\nel baile del cuerpo me hace bailar.\n\nCabeza, hombros, rodillas, pies,\nrodillas y pies, rodillas y pies.", notas: [330,370,415,440,494,554,587,659,587,554,494,440,415,370,330,370], dur: 6 },
  { letra: "Soy una taza, una tetera,\nun cucharón, un tenedor.\nSoy una olla, una sartén,\n¡todo lo junto en el comedor!\n\nMe muevo así, me muevo asá,\nexpresar el cuerpo es genial.", notas: [349,392,440,494,523,587,659,698,659,587,523,494,440,392,349,392], dur: 5 },
  { letra: "A guardar, a guardar,\ncada cosa en su lugar.\nSin tirar, sin romper,\na guardar, a guardar.\n\nLos juguetes en su caja,\nlos libros en el estante,\ntodo limpito y ordenado,\n¡qué salón tan importante!", notas: [262,294,330,349,392,440,392,349,330,294,262,294,330,349,392,440], dur: 5 },
  { letra: "El perro hace guau guau guau,\nel gato hace miau miau miau.\nLa vaca hace mu mu mu,\n¡y el pato hace cuac para tú!\n\nLa oveja hace bee bee bee,\nel gallo hace kikiriki.", notas: [294,330,370,415,440,494,554,587,554,494,440,415,370,330,294,330], dur: 5 },
];

function CancionesScreen({ darkMode }) {
  const tipos = [...new Set(cancionesData.map(c => c.tipo))];
  const [filtro, setFiltro] = useState("Todas");
  const [playing, setPlaying] = useState(null);
  const [progress, setProgress] = useState(0);
  const [showLetra, setShowLetra] = useState(null);
  const intervalRef = useState(null);

  const filtered = filtro === "Todas"
    ? cancionesData.map((c, i) => ({ ...c, origIdx: i }))
    : cancionesData.map((c, i) => ({ ...c, origIdx: i })).filter(c => c.tipo === filtro);

  function playSong(nombre) {
    const query = encodeURIComponent(nombre + " cancion infantil");
    window.open("https://www.youtube.com/results?search_query=" + query, "_blank");
  }

  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#FF6B9D", marginBottom:"1rem" }}>🎵 Canciones Infantiles</h2>

      {/* Filtros */}
      <div style={{ display:"flex", gap:"0.5rem", overflowX:"auto", paddingBottom:"0.5rem", marginBottom:"1rem" }}>
        {["Todas",...tipos].map(t => (
          <button key={t} onClick={() => setFiltro(t)} style={{ whiteSpace:"nowrap", padding:"0.4rem 1rem", borderRadius:"20px", border:"none", background: filtro===t?"#FF6B9D":(darkMode?"#333":"#FFF0F5"), color: filtro===t?"white":"#FF6B9D", fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.85rem" }}>{t}</button>
        ))}
      </div>

      {/* Modal letra */}
      {showLetra !== null && (
        <div onClick={() => setShowLetra(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:"1.5rem" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"20px", padding:"1.5rem", maxWidth:360, width:"100%", maxHeight:"80vh", overflowY:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.35)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
              <h3 style={{ fontFamily:"'Nunito',sans-serif", color:"#FF6B9D", margin:0, fontSize:"1.05rem" }}>{cancionesData[showLetra].emoji} {cancionesData[showLetra].title}</h3>
              <button onClick={() => setShowLetra(null)} style={{ background:"#FFF0F5", border:"none", borderRadius:"8px", color:"#FF6B9D", fontWeight:900, cursor:"pointer", fontSize:"1.1rem", padding:"0.2rem 0.6rem" }}>✕</button>
            </div>
            <pre style={{ fontFamily:"'Nunito',sans-serif", fontSize:"0.9rem", color: darkMode?"#ddd":"#444", lineHeight:1.9, whiteSpace:"pre-wrap", margin:"0 0 1rem" }}>{cancionesDetalle[showLetra].letra}</pre>
            <button onClick={() => playSong(cancionesData[showLetra].title)} style={{ width:"100%", background:"#FF0000", color:"white", border:"none", borderRadius:"10px", padding:"0.7rem", fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.9rem" }}>
              ▶ Ver en YouTube
            </button>
          </div>
        </div>
      )}

      {/* Lista canciones */}
      <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
        {filtered.map((c, i) => {
          const oi = c.origIdx;
          return (
            <div key={i} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"16px", padding:"1rem", boxShadow:"0 2px 12px rgba(255,107,157,0.1)", border:"1.5px solid #FFD6E8" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", marginBottom:"0.75rem" }}>
                <span style={{ fontSize:"2rem" }}>{c.emoji}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, color: darkMode?"#f0f0f0":"#333" }}>{c.title}</div>
                  <div style={{ fontSize:"0.8rem", color:"#FF6B9D", fontWeight:600 }}>{c.tipo}</div>
                </div>
              </div>

              <div style={{ fontSize:"0.82rem", color: darkMode?"#bbb":"#666", marginBottom:"0.75rem", lineHeight:1.5 }}>
                <strong style={{ color:"#FF6B9D" }}>Objetivo:</strong> {c.objetivo}
              </div>

              <div style={{ display:"flex", gap:"0.5rem" }}>
                <button onClick={() => playSong(c.title)} style={{ flex:1, background:"#FF0000", color:"white", border:"none", borderRadius:"10px", padding:"0.55rem", fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.85rem" }}>
                  ▶ Ver en YouTube
                </button>
                <button onClick={() => setShowLetra(oi)} style={{ flex:1, background: darkMode?"#333":"#FFF0F5", color:"#FF6B9D", border:"1.5px solid #FFD6E8", borderRadius:"10px", padding:"0.55rem", fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.85rem" }}>
                  📝 Ver letra
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function JuegosScreen({ onSelectGame, darkMode }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, color: "#7C5CBF", marginBottom: "1rem" }}>🎮 Juegos Educativos</h2>
      <div style={{ background: "linear-gradient(135deg, #F3EFFF, #EFF9FD)", borderRadius: "16px", padding: "1rem", marginBottom: "1.5rem", border: "1.5px solid #D0B8FF" }}>
        <p style={{ margin: 0, fontSize: "0.85rem", color: "#7C5CBF", fontFamily: "'Nunito', sans-serif" }}>
          🏅 Gana puntos completando juegos y desbloquea nuevas insignias pedagógicas.
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {juegosData.map((j, i) => (
          <div key={i} onClick={() => i < 2 && onSelectGame(i === 0 ? "memorama" : "quiz")} style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "16px", padding: "1rem", boxShadow: "0 2px 12px rgba(124,92,191,0.1)", border: "1.5px solid #E0D4FF", cursor: i < 2 ? "pointer" : "default", display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <span style={{ fontSize: "2rem" }}>{j.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, color: darkMode ? "#f0f0f0" : "#333", fontSize: "0.95rem" }}>{j.title}</div>
              <div style={{ fontSize: "0.8rem", color: "#888" }}>{j.desc}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ background: "#7C5CBF", color: "white", borderRadius: "20px", padding: "0.2rem 0.6rem", fontSize: "0.75rem", fontWeight: 700 }}>+{j.puntos}pts</div>
              <div style={{ fontSize: "0.75rem", color: "#aaa", marginTop: "0.2rem" }}>{j.nivel}</div>
              {i < 2 && <div style={{ fontSize: "0.7rem", color: "#7C5CBF", fontWeight: 700 }}>▶ Jugar</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DesarrolloScreen({ darkMode }) {
  const [active, setActive] = useState(null);
  return (
    <div>
      <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, color: "#2ECC71", marginBottom: "0.5rem" }}>🌱 Desarrollo Infantil</h2>
      <p style={{ color: "#888", fontSize: "0.85rem", marginBottom: "1.5rem" }}>Hitos y áreas del desarrollo de 0 a 6 años</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {desarrolloData.map((d, i) => (
          <div key={i} style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "16px", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1.5px solid ${d.color}33` }}>
            <div onClick={() => setActive(active === i ? null : i)} style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, borderRadius: "12px", background: `${d.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>{d.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, color: darkMode ? "#f0f0f0" : "#333" }}>Desarrollo {d.area}</div>
              </div>
              <span style={{ color: d.color }}>{active === i ? "▲" : "▼"}</span>
            </div>
            {active === i && (
              <div style={{ padding: "0 1rem 1rem", borderTop: `1px solid ${d.color}22` }}>
                <p style={{ fontSize: "0.85rem", color: darkMode ? "#ccc" : "#555", lineHeight: 1.6, marginBottom: "0.75rem" }}>{d.desc}</p>
                <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, color: d.color, marginBottom: "0.5rem", fontSize: "0.85rem" }}>Hitos clave:</div>
                {d.hitos.map((h, j) => (
                  <div key={j} style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", marginBottom: "0.3rem" }}>
                    <span style={{ color: d.color, marginTop: "2px", flexShrink: 0 }}>•</span>
                    <span style={{ fontSize: "0.83rem", color: darkMode ? "#ccc" : "#555" }}>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PrimAuxScreen({ darkMode }) {
  const [active, setActive] = useState(null);
  return (
    <div>
      <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, color: "#E74C3C", marginBottom: "0.5rem" }}>🩺 Primeros Auxilios</h2>
      <p style={{ color: "#888", fontSize: "0.85rem", marginBottom: "1.5rem" }}>Protocolos de actuación en emergencias pediátricas</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {primerosAuxData.map((item, i) => (
          <div key={i} style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "16px", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1.5px solid ${item.color}33` }}>
            <div onClick={() => setActive(active === i ? null : i)} style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, borderRadius: "12px", background: `${item.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>{item.icon}</div>
              <div style={{ flex: 1, fontFamily: "'Nunito', sans-serif", fontWeight: 800, color: darkMode ? "#f0f0f0" : "#333" }}>{item.titulo}</div>
              <span style={{ color: item.color }}>{active === i ? "▲" : "▼"}</span>
            </div>
            {active === i && (
              <div style={{ padding: "0 1rem 1rem" }}>
                {item.pasos.map((paso, j) => (
                  <div key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", marginBottom: "0.6rem", padding: "0.5rem", background: `${item.color}11`, borderRadius: "8px" }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: item.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 900, flexShrink: 0 }}>{j + 1}</div>
                    <span style={{ fontSize: "0.84rem", color: darkMode ? "#ccc" : "#444", lineHeight: 1.5 }}>{paso}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EvalScreen({ onStartQuiz, darkMode }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, color: "#9B59B6", marginBottom: "1rem" }}>✏️ Evaluaciones</h2>
      <div style={{ background: "linear-gradient(135deg, #9B59B6, #7C5CBF)", borderRadius: "20px", padding: "1.5rem", color: "white", marginBottom: "1.5rem" }}>
        <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📝</div>
        <h3 style={{ fontFamily: "'Nunito', sans-serif", margin: "0 0 0.5rem", fontWeight: 900 }}>Quiz Bases Curriculares</h3>
        <p style={{ margin: "0 0 1rem", opacity: 0.9, fontSize: "0.9rem" }}>4 preguntas · Selección múltiple y V/F · +100 pts</p>
        <button onClick={onStartQuiz} style={{ background: "white", color: "#7C5CBF", border: "none", borderRadius: "12px", padding: "0.7rem 1.5rem", fontFamily: "'Nunito', sans-serif", fontWeight: 800, cursor: "pointer", fontSize: "0.95rem" }}>
          Iniciar Evaluación ▶
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {[{ label: "Evaluación: Desarrollo Infantil", status: "Próximamente", pts: "+80 pts" }, { label: "Caso Práctico: Planificación", status: "Próximamente", pts: "+120 pts" }, { label: "Verdadero/Falso: Primeros Auxilios", status: "Próximamente", pts: "+60 pts" }].map((e, i) => (
          <div key={i} style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "14px", padding: "1rem", border: "1.5px solid #E8D8FF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, color: darkMode ? "#f0f0f0" : "#333", fontSize: "0.9rem" }}>{e.label}</div>
              <div style={{ fontSize: "0.8rem", color: "#aaa" }}>{e.pts}</div>
            </div>
            <span style={{ background: "#F3EFFF", color: "#9B59B6", padding: "0.3rem 0.7rem", borderRadius: "20px", fontSize: "0.75rem", fontWeight: 700 }}>{e.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PerfilScreen({ user, onUpdateName, darkMode }) {
  const currentBadge = badges.filter(b => user.points >= b.pts).slice(-1)[0];
  const nextBadge = badges.find(b => b.pts > user.points);
  const progress = nextBadge ? Math.round((user.points / nextBadge.pts) * 100) : 100;
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  function saveName() {
    const trimmed = tempName.trim();
    if (trimmed.length > 0) onUpdateName(trimmed);
    setEditing(false);
  }

  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #7C5CBF, #FF6B9D)", borderRadius: "20px", padding: "1.5rem", color: "white", textAlign: "center", marginBottom: "1.5rem" }}>
        <div style={{ width: 70, height: 70, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", margin: "0 auto 0.75rem" }}>👩‍🎓</div>
        {editing ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
            <input
              autoFocus
              value={tempName}
              onChange={e => setTempName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditing(false); }}
              style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, fontSize: "1.2rem", textAlign: "center", background: "rgba(255,255,255,0.25)", border: "2px solid rgba(255,255,255,0.6)", borderRadius: "10px", color: "white", padding: "0.3rem 0.6rem", outline: "none", width: "160px" }}
              placeholder="Tu nombre"
            />
            <button onClick={saveName} style={{ background: "rgba(255,255,255,0.3)", border: "none", borderRadius: "8px", color: "white", fontWeight: 900, cursor: "pointer", fontSize: "1rem", padding: "0.3rem 0.6rem" }}>✓</button>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", marginBottom: "0.3rem" }}>
            <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, margin: 0 }}>{user.name}</h2>
            <button onClick={() => { setTempName(user.name); setEditing(true); }} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "6px", color: "white", cursor: "pointer", fontSize: "0.85rem", padding: "0.2rem 0.4rem", lineHeight: 1 }} title="Editar nombre">✏️</button>
          </div>
        )}
        <p style={{ margin: 0, opacity: 0.9, fontSize: "0.9rem" }}>Especialidad Atención de Párvulos</p>
      </div>
      <div style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "16px", padding: "1.2rem", marginBottom: "1rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, marginBottom: "0.75rem", color: darkMode ? "#f0f0f0" : "#333" }}>Insignia Actual</div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
          <span style={{ fontSize: "2.5rem" }}>{currentBadge.icon}</span>
          <div>
            <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, color: currentBadge.color }}>{currentBadge.label}</div>
            <div style={{ fontSize: "0.85rem", color: "#888" }}>{user.points} puntos totales</div>
          </div>
        </div>
        {nextBadge && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "#888", marginBottom: "0.3rem" }}>
              <span>Progreso al siguiente nivel</span>
              <span>{progress}%</span>
            </div>
            <div style={{ height: 8, background: "#eee", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #7C5CBF, #FF6B9D)", borderRadius: "4px", transition: "width 0.5s" }} />
            </div>
            <div style={{ fontSize: "0.8rem", color: "#aaa", marginTop: "0.3rem" }}>Próxima: {nextBadge.icon} {nextBadge.label} ({nextBadge.pts} pts)</div>
          </>
        )}
      </div>
      <div style={{ background: darkMode ? "#2a2a3a" : "white", borderRadius: "16px", padding: "1.2rem", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800, marginBottom: "1rem", color: darkMode ? "#f0f0f0" : "#333" }}>Todas las Insignias</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {badges.map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "10px", background: user.points >= b.pts ? `${b.color}11` : (darkMode ? "#333" : "#f8f8f8"), opacity: user.points >= b.pts ? 1 : 0.45 }}>
              <span style={{ fontSize: "1.5rem" }}>{b.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: darkMode ? "#f0f0f0" : "#333" }}>{b.label}</div>
                <div style={{ fontSize: "0.75rem", color: "#aaa" }}>{b.pts} puntos</div>
              </div>
              {user.points >= b.pts && <span style={{ color: "#2ECC71", fontWeight: 700 }}>✓</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---- ACTIVIDADES PEDAGÓGICAS ----
const actividadesData = [
  { nivel: "Sala Cuna", color: "#FF6B9D", icon: "👶", actividades: [
    { titulo: "Juego de texturas", obj: "Estimular los sentidos táctiles y el desarrollo sensoriomotor", materiales: "Telas de distintas texturas, esponjas, papel arrugado, bolsas con relleno", pasos: ["Preparar una caja sensorial con distintos materiales", "Presentar cada textura al bebé con calma", "Guiar las manitos para tocar suavemente", "Observar y comentar las reacciones del bebé", "Repetir con distintos materiales"], indicadores: ["Explora activamente las texturas", "Muestra reacciones emocionales ante estímulos", "Sostiene objetos brevemente"] },
    { titulo: "Juego de sonidos", obj: "Desarrollar la discriminación auditiva y el vínculo afectivo", materiales: "Sonajeros, música suave, instrumentos de percusión pequeños", pasos: ["Crear un ambiente tranquilo y sin distracciones", "Presentar sonajero frente al bebé", "Mover el sonajero de lado a lado", "Cantar suavemente mientras se hace sonar", "Celebrar las respuestas del bebé"], indicadores: ["Gira la cabeza hacia el sonido", "Muestra atención sostenida", "Intenta alcanzar el objeto"] },
  ]},
  { nivel: "Nivel Medio Menor", color: "#FF8C42", icon: "🧒", actividades: [
    { titulo: "Reconocimiento de colores", obj: "Identificar y nombrar los colores primarios mediante el juego", materiales: "Bloques de colores, pintura dactilar, papel blanco, objetos del entorno", pasos: ["Mostrar objetos de un solo color a la vez", "Nombrar el color varias veces en contexto", "Pedir al niño/a que busque objetos del mismo color", "Crear una obra con pintura dactilar del color trabajado", "Exponer los trabajos y celebrar logros"], indicadores: ["Nombra al menos 2 colores primarios", "Asocia objetos por color", "Participa con entusiasmo en la actividad"] },
    { titulo: "Modelado con plasticina", obj: "Desarrollar la motricidad fina y la creatividad", materiales: "Plasticina de colores, superficie limpia, moldes simples", pasos: ["Distribuir la plasticina por colores", "Mostrar cómo amasar, aplanar y hacer bolitas", "Proponer crear un animal o fruta simple", "Acompañar el proceso con comentarios positivos", "Exponer las creaciones al grupo"], indicadores: ["Manipula la plasticina con ambas manos", "Crea formas reconocibles", "Describe lo que creó"] },
  ]},
  { nivel: "Nivel Medio Mayor", color: "#F39C12", icon: "🧑", actividades: [
    { titulo: "Cuento motor", obj: "Integrar la comprensión lectora con el movimiento corporal", materiales: "Cuento ilustrado, espacio amplio, colchonetas", pasos: ["Leer el cuento en voz alta con expresividad", "Asignar movimientos a cada personaje", "Releer el cuento e invitar a moverse según corresponda", "Preguntar sobre la historia al finalizar", "Dibujar el personaje favorito"], indicadores: ["Recuerda la secuencia del cuento", "Ejecuta los movimientos asignados", "Expresa opinión sobre la historia"] },
  ]},
  { nivel: "Transición 1", color: "#2ECC71", icon: "🧑‍🎓", actividades: [
    { titulo: "Iniciación a la lectura: sílabas", obj: "Reconocer sílabas iniciales en palabras cotidianas", materiales: "Tarjetas con imágenes y palabras, dado de sílabas", pasos: ["Presentar tarjetas con imágenes conocidas", "Identificar el sonido inicial de cada palabra", "Agrupar tarjetas por sílaba inicial", "Jugar al dado silábico en grupos pequeños", "Crear palabras nuevas con las sílabas aprendidas"], indicadores: ["Identifica sílaba inicial en 5+ palabras", "Agrupa palabras por sonido inicial", "Muestra interés por la lectura"] },
  ]},
  { nivel: "Transición 2", color: "#3BAFDA", icon: "📚", actividades: [
    { titulo: "Resolución de problemas matemáticos", obj: "Aplicar nociones numéricas en situaciones concretas", materiales: "Objetos contables, fichas, dados, hoja de registro", pasos: ["Plantear una situación problemática simple del entorno", "Invitar a los niños a proponer soluciones", "Usar materiales concretos para resolver", "Registrar el resultado en la hoja", "Compartir la estrategia usada con el grupo"], indicadores: ["Cuenta hasta 20 correctamente", "Suma y resta con apoyo concreto", "Explica su procedimiento"] },
  ]},
];

function ActividadesScreen({ darkMode }) {
  const [nivelAct, setNivelAct] = useState(0);
  const [actAbierta, setActAbierta] = useState(null);
  const nivel = actividadesData[nivelAct];

  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#FF8C42", marginBottom:"1rem" }}>🎨 Actividades Pedagógicas</h2>
      <div style={{ display:"flex", gap:"0.4rem", overflowX:"auto", paddingBottom:"0.5rem", marginBottom:"1.25rem" }}>
        {actividadesData.map((n, i) => (
          <button key={i} onClick={() => { setNivelAct(i); setActAbierta(null); }} style={{ whiteSpace:"nowrap", padding:"0.4rem 0.9rem", borderRadius:"20px", border:"none", background: nivelAct===i ? n.color : (darkMode?"#333":"#FFF4EE"), color: nivelAct===i?"white":n.color, fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.8rem" }}>{n.icon} {n.nivel}</button>
        ))}
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
        {nivel.actividades.map((act, i) => (
          <div key={i} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"16px", overflow:"hidden", border:`1.5px solid ${nivel.color}44`, boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div onClick={() => setActAbierta(actAbierta===i?null:i)} style={{ padding:"1rem", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, color: darkMode?"#f0f0f0":"#333" }}>{act.titulo}</div>
                <div style={{ fontSize:"0.8rem", color: nivel.color, fontWeight:600 }}>{nivel.nivel}</div>
              </div>
              <span style={{ color: nivel.color }}>{actAbierta===i?"▲":"▼"}</span>
            </div>
            {actAbierta===i && (
              <div style={{ padding:"0 1rem 1rem", borderTop:`1px solid ${nivel.color}22` }}>
                <div style={{ marginBottom:"0.6rem" }}><strong style={{ color: nivel.color, fontSize:"0.82rem" }}>🎯 Objetivo:</strong><br /><span style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555" }}>{act.obj}</span></div>
                <div style={{ marginBottom:"0.6rem" }}><strong style={{ color: nivel.color, fontSize:"0.82rem" }}>📦 Materiales:</strong><br /><span style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555" }}>{act.materiales}</span></div>
                <div style={{ marginBottom:"0.6rem" }}><strong style={{ color: nivel.color, fontSize:"0.82rem" }}>📋 Desarrollo:</strong>
                  {act.pasos.map((p,j) => <div key={j} style={{ display:"flex", gap:"0.5rem", marginTop:"0.3rem" }}><span style={{ color: nivel.color, fontWeight:900, fontSize:"0.8rem" }}>{j+1}.</span><span style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555" }}>{p}</span></div>)}
                </div>
                <div><strong style={{ color: nivel.color, fontSize:"0.82rem" }}>✅ Indicadores:</strong>
                  {act.indicadores.map((ind,j) => <div key={j} style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555", marginTop:"0.25rem" }}>• {ind}</div>)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- PLANIFICACIONES ----
const planifData = [
  { tipo: "Experiencia de Aprendizaje", icon: "✨", color: "#3BAFDA", ejemplo: { titulo: "Exploramos las semillas", nucleo: "Exploración del entorno natural", objetivo: "Identificar características de semillas mediante la exploración directa", inicio: "Canción introductoria 'El jardín'. Presentar una caja sorpresa con distintas semillas. Activar conocimientos previos: ¿Qué son las semillas? ¿Para qué sirven?", desarrollo: "En grupos pequeños, explorar y clasificar semillas por tamaño, color y forma. Registrar en una tabla simple con dibujos. Plantar una semilla en una maceta individual.", cierre: "Compartir descubrimientos en círculo. Completar ficha de observación. Comprometerse a cuidar su planta.", evaluacion: "Lista de cotejo: clasifica semillas, registra con dibujos, participa en el diálogo." } },
  { tipo: "Planificación Semanal", icon: "📅", color: "#9B59B6", ejemplo: { titulo: "Semana del agua", nucleo: "Exploración del entorno natural y ciencias", objetivo: "Reconocer propiedades del agua y su importancia para la vida", lunes: "Canción del agua. Experimentar: ¿qué se disuelve?", martes: "Cuento 'Gotita viajera'. Dibujo libre.", miercoles: "Juego: ¿flota o se hunde? Registro grupal.", jueves: "Visita al patio: observar el agua en la naturaleza.", viernes: "Exposición de trabajos. Evaluación grupal." } },
  { tipo: "Por Núcleo de Aprendizaje", icon: "🧩", color: "#2ECC71", nucleos: ["Identidad y autonomía", "Convivencia y ciudadanía", "Corporalidad y movimiento", "Lenguaje verbal", "Lenguajes artísticos", "Exploración del entorno natural", "Pensamiento matemático", "Comprensión del entorno sociocultural"] },
  { tipo: "Instrumento de Evaluación", icon: "📊", color: "#E74C3C", instrumentos: [
    { nombre: "Lista de cotejo", desc: "Registro de logro/no logro de indicadores específicos. Ideal para observación directa.", campos: ["Nombre del párvulo", "Indicador 1: Sí / No / En proceso", "Indicador 2: Sí / No / En proceso", "Observaciones"] },
    { nombre: "Escala de apreciación", desc: "Mide el grado de logro en una escala de 1 a 4.", campos: ["Criterio evaluado", "Siempre (4)", "Frecuentemente (3)", "A veces (2)", "Nunca (1)"] },
    { nombre: "Rúbrica", desc: "Describe niveles de desempeño con criterios detallados.", campos: ["Criterio", "Logrado", "En proceso", "Por lograr", "Evidencias"] },
  ]},
];

function PlanifScreen({ darkMode }) {
  const [active, setActive] = useState(null);
  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#3BAFDA", marginBottom:"1rem" }}>📋 Planificaciones</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
        {planifData.map((p, i) => (
          <div key={i} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"16px", overflow:"hidden", border:`1.5px solid ${p.color}44`, boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div onClick={() => setActive(active===i?null:i)} style={{ padding:"1rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.75rem" }}>
              <div style={{ width:42, height:42, borderRadius:"12px", background:`${p.color}22`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem" }}>{p.icon}</div>
              <div style={{ flex:1, fontFamily:"'Nunito',sans-serif", fontWeight:800, color: darkMode?"#f0f0f0":"#333" }}>{p.tipo}</div>
              <span style={{ color: p.color }}>{active===i?"▲":"▼"}</span>
            </div>
            {active===i && (
              <div style={{ padding:"0 1rem 1rem", borderTop:`1px solid ${p.color}22` }}>
                {p.ejemplo && i===0 && (
                  <div style={{ fontSize:"0.83rem", color: darkMode?"#ccc":"#555", lineHeight:1.7 }}>
                    <div style={{ fontWeight:800, color:p.color, marginBottom:"0.3rem" }}>📌 {p.ejemplo.titulo}</div>
                    <div><b>Núcleo:</b> {p.ejemplo.nucleo}</div>
                    <div><b>Objetivo:</b> {p.ejemplo.objetivo}</div>
                    <div style={{ marginTop:"0.5rem" }}><b>Inicio:</b> {p.ejemplo.inicio}</div>
                    <div><b>Desarrollo:</b> {p.ejemplo.desarrollo}</div>
                    <div><b>Cierre:</b> {p.ejemplo.cierre}</div>
                    <div><b>Evaluación:</b> {p.ejemplo.evaluacion}</div>
                  </div>
                )}
                {p.ejemplo && i===1 && (
                  <div style={{ fontSize:"0.83rem", color: darkMode?"#ccc":"#555", lineHeight:1.7 }}>
                    <div style={{ fontWeight:800, color:p.color, marginBottom:"0.3rem" }}>📌 {p.ejemplo.titulo}</div>
                    <div><b>Núcleo:</b> {p.ejemplo.nucleo}</div>
                    <div><b>Objetivo:</b> {p.ejemplo.objetivo}</div>
                    {["lunes","martes","miercoles","jueves","viernes"].map(d => <div key={d}><b style={{ textTransform:"capitalize" }}>{d}:</b> {p.ejemplo[d]}</div>)}
                  </div>
                )}
                {p.nucleos && (
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem" }}>
                    {p.nucleos.map((n,j) => <span key={j} style={{ background:`${p.color}22`, color:p.color, padding:"0.3rem 0.7rem", borderRadius:"20px", fontSize:"0.78rem", fontWeight:700 }}>{n}</span>)}
                  </div>
                )}
                {p.instrumentos && p.instrumentos.map((inst,j) => (
                  <div key={j} style={{ marginBottom:"0.75rem", padding:"0.75rem", background:`${p.color}11`, borderRadius:"10px" }}>
                    <div style={{ fontWeight:800, color:p.color, fontSize:"0.88rem", marginBottom:"0.2rem" }}>{inst.nombre}</div>
                    <div style={{ fontSize:"0.8rem", color: darkMode?"#bbb":"#666", marginBottom:"0.4rem" }}>{inst.desc}</div>
                    {inst.campos.map((c,k) => <div key={k} style={{ fontSize:"0.78rem", color: darkMode?"#aaa":"#888" }}>• {c}</div>)}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- BIBLIOTECA DIGITAL ----
const bibliotecaData = [
  { tema: "Bases Curriculares", icon: "📘", color: "#3BAFDA", resumen: "Las Bases Curriculares de Educación Parvularia (BCEP) son el marco curricular nacional que orienta la educación de niños y niñas desde el nacimiento hasta el ingreso a 1° básico. Organizan el aprendizaje en núcleos dentro de tres ámbitos: Desarrollo Personal y Social, Comunicación Integral, y Relación con el Entorno.", puntos: ["Propósito: favorecer aprendizajes relevantes y significativos", "7 núcleos de aprendizaje articulados", "Énfasis en el juego como principal estrategia", "Incluye principios pedagógicos: bienestar, actividad, singularidad, potencial, relaciones, unidad", "Orientaciones para la evaluación formativa"] },
  { tema: "Derechos de la Infancia", icon: "🌍", color: "#2ECC71", resumen: "La Convención sobre los Derechos del Niño (CDN, 1989) es el tratado internacional más ratificado de la historia. Establece que todos los niños y niñas tienen derechos inalienables que los Estados deben garantizar.", puntos: ["Derecho a la vida, supervivencia y desarrollo", "Derecho a la identidad y al nombre", "Derecho a la educación gratuita y de calidad", "Derecho a la protección contra el maltrato", "Principio del interés superior del niño", "Derecho a ser escuchado y participar"] },
  { tema: "Inclusión Educativa", icon: "🤝", color: "#FF8C42", resumen: "La educación inclusiva reconoce que todos los niños y niñas, independientemente de sus características, tienen derecho a aprender juntos en entornos educativos comunes con los apoyos necesarios.", puntos: ["Diseño Universal para el Aprendizaje (DUA)", "Adaptaciones curriculares y metodológicas", "Trabajo colaborativo con familia y especialistas", "Valoración de la diversidad como riqueza", "Eliminación de barreras para el aprendizaje", "Rol del educador/a como agente de cambio"] },
  { tema: "NEE — Necesidades Educativas Especiales", icon: "♿", color: "#9B59B6", resumen: "Las Necesidades Educativas Especiales pueden ser permanentes (asociadas a una condición) o transitorias (vinculadas al contexto). La identificación temprana permite intervención oportuna.", puntos: ["TEA: Trastorno del Espectro Autista", "TDAH: déficit atencional con o sin hiperactividad", "Discapacidad intelectual: apoyo en hitos del desarrollo", "Dificultades del lenguaje: intervención fonoaudiológica", "Altas capacidades: enriquecimiento curricular", "PIE: Programa de Integración Escolar como herramienta"] },
  { tema: "Neurodesarrollo", icon: "🧠", color: "#E74C3C", resumen: "El neurodesarrollo infantil abarca los procesos de maduración del sistema nervioso. Los primeros 6 años son el período de mayor plasticidad cerebral, con alta sensibilidad a las experiencias del entorno.", puntos: ["Períodos sensibles: ventanas de oportunidad para aprender", "Experiencias adversas tempranas impactan el desarrollo", "Vínculo afectivo: base del desarrollo cerebral sano", "Importancia del juego en la formación de conexiones neuronales", "Estrés tóxico: efectos en el hipocampo y corteza prefrontal", "Estimulación oportuna como intervención preventiva"] },
  { tema: "Psicología Infantil", icon: "💡", color: "#F39C12", resumen: "La psicología infantil estudia el desarrollo cognitivo, emocional y social de niños y niñas. Las teorías más influyentes son las de Piaget, Vygotsky, Erikson y Bronfenbrenner.", puntos: ["Piaget: etapas sensoriomotora, preoperacional, operacional", "Vygotsky: ZDP y aprendizaje mediado por el adulto", "Erikson: confianza vs desconfianza, autonomía vs vergüenza", "Bronfenbrenner: modelo ecológico de desarrollo", "Apego seguro: base para la exploración y el aprendizaje", "Regulación emocional: habilidad clave en la primera infancia"] },
];

function BibliotecaScreen({ darkMode }) {
  const [active, setActive] = useState(null);
  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#F39C12", marginBottom:"0.5rem" }}>📚 Biblioteca Digital</h2>
      <p style={{ color:"#aaa", fontSize:"0.85rem", marginBottom:"1.25rem" }}>Contenidos teóricos de referencia para tu formación</p>
      <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
        {bibliotecaData.map((b, i) => (
          <div key={i} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"16px", overflow:"hidden", border:`1.5px solid ${b.color}44`, boxShadow:"0 2px 10px rgba(0,0,0,0.06)" }}>
            <div onClick={() => setActive(active===i?null:i)} style={{ padding:"1rem", cursor:"pointer", display:"flex", alignItems:"center", gap:"0.75rem" }}>
              <div style={{ width:42, height:42, borderRadius:"12px", background:`${b.color}22`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem" }}>{b.icon}</div>
              <div style={{ flex:1, fontFamily:"'Nunito',sans-serif", fontWeight:800, color: darkMode?"#f0f0f0":"#333" }}>{b.tema}</div>
              <span style={{ color:b.color }}>{active===i?"▲":"▼"}</span>
            </div>
            {active===i && (
              <div style={{ padding:"0 1rem 1rem", borderTop:`1px solid ${b.color}22` }}>
                <p style={{ fontSize:"0.83rem", color: darkMode?"#ccc":"#555", lineHeight:1.7, marginBottom:"0.75rem" }}>{b.resumen}</p>
                <div style={{ fontWeight:800, color:b.color, fontSize:"0.82rem", marginBottom:"0.4rem" }}>Puntos clave:</div>
                {b.puntos.map((p,j) => <div key={j} style={{ fontSize:"0.82rem", color: darkMode?"#bbb":"#555", marginBottom:"0.3rem", display:"flex", gap:"0.4rem" }}><span style={{ color:b.color }}>•</span>{p}</div>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- PRÁCTICA PROFESIONAL ----
function PracticaScreen({ darkMode }) {
  const [registros, setRegistros] = useState([]);
  const [form, setForm] = useState({ centro:"", horas:"", actividad:"", observacion:"", reflexion:"" });
  const [vista, setVista] = useState("form");
  const totalHoras = registros.reduce((s, r) => s + Number(r.horas || 0), 0);

  function guardar() {
    if (!form.centro || !form.horas) return alert("Completa al menos el centro y las horas.");
    setRegistros(prev => [...prev, { ...form, fecha: new Date().toLocaleDateString("es-CL") }]);
    setForm({ centro:"", horas:"", actividad:"", observacion:"", reflexion:"" });
    setVista("historial");
  }

  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#1ABC9C", marginBottom:"1rem" }}>🏫 Práctica Profesional</h2>
      <div style={{ display:"flex", gap:"0.5rem", marginBottom:"1.25rem" }}>
        {["form","historial"].map(v => (
          <button key={v} onClick={() => setVista(v)} style={{ flex:1, padding:"0.5rem", borderRadius:"12px", border:"none", background: vista===v?"#1ABC9C":(darkMode?"#333":"#EDFAF6"), color: vista===v?"white":"#1ABC9C", fontFamily:"'Nunito',sans-serif", fontWeight:700, cursor:"pointer", fontSize:"0.85rem" }}>
            {v==="form"?"➕ Nuevo registro":"📋 Historial"}
          </button>
        ))}
      </div>

      {vista==="form" && (
        <div style={{ display:"flex", flexDirection:"column", gap:"0.75rem" }}>
          {[
            { label:"🏢 Centro de práctica", key:"centro", placeholder:"Nombre del jardín o escuela" },
            { label:"⏰ Horas realizadas", key:"horas", placeholder:"Ej: 4", type:"number" },
            { label:"📝 Actividad ejecutada", key:"actividad", placeholder:"Describe la actividad principal" },
            { label:"👁️ Observaciones", key:"observacion", placeholder:"¿Qué observaste en los párvulos?" },
            { label:"💭 Reflexión pedagógica", key:"reflexion", placeholder:"¿Qué aprendiste? ¿Qué mejorarías?" },
          ].map(f => (
            <div key={f.key}>
              <label style={{ fontFamily:"'Nunito',sans-serif", fontWeight:700, fontSize:"0.85rem", color: darkMode?"#ddd":"#555", display:"block", marginBottom:"0.3rem" }}>{f.label}</label>
              {f.key==="actividad"||f.key==="observacion"||f.key==="reflexion" ? (
                <textarea value={form[f.key]} onChange={e => setForm(prev => ({...prev,[f.key]:e.target.value}))} placeholder={f.placeholder} rows={3} style={{ width:"100%", borderRadius:"10px", border:`1.5px solid ${darkMode?"#444":"#d0f0e8"}`, padding:"0.6rem 0.75rem", fontFamily:"'Nunito',sans-serif", fontSize:"0.85rem", color: darkMode?"#f0f0f0":"#333", background: darkMode?"#1e2e2a":"#f7fffe", resize:"none", outline:"none" }} />
              ) : (
                <input type={f.type||"text"} value={form[f.key]} onChange={e => setForm(prev => ({...prev,[f.key]:e.target.value}))} placeholder={f.placeholder} style={{ width:"100%", borderRadius:"10px", border:`1.5px solid ${darkMode?"#444":"#d0f0e8"}`, padding:"0.6rem 0.75rem", fontFamily:"'Nunito',sans-serif", fontSize:"0.85rem", color: darkMode?"#f0f0f0":"#333", background: darkMode?"#1e2e2a":"#f7fffe", outline:"none" }} />
              )}
            </div>
          ))}
          <button onClick={guardar} style={{ background:"linear-gradient(135deg,#1ABC9C,#16a085)", color:"white", border:"none", borderRadius:"12px", padding:"0.9rem", fontFamily:"'Nunito',sans-serif", fontWeight:800, cursor:"pointer", fontSize:"1rem" }}>
            💾 Guardar registro
          </button>
        </div>
      )}

      {vista==="historial" && (
        <div>
          <div style={{ background:"linear-gradient(135deg,#1ABC9C,#16a085)", borderRadius:"16px", padding:"1rem", color:"white", textAlign:"center", marginBottom:"1rem" }}>
            <div style={{ fontSize:"2rem", fontWeight:900 }}>{totalHoras} hrs</div>
            <div style={{ opacity:0.9, fontSize:"0.9rem" }}>Total de horas registradas</div>
          </div>
          {registros.length===0 ? (
            <div style={{ textAlign:"center", color:"#aaa", padding:"2rem" }}>
              <div style={{ fontSize:"3rem" }}>📋</div>
              <p>Aún no tienes registros.<br/>Agrega tu primer registro.</p>
            </div>
          ) : registros.map((r,i) => (
            <div key={i} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"14px", padding:"1rem", marginBottom:"0.75rem", border:"1.5px solid #b2f0e0" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"0.5rem" }}>
                <span style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, color: darkMode?"#f0f0f0":"#333" }}>{r.centro}</span>
                <span style={{ background:"#EDFAF6", color:"#1ABC9C", padding:"0.2rem 0.6rem", borderRadius:"20px", fontSize:"0.75rem", fontWeight:700 }}>{r.horas} hrs</span>
              </div>
              <div style={{ fontSize:"0.8rem", color:"#aaa", marginBottom:"0.3rem" }}>📅 {r.fecha}</div>
              {r.actividad && <div style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555" }}><b style={{ color:"#1ABC9C" }}>Actividad:</b> {r.actividad}</div>}
              {r.reflexion && <div style={{ fontSize:"0.82rem", color: darkMode?"#ccc":"#555", marginTop:"0.3rem" }}><b style={{ color:"#1ABC9C" }}>Reflexión:</b> {r.reflexion}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---- RECURSOS DESCARGABLES ----
const recursosData = [
  { categoria:"Planificaciones", icon:"📋", color:"#3BAFDA", items:[
    { nombre:"Modelo experiencia de aprendizaje", formato:"PDF", size:"245 KB", busqueda:"modelo planificación experiencia aprendizaje educación parvularia" },
    { nombre:"Planificación semanal en blanco", formato:"PDF", size:"180 KB", busqueda:"planificación semanal educación parvularia formato" },
    { nombre:"Rúbrica de evaluación párvulos", formato:"PDF", size:"210 KB", busqueda:"rúbrica evaluación educación parvularia" },
  ]},
  { categoria:"Bases Curriculares", icon:"📘", color:"#9B59B6", items:[
    { nombre:"BCEP 2018 — Documento oficial MINEDUC", formato:"PDF", size:"4.2 MB", busqueda:"Bases Curriculares Educación Parvularia 2018 MINEDUC PDF" },
    { nombre:"Núcleos de aprendizaje — resumen", formato:"PDF", size:"310 KB", busqueda:"núcleos aprendizaje BCEP resumen educación parvularia" },
  ]},
  { categoria:"Desarrollo Infantil", icon:"🌱", color:"#2ECC71", items:[
    { nombre:"Hitos del desarrollo 0-6 años", formato:"PDF", size:"520 KB", busqueda:"hitos desarrollo infantil 0 a 6 años tabla" },
    { nombre:"Guía de estimulación temprana", formato:"PDF", size:"890 KB", busqueda:"guía estimulación temprana primera infancia" },
  ]},
  { categoria:"Primeros Auxilios", icon:"🩺", color:"#E74C3C", items:[
    { nombre:"Protocolo RCP pediátrico", formato:"PDF", size:"300 KB", busqueda:"protocolo RCP pediátrico infografía" },
    { nombre:"Maniobra Heimlich en niños", formato:"PDF", size:"215 KB", busqueda:"maniobra Heimlich niños infografía" },
  ]},
];

function RecursosScreen({ darkMode }) {
  function buscar(query) {
    window.open("https://www.google.com/search?q=" + encodeURIComponent(query) + "&tbm=isch", "_blank");
  }
  return (
    <div>
      <h2 style={{ fontFamily:"'Nunito',sans-serif", fontWeight:900, color:"#E67E22", marginBottom:"0.5rem" }}>📥 Recursos Descargables</h2>
      <p style={{ color:"#aaa", fontSize:"0.85rem", marginBottom:"1.25rem" }}>Al presionar un recurso se busca en Google para descargarlo</p>
      <div style={{ display:"flex", flexDirection:"column", gap:"1rem" }}>
        {recursosData.map((cat, i) => (
          <div key={i}>
            <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.5rem" }}>
              <span style={{ fontSize:"1.2rem" }}>{cat.icon}</span>
              <span style={{ fontFamily:"'Nunito',sans-serif", fontWeight:800, color:cat.color, fontSize:"0.95rem" }}>{cat.categoria}</span>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"0.5rem" }}>
              {cat.items.map((item, j) => (
                <div key={j} onClick={() => buscar(item.busqueda)} style={{ background: darkMode?"#2a2a3a":"white", borderRadius:"12px", padding:"0.75rem 1rem", border:`1.5px solid ${cat.color}33`, display:"flex", alignItems:"center", gap:"0.75rem", cursor:"pointer", boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
                  <div style={{ width:36, height:36, borderRadius:"10px", background:`${cat.color}22`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", flexShrink:0 }}>📄</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:"'Nunito',sans-serif", fontWeight:700, fontSize:"0.85rem", color: darkMode?"#f0f0f0":"#333" }}>{item.nombre}</div>
                    <div style={{ fontSize:"0.75rem", color:"#aaa" }}>{item.formato} · {item.size}</div>
                  </div>
                  <span style={{ color:cat.color, fontSize:"1.1rem" }}>⬇️</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- MAIN APP ----
export default function MundoParvulo() {
  const [screen, setScreen] = useState("home");
  const [tab, setTab] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [gameMode, setGameMode] = useState(null);
  const [user, setUser] = useState({ name: "Antonella", points: 120, badge: "⭐", level: 2 });

  function addPoints(pts) {
    setUser(u => {
      const np = u.points + pts;
      const badge = badges.filter(b => np >= b.pts).slice(-1)[0];
      return { ...u, points: np, badge: badge.icon, level: badges.findIndex(b => b === badge) + 1 };
    });
  }

  function updateName(newName) {
    setUser(u => ({ ...u, name: newName }));
  }

  const bg = darkMode ? "#1a1a2e" : "#F7F4FF";
  const cardBg = darkMode ? "#22223a" : "#ffffff";

  function navTo(id) { setScreen(id); setTab("modules"); }

  function renderScreen() {
    if (screen === "home" || tab === "home") return <HomeScreen onNav={navTo} user={user} darkMode={darkMode} />;
    if (tab === "perfil") return <PerfilScreen user={user} onUpdateName={updateName} darkMode={darkMode} />;

    if (screen === "canciones") return <CancionesScreen darkMode={darkMode} />;
    if (screen === "juegos") {
      if (gameMode === "memorama") return <MemorGame onBack={() => setGameMode(null)} onPoints={addPoints} />;
      if (gameMode === "quiz") return <QuizGame onBack={() => setGameMode(null)} onPoints={addPoints} />;
      return <JuegosScreen onSelectGame={setGameMode} darkMode={darkMode} />;
    }
    if (screen === "actividades") return <ActividadesScreen darkMode={darkMode} />;
    if (screen === "desarrollo") return <DesarrolloScreen darkMode={darkMode} />;
    if (screen === "planificaciones") return <PlanifScreen darkMode={darkMode} />;
    if (screen === "primeros_auxilios") return <PrimAuxScreen darkMode={darkMode} />;
    if (screen === "biblioteca") return <BibliotecaScreen darkMode={darkMode} />;
    if (screen === "practica") return <PracticaScreen darkMode={darkMode} />;
    if (screen === "recursos") return <RecursosScreen darkMode={darkMode} />;
    if (screen === "evaluaciones") {
      if (gameMode === "quiz") return <QuizGame onBack={() => setGameMode(null)} onPoints={addPoints} />;
      return <EvalScreen onStartQuiz={() => setGameMode("quiz")} darkMode={darkMode} />;
    }

    // Generic placeholder for other modules
    const mod = modules.find(m => m.id === screen);
    if (mod) return (
      <div style={{ textAlign: "center", paddingTop: "3rem" }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>{mod.icon}</div>
        <h2 style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900, color: mod.color }}>{mod.label}</h2>
        <p style={{ color: "#888", fontSize: "0.9rem" }}>Módulo en construcción. Disponible en la próxima actualización.</p>
        <button onClick={() => { setScreen("home"); setTab("home"); }} style={{ marginTop: "1.5rem", background: mod.color, color: "white", border: "none", borderRadius: "12px", padding: "0.8rem 1.5rem", fontFamily: "'Nunito', sans-serif", fontWeight: 700, cursor: "pointer" }}>← Volver al inicio</button>
      </div>
    );

    return <HomeScreen onNav={navTo} user={user} darkMode={darkMode} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: "#e9e5f5", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Nunito', sans-serif", padding: "1rem" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        button:active { transform: scale(0.97); }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: #D0B8FF; border-radius: 4px; }
      `}</style>
      <div style={{ width: "100%", maxWidth: 390, background: cardBg, borderRadius: "32px", overflow: "hidden", boxShadow: "0 24px 64px rgba(124,92,191,0.25)", minHeight: 700, display: "flex", flexDirection: "column", position: "relative" }}>
        {/* Status bar */}
        <div style={{ background: "linear-gradient(135deg, #7C5CBF, #FF6B9D)", padding: "0.75rem 1.25rem 0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "white", fontWeight: 900, fontSize: "1.1rem" }}>🌸 Mundo Párvulo</span>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.85rem" }}>⭐ {user.points}</span>
            <button onClick={() => setDarkMode(d => !d)} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: "8px", padding: "0.3rem 0.5rem", color: "white", cursor: "pointer", fontSize: "0.9rem" }}>{darkMode ? "☀️" : "🌙"}</button>
          </div>
        </div>

        {/* Back button */}
        {screen !== "home" && tab !== "home" && tab !== "perfil" && (
          <div style={{ padding: "0.75rem 1.25rem 0", background: bg }}>
            <button onClick={() => { setScreen("home"); setGameMode(null); setTab("home"); }} style={{ background: "none", border: "none", color: "#7C5CBF", fontFamily: "'Nunito', sans-serif", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.9rem", padding: 0 }}>
              ← Inicio
            </button>
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, padding: "1.25rem", overflowY: "auto", background: bg }}>
          {renderScreen()}
        </div>

        {/* Bottom nav */}
        <div style={{ background: cardBg, borderTop: "1px solid #E8D8FF", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", padding: "0.5rem 0.25rem" }}>
          {[
            { id: "home", icon: "🏠", label: "Inicio" },
            { id: "juegos_tab", icon: "🎮", label: "Juegos" },
            { id: "eval_tab", icon: "✏️", label: "Tests" },
            { id: "perfil", icon: "👩‍🎓", label: "Perfil" },
          ].map(t => (
            <button key={t.id} onClick={() => {
              if (t.id === "home") { setTab("home"); setScreen("home"); setGameMode(null); }
              else if (t.id === "juegos_tab") { setTab("modules"); setScreen("juegos"); setGameMode(null); }
              else if (t.id === "eval_tab") { setTab("modules"); setScreen("evaluaciones"); setGameMode(null); }
              else if (t.id === "perfil") { setTab("perfil"); setScreen("perfil"); }
            }} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.2rem", padding: "0.4rem" }}>
              <span style={{ fontSize: "1.3rem" }}>{t.icon}</span>
              <span style={{ fontSize: "0.7rem", fontFamily: "'Nunito', sans-serif", fontWeight: 700, color: (tab === t.id || (t.id === "juegos_tab" && screen === "juegos") || (t.id === "eval_tab" && screen === "evaluaciones")) ? "#7C5CBF" : "#aaa" }}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
