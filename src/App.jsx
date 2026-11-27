import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  AudioLines,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  FileAudio,
  FileImage,
  FileText,
  Filter,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Music2,
  Pause,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
  Youtube,
} from "lucide-react";
import {
  initialSubmissions,
  municipalities,
  resourceKinds,
  resources,
  rhythms,
  teachingGuides,
} from "/data.js";
import { createGuidePdf, downloadPdf } from "./utils/pdf.js";

const navItems = [
  { label: "Inicio", target: "inicio" },
  { label: "Repositorio Dancístico", target: "repositorio" },
  { label: "Kit pedagógico (docentes)", target: "kit" },
  { label: "Aportar investigación", target: "aportar" },
];

const legalCopy = {
  privacy: {
    title: "Política de tratamiento de datos",
    eyebrow: "Ley 1581 de 2012 · Habeas Data",
    body: [
      "Este prototipo no envía ni almacena tus datos personales en un servidor. Al enviar el formulario, la información y el archivo seleccionado se conservan únicamente en la memoria de esta pestaña para mostrar el flujo de revisión.",
      "En una implementación conectada, el responsable del tratamiento, sus datos de contacto, finalidades, canales para ejercer derechos y plazos de conservación deben publicarse antes de recibir aportes reales. La autorización debe ser previa, expresa e informada.",
      "No incluyas información sensible ni datos o imágenes de niñas, niños o adolescentes. Para documentar una actividad escolar se requiere autorización válida de sus representantes legales y el cumplimiento de las salvaguardas aplicables.",
    ],
  },
  terms: {
    title: "Términos y condiciones",
    eyebrow: "Acceso abierto y participación",
    body: [
      "El repositorio de demostración ofrece materiales educativos de consulta gratuita. Los recursos están sujetos a la licencia que aparece en su ficha y a la atribución indicada.",
      "Los aportes enviados pasan por revisión editorial antes de aparecer en el repositorio. La aprobación no se ejecuta en un servidor en esta versión de demostración.",
      "Quien aporta declara contar con los derechos y autorizaciones necesarios sobre el material remitido. La publicación y el tratamiento de datos deben respaldarse con políticas y procesos operativos implementados por el responsable del proyecto.",
    ],
  },
  license: {
    title: "Licenciamiento abierto",
    eyebrow: "Creative Commons CC BY-SA 4.0",
    body: [
      "La licencia permite compartir y adaptar el material, incluso con fines comerciales, siempre que se otorgue crédito adecuado, se incluya un enlace a la licencia y se indiquen los cambios.",
      "Si se remezcla o transforma el material, la contribución resultante debe distribuirse bajo la misma licencia. No deben imponerse restricciones legales o tecnológicas adicionales.",
      "Algunos materiales de terceros pueden tener condiciones distintas. Verifica siempre la atribución y la licencia en la ficha documental antes de reutilizarlos.",
    ],
  },
};

function BrandMark() {
  return (
    <a className="brand" href="#inicio" aria-label="Patrimonio Dancístico, ir al inicio">
      <span className="brand-symbol" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">
        Danza<span>Viva</span>
        <small>FRONTERA · ARCHIVO ABIERTO</small>
      </span>
    </a>
  );
}

function Modal({ title, eyebrow, onClose, children, wide = false }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={`modal ${wide ? "modal-wide" : ""}`}
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-heading">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 id="modal-title">{title}</h2>
          </div>
          <button ref={closeButtonRef} className="icon-button" onClick={onClose} aria-label="Cerrar ventana">
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading" id={id}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ResourceCard({ item, onOpen }) {
  return (
    <article className={`resource-card card-${item.color}`}>
      <div className="card-art" aria-hidden="true">
        <span className="art-sun" />
        <span className="art-ribbon ribbon-one" />
        <span className="art-ribbon ribbon-two" />
        <span className="art-label">MEMORIA VIVA · {item.year}</span>
        <Music2 className="art-note" size={27} strokeWidth={1.5} />
      </div>
      <div className="resource-card-body">
        <div className="card-tags">
          <span className="tag">{item.kind}</span>
          <span className="location-tag"><MapPin size={12} />{item.municipality}</span>
        </div>
        <h3>{item.title}</h3>
        <p className="resource-subtitle">{item.subtitle}</p>
        <p className="resource-excerpt">{item.excerpt}</p>
        <div className="resource-attribution">
          <span>Por {item.author}</span>
        </div>
        <div className="card-footer">
          <span className="license-mini"><span>CC</span> BY-SA 4.0</span>
          <button className="text-link" onClick={() => onOpen(item)}>
            Explorar ficha <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

function RhythmPlayer() {
  const [playing, setPlaying] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const contextRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
      if (contextRef.current && contextRef.current.state !== "closed") {
        contextRef.current.close();
      }
    },
    [],
  );

  const toggle = async () => {
    if (playing) {
      window.clearTimeout(timeoutRef.current);
      if (contextRef.current && contextRef.current.state !== "closed") {
        await contextRef.current.close();
      }
      contextRef.current = null;
      setPlaying(false);
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      setUnsupported(true);
      return;
    }
    const context = new AudioContextClass();
    contextRef.current = context;
    await context.resume();
    setUnsupported(false);
    setPlaying(true);

    const beatLength = 0.42;
    for (let beat = 0; beat < 16; beat += 1) {
      const start = context.currentTime + beat * beatLength;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = beat % 4 === 0 ? "triangle" : "sine";
      oscillator.frequency.value = beat % 4 === 0 ? 145 : beat % 2 === 0 ? 420 : 290;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(beat % 4 === 0 ? 0.13 : 0.055, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.15);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.16);
    }
    timeoutRef.current = window.setTimeout(async () => {
      if (context.state !== "closed") await context.close();
      if (contextRef.current === context) contextRef.current = null;
      setPlaying(false);
    }, beatLength * 16 * 1000 + 100);
  };

  return (
    <div className="audio-player">
      <button
        className="audio-play"
        onClick={toggle}
        aria-label={playing ? "Pausar muestra rítmica" : "Reproducir muestra rítmica"}
      >
        {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
      </button>
      <div className="audio-track">
        <div className={`audio-wave ${playing ? "wave-playing" : ""}`} aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <i key={index} style={{ "--wave-height": `${10 + ((index * 17) % 18)}px` }} />
          ))}
        </div>
        <span>{playing ? "Muestra rítmica en reproducción" : "Pulso de referencia · demostración"}</span>
      </div>
      <span className="audio-duration">0:07</span>
      {unsupported && <span className="sr-only" role="status">Este navegador no admite reproducción de audio.</span>}
    </div>
  );
}

function ResourceDetail({ item, onClose, onViewPdf }) {
  const paragraphs = [
    item.history,
    item.symbolism,
    item.steps,
    `Recurso documentado por ${item.author}. Municipio: ${item.municipality}.`,
  ];

  return (
    <Modal title={item.title} eyebrow={`${item.kind} · ${item.municipality}`} onClose={onClose} wide>
      <div className="detail-layout">
        <div className="detail-main">
          <div className={`detail-cover card-${item.color}`}>
            <span className="eyebrow">ARCHIVO DE DANZA · {item.year}</span>
            <Music2 size={54} strokeWidth={1.25} />
            <p>{item.subtitle}</p>
          </div>
          <div className="detail-copy">
            <h3>Una historia en movimiento</h3>
            <p>{item.history}</p>
            <h3>Vestuario, pasos y simbología</h3>
            <p>{item.symbolism}</p>
            <h3>Planimetría y exploración</h3>
            <p>{item.steps}</p>
          </div>
        </div>
        <aside className="detail-aside">
          <div className="detail-meta">
            <span className="eyebrow">FICHA DOCUMENTAL</span>
            <p><MapPin size={15} /> {item.municipality}, Norte de Santander</p>
            <p><Clock3 size={15} /> {item.duration}</p>
            <p><BookOpen size={15} /> {item.kind} · {item.year}</p>
            <p className="detail-author">Atribución<br /><strong>{item.author}</strong></p>
          </div>
          <div className="license-box">
            <ShieldCheck size={18} />
            <div><strong>Uso abierto</strong><span>Creative Commons CC BY-SA 4.0</span></div>
          </div>
          <div className="audio-box">
            <span className="eyebrow"><AudioLines size={13} /> ESCUCHA EL PULSO</span>
            <RhythmPlayer />
            <small>Muestra sintética de referencia; no es una grabación de campo ni un MP3 de archivo.</small>
          </div>
          <div className="pdf-actions">
            <button className="button button-dark button-full" onClick={() => onViewPdf(item)}>
              <FileText size={17} /> Vista previa PDF
            </button>
            <button
              className="button button-outline button-full"
              onClick={() => downloadPdf(item.fileLabel, paragraphs)}
            >
              <ArrowDownToLine size={17} /> Descargar ficha
            </button>
          </div>
          <div className="social-card">
            <span className="social-mark"><Play size={14} fill="currentColor" /></span>
            <div>
              <strong>¿Vienes de un Reel o Short?</strong>
              <span>Esta ficha amplía la investigación detrás del microcontenido.</span>
            </div>
          </div>
        </aside>
      </div>
    </Modal>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [rhythmFilter, setRhythmFilter] = useState("");
  const [municipalityFilter, setMunicipalityFilter] = useState("");
  const [kindFilter, setKindFilter] = useState("");
  const [selectedResource, setSelectedResource] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);
  const [legalDialog, setLegalDialog] = useState(null);
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [file, setFile] = useState(null);
  const [formNotice, setFormNotice] = useState("");
  const [formError, setFormError] = useState("");
  const [showAllSubmissions, setShowAllSubmissions] = useState(false);

  const matchingResources = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    return resources.filter((item) => {
      const searchable = `${item.title} ${item.subtitle} ${item.author} ${item.excerpt}`.toLocaleLowerCase("es");
      return (
        (!normalizedQuery || searchable.includes(normalizedQuery)) &&
        (!rhythmFilter || item.rhythm === rhythmFilter) &&
        (!municipalityFilter || item.municipality === municipalityFilter) &&
        (!kindFilter || item.kind === kindFilter)
      );
    });
  }, [query, rhythmFilter, municipalityFilter, kindFilter]);

  useEffect(() => {
    if (!pdfPreview) return undefined;
    const url = URL.createObjectURL(
      createGuidePdf(pdfPreview.fileLabel, [
        pdfPreview.history,
        pdfPreview.symbolism,
        pdfPreview.steps,
        `Atribución: ${pdfPreview.author}`,
      ]),
    );
    setPdfPreview((current) => ({ ...current, url }));
    return () => URL.revokeObjectURL(url);
  }, [pdfPreview?.id]);

  const navigate = (target) => {
    setMobileMenuOpen(false);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  const submitContribution = (event) => {
    event.preventDefault();
    setFormNotice("");
    setFormError("");
    const formData = new FormData(event.currentTarget);
    const selectedFile = file;
    if (!selectedFile) {
      setFormError("Selecciona el archivo que quieres aportar.");
      return;
    }
    if (selectedFile.size > 20 * 1024 * 1024) {
      setFormError("El archivo supera el límite de 20 MB.");
      return;
    }
    const acceptedType =
      selectedFile.type === "application/pdf" ||
      selectedFile.type.startsWith("audio/") ||
      selectedFile.type.startsWith("image/");
    if (!acceptedType) {
      setFormError("Formato no admitido. Adjunta un PDF, audio o imagen.");
      return;
    }
    setSubmissions((current) => [
      {
        id: `aporte-${Date.now()}`,
        name: formData.get("fullName"),
        email: formData.get("email"),
        role: formData.get("role"),
        municipality: formData.get("municipality"),
        title: formData.get("title"),
        evidence: formData.get("evidence"),
        fileName: selectedFile.name,
        fileType: selectedFile.type || "Archivo adjunto",
        submittedAt: "Ahora",
        status: "Pendiente",
      },
      ...current,
    ]);
    setFormNotice("¡Gracias por compartir memoria! Tu aporte quedó Pendiente de revisión por el Comité de Curaduría en esta demostración.");
    setFile(null);
    event.currentTarget.reset();
    setShowAllSubmissions(true);
  };

  const reviewSubmission = (id, status) => {
    setSubmissions((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  const pendingCount = submissions.filter((item) => item.status === "Pendiente").length;
  const visibleSubmissions = showAllSubmissions
    ? submissions
    : submissions.filter((item) => item.status === "Pendiente");

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <BrandMark />
          <button
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav ${mobileMenuOpen ? "nav-open" : ""}`} aria-label="Navegación principal">
            {navItems.map((item) => (
              <button key={item.target} onClick={() => navigate(item.target)}>{item.label}</button>
            ))}
            <button className="curation-nav" onClick={() => navigate("curaduria")}>
              <ShieldCheck size={15} /> Panel curaduría
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-grid">
            <div className="hero-copy">
                  <div className="hero-kicker"><span /> UN ARCHIVO HECHO ENTRE TODOS</div>
                  <h1>Descubre la verdadera<br />historia detrás de<br /><em>nuestras danzas.</em></h1>
              <p className="hero-description">
                Un viaje por la memoria, los ritmos y las voces que dan identidad a Cúcuta y Los Patios.
                Tradición viva, investigación abierta, frontera compartida.
              </p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => navigate("repositorio")}>
                  Explorar Archivo Web <ArrowRight size={17} />
                </button>
                <button
                  className="button button-quiet"
                  onClick={() => downloadPdf(teachingGuides[0].title, [teachingGuides[0].description, "Pregunta inicial: ¿qué historias cuenta el zapateo en nuestra comunidad?", "Actividad: escucha, entrevista y dibuja una trayectoria de movimiento.", "Cierre: atribuye las voces y comparte tus hallazgos con respeto."])}
                >
                  <ArrowDownToLine size={17} /> Descargar Guía Docente
                </button>
              </div>
              <div className="hero-proof">
                <span className="proof-avatars" aria-hidden="true"><i>M</i><i>D</i><i>+</i></span>
                <span>Memoria compartida por <strong>sabedores, docentes y jóvenes</strong></span>
              </div>
            </div>
            <div className="hero-art" aria-label="Ilustración abstracta inspirada en el movimiento de la danza">
              <div className="art-backdrop" />
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-person person-back"><span className="person-head" /><span className="person-body" /><span className="person-skirt" /></div>
              <div className="art-person person-front"><span className="person-head" /><span className="person-body" /><span className="person-skirt" /></div>
              <div className="hero-art-note note-top"><Music2 size={16} /> CUERPO + TERRITORIO</div>
              <div className="hero-art-note note-bottom"><span>01</span> Bambuco zapateado · Norte de Santander</div>
              <span className="art-sparkle sparkle-one">✳</span>
              <span className="art-sparkle sparkle-two">✳</span>
            </div>
          </div>
          <div className="scroll-cue"><ArrowDown size={14} /> DESLIZA PARA EXPLORAR</div>
        </section>

        <section className="social-bridge" aria-label="Acceso desde redes sociales">
          <div className="bridge-icon"><Play size={18} fill="currentColor" /></div>
          <div className="bridge-copy">
            <strong>¿Vienes de TikTok, Reels o Shorts?</strong>
            <span>El video es solo el comienzo. Aquí encuentras la investigación completa del Bambuco Zapateado.</span>
          </div>
          <button className="bridge-link" onClick={() => setSelectedResource(resources[0])}>
            Ver la historia completa <ArrowRight size={16} />
          </button>
        </section>

        <section className="repository-section section-pad" id="repositorio">
          <SectionHeading
            eyebrow="01 — ARCHIVO ABIERTO"
            title="Un territorio, muchas maneras de bailar."
            description="Investiga, escucha y comparte. Cada ficha tiene contexto, autoría y materiales de libre consulta."
          />
          <div className="repository-tools" role="search" aria-label="Buscar y filtrar recursos">
            <label className="search-field">
              <Search size={18} />
              <input
                type="search"
                placeholder="Busca una danza, una historia o un autor..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Buscar en el repositorio"
              />
            </label>
            <label className="filter-field">
              <span className="sr-only">Filtrar por danza o ritmo</span>
              <select value={rhythmFilter} onChange={(event) => setRhythmFilter(event.target.value)}>
                <option value="">Todas las danzas</option>
                {rhythms.map((rhythm) => <option key={rhythm}>{rhythm}</option>)}
              </select><ChevronDown size={15} />
            </label>
            <label className="filter-field">
              <span className="sr-only">Filtrar por municipio</span>
              <select value={municipalityFilter} onChange={(event) => setMunicipalityFilter(event.target.value)}>
                <option value="">Todos los municipios</option>
                {municipalities.map((municipality) => <option key={municipality}>{municipality}</option>)}
              </select><ChevronDown size={15} />
            </label>
            <label className="filter-field">
              <span className="sr-only">Filtrar por tipo de recurso</span>
              <select value={kindFilter} onChange={(event) => setKindFilter(event.target.value)}>
                <option value="">Todos los formatos</option>
                {resourceKinds.map((kind) => <option key={kind}>{kind}</option>)}
              </select><ChevronDown size={15} />
            </label>
          </div>
          <div className="results-caption">
            <span><Filter size={14} /> {matchingResources.length} {matchingResources.length === 1 ? "recurso encontrado" : "recursos encontrados"}</span>
            <span>Contenido de demostración <span className="caption-dot">·</span> Sin registro</span>
          </div>
          {matchingResources.length ? (
            <div className="resource-grid">
              {matchingResources.map((item) => (
                <ResourceCard key={item.id} item={item} onOpen={setSelectedResource} />
              ))}
            </div>
          ) : (
            <div className="empty-state"><Search size={24} /><h3>No encontramos esa historia (todavía).</h3><p>Prueba otra palabra o elimina alguno de los filtros.</p></div>
          )}
          <div className="repository-footnote"><Sparkles size={16} /> ¿Eres portador de otra versión? <button onClick={() => navigate("aportar")}>Ayúdanos a ampliar el archivo <ArrowRight size={14} /></button></div>
        </section>

        <section className="manifesto-band">
          <div className="manifesto-stamp"><Heart size={28} /></div>
          <blockquote>“La tradición no se queda quieta.<br /><em>Se mueve con quienes la cuentan.”</em></blockquote>
          <span>MEMORIA · MOVIMIENTO · TERRITORIO</span>
        </section>

        <section className="education-section section-pad" id="kit">
          <div className="education-layout">
            <div className="education-intro">
              <span className="eyebrow">02 — PARA EL AULA</span>
              <h2>Ideas que salen<br />del archivo <em>y cobran vida.</em></h2>
              <p>Material listo para llevar la danza, la memoria oral y la identidad fronteriza a tu clase.</p>
              <div className="teacher-note">
                <span className="teacher-icon"><BookOpen size={19} /></span>
                <span>Sin formularios ni barreras.<br /><strong>Descarga y adapta a tu grupo.</strong></span>
              </div>
              <button className="button button-dark" onClick={() => navigate("aportar")}>
                <Plus size={16} /> Envía tu muestra escolar
              </button>
            </div>
            <div className="guide-list">
              {teachingGuides.map((guide) => (
                <article className={`guide-card guide-${guide.color}`} key={guide.id}>
                  <div className="guide-number">{guide.number}</div>
                  <div className="guide-details">
                    <span className="eyebrow">{guide.format}</span>
                    <h3>{guide.title}</h3>
                    <p>{guide.description}</p>
                    <div className="guide-bottom">
                      <div className="topic-list">{guide.topics.map((topic) => <span key={topic}>{topic}</span>)}</div>
                      <button
                        className="download-guide"
                        aria-label={`Descargar guía: ${guide.title}`}
                        onClick={() => downloadPdf(guide.title, [guide.description, `Público: ${guide.topics[0]}. Duración: ${guide.topics[1]}.`, "Inicio: pregunta al grupo qué bailes y músicas reconocen en su comunidad.", "Exploración: escucha, entrevista, dibuja y documenta las fuentes consultadas.", "Cierre: comparte lo aprendido, atribuye las voces y acuerda cómo cuidar los registros."])}
                      ><ArrowDownToLine size={16} /> PDF</button>
                    </div>
                  </div>
                </article>
              ))}
              <div className="guide-license"><ShieldCheck size={15} /> Recursos educativos abiertos · CC BY-SA 4.0</div>
            </div>
          </div>
        </section>

        <section className="contribute-section section-pad" id="aportar">
          <div className="contribute-layout">
            <div className="contribute-intro">
              <span className="eyebrow">03 — MEMORIA COLABORATIVA</span>
              <h2>Tu voz también<br />hace parte <em>del archivo.</em></h2>
              <p>¿Tienes una historia, una partitura o una experiencia de aula? Este territorio se cuenta mejor entre todos.</p>
              <div className="contribute-steps">
                <div><span>1</span><p><strong>Comparte</strong><br />Cuéntanos qué encontraste.</p></div>
                <div><span>2</span><p><strong>Curamos</strong><br />El comité revisa el material.</p></div>
                <div><span>3</span><p><strong>Publicamos</strong><br />Con tu autoría, en abierto.</p></div>
              </div>
            </div>
            <form className="contribution-form" onSubmit={submitContribution}>
              <div className="form-heading">
                <span className="eyebrow">FORMULARIO DE APORTE</span>
                <span className="required-note">* Campos obligatorios</span>
              </div>
              <div className="form-demo-notice"><CircleHelp size={15} /> Prototipo de demostración: los datos y archivos no se envían a un servidor.</div>
              {formNotice && <div className="form-success" role="status"><CheckCircle2 size={19} />{formNotice}</div>}
              {formError && <div className="form-error" role="alert">{formError}</div>}
              <div className="form-row">
                <label>Nombre completo *<input name="fullName" autoComplete="name" required maxLength={120} placeholder="¿Cómo te llamas?" /></label>
                <label>Correo electrónico *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="tu@correo.com" /></label>
              </div>
              <div className="form-row">
                <label>Tu rol *<span className="select-wrap"><select name="role" required defaultValue=""><option value="" disabled>Selecciona tu rol</option><option>Sabedor</option><option>Investigador</option><option>Docente</option></select><ChevronDown size={15} /></span></label>
                <label>Municipio *<span className="select-wrap"><select name="municipality" required defaultValue=""><option value="" disabled>Selecciona municipio</option><option>Cúcuta</option><option>Los Patios</option><option>Otro municipio</option></select><ChevronDown size={15} /></span></label>
              </div>
              <label>Título del aporte *<input name="title" required maxLength={180} placeholder="Ej. Relatos del bambuco en mi vereda" /></label>
              <label>Fuentes o evidencia histórica *<textarea name="evidence" required maxLength={1200} rows={3} placeholder="Cuéntanos de dónde viene esta historia: testimonios, archivos, bibliografía..." /></label>
              <div className="file-drop">
                <input
                  id="contribution-file"
                  type="file"
                  accept=".pdf,.mp3,.wav,.m4a,.jpg,.jpeg,.png,.webp,application/pdf,audio/*,image/*"
                  onChange={(event) => { setFile(event.target.files?.[0] || null); setFormError(""); }}
                  aria-label="Adjuntar archivo PDF, audio o imagen"
                />
                <label htmlFor="contribution-file" className="file-drop-content">
                  <span className="upload-icon"><Upload size={19} /></span>
                  <span><strong>{file ? file.name : "Adjunta tu archivo"}</strong><small>{file ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · ${file.type || "Archivo"}` : "PDF, MP3, WAV o imágenes · Máximo 20 MB"}</small></span>
                  {file ? <CheckCircle2 className="file-check" size={19} /> : <span className="browse-file">Buscar</span>}
                </label>
              </div>
              <label className="consent-row">
                <input type="checkbox" name="privacyConsent" required />
                <span>Autorizo el tratamiento de mis datos personales según la <button type="button" className="inline-link" onClick={() => setLegalDialog("privacy")}>Política de Privacidad</button> y la Ley 1581 de 2012. *</span>
              </label>
              <label className="consent-row">
                <input type="checkbox" name="licenseConsent" required />
                <span>Declaro tener derechos para aportar este material y acepto su atribución y publicación bajo <button type="button" className="inline-link" onClick={() => setLegalDialog("license")}>CC BY-SA 4.0</button> (Ley 23 de 1982). Confirmo que no incluye imágenes ni datos de menores sin autorización (Ley 1098 de 2006). *</span>
              </label>
              <button className="button button-primary submit-button" type="submit">Enviar aporte <ArrowRight size={17} /></button>
              <p className="form-privacy"><ShieldCheck size={13} /> En el sitio conectado, tu aporte quedará pendiente de revisión antes de publicarse.</p>
            </form>
          </div>
        </section>

        <section className="curation-section section-pad" id="curaduria">
          <div className="curation-top">
            <div>
              <span className="eyebrow">04 — COMITÉ EDITORIAL</span>
              <h2>Curaduría con <em>cuidado.</em></h2>
              <p>Un espacio de demostración para revisar los aportes de la comunidad.</p>
            </div>
            <div className="curation-counter"><span>{pendingCount.toString().padStart(2, "0")}</span><small>PENDIENTES</small></div>
          </div>
          <div className="curation-demo-warning"><ShieldCheck size={16} /><span><strong>Vista de demostración:</strong> este panel no tiene autenticación. No lo uses para revisar aportes reales ni datos personales.</span></div>
          <div className="submission-list">
            {visibleSubmissions.length ? visibleSubmissions.map((submission) => (
              <article className={`submission-card ${submission.status !== "Pendiente" ? "submission-reviewed" : ""}`} key={submission.id}>
                <div className="submission-file-icon">{submission.fileType.startsWith("audio/") ? <FileAudio size={19} /> : submission.fileType.startsWith("image/") ? <FileImage size={19} /> : <FileText size={19} />}</div>
                <div className="submission-main">
                  <div className="submission-title-row"><h3>{submission.title}</h3><span className={`status-chip status-${submission.status.toLowerCase().replace(/\s+/g, "-")}`}>{submission.status}</span></div>
                  <p>{submission.name} <span>·</span> {submission.role} <span>·</span> {submission.municipality}</p>
                  <p className="submission-evidence">{submission.evidence}</p>
                  <span className="submission-file"><FileText size={13} /> {submission.fileName} <span>·</span> {submission.submittedAt}</span>
                </div>
                {submission.status === "Pendiente" ? (
                  <div className="submission-actions">
                    <button className="approve-button" onClick={() => reviewSubmission(submission.id, "Aprobado y publicado")}><Check size={15} /> Aprobar y publicar</button>
                    <button className="reject-button" onClick={() => reviewSubmission(submission.id, "Rechazado")} aria-label={`Rechazar ${submission.title}`}><X size={17} /> Rechazar</button>
                  </div>
                ) : <span className="reviewed-note">{submission.status === "Rechazado" ? "Revisión registrada" : "Publicado en la demostración"}</span>}
              </article>
            )) : (
              <div className="empty-state"><CheckCircle2 size={25} /><h3>Todo al día.</h3><p>No hay aportes pendientes por revisar.</p></div>
            )}
          </div>
          {submissions.some((item) => item.status !== "Pendiente") && (
            <button className="show-pending-button" onClick={() => setShowAllSubmissions((show) => !show)}>
              {showAllSubmissions ? "Ver solo pendientes" : "Ver aportes revisados"} <ArrowRight size={14} />
            </button>
          )}
        </section>

        <section className="closing-cta">
          <div className="closing-flower" aria-hidden="true">✳</div>
          <span className="eyebrow">LA MEMORIA SE MUEVE CONTIGO</span>
          <h2>¿Qué historia <em>vamos a bailar hoy?</em></h2>
          <button className="button button-light" onClick={() => navigate("repositorio")}>Volver al archivo <ArrowRight size={16} /></button>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandMark />
            <p>Un ecosistema transmedia para investigar, salvaguardar y compartir el patrimonio dancístico fronterizo.</p>
          </div>
          <div className="footer-credit">
            <span className="eyebrow">UN PROYECTO DE</span>
            <strong>Programa de Ingeniería Multimedia</strong>
            <span>Cúcuta y su área metropolitana · Norte de Santander, Colombia</span>
          </div>
          <div className="footer-social">
            <span className="eyebrow">SIGUE EL MOVIMIENTO</span>
            <div><a href="https://www.instagram.com/" aria-label="Instagram (sitio externo)" target="_blank" rel="noreferrer"><Instagram size={17} /></a><a href="https://www.youtube.com/" aria-label="YouTube (sitio externo)" target="_blank" rel="noreferrer"><Youtube size={18} /></a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} DanzaViva Frontera · Archivo abierto, memoria compartida.</span>
          <div>
            <button onClick={() => setLegalDialog("terms")}>Términos y condiciones</button>
            <button onClick={() => setLegalDialog("privacy")}>Tratamiento de datos</button>
            <button onClick={() => setLegalDialog("license")}>Licenciamiento abierto</button>
          </div>
        </div>
      </footer>

      {selectedResource && !pdfPreview && (
        <ResourceDetail item={selectedResource} onClose={() => setSelectedResource(null)} onViewPdf={setPdfPreview} />
      )}
      {pdfPreview && (
        <Modal title={pdfPreview.fileLabel} eyebrow="VISTA PREVIA · PDF" onClose={() => setPdfPreview(null)} wide>
          {pdfPreview.url ? (
            <iframe className="pdf-frame" src={pdfPreview.url} title={`Vista previa de ${pdfPreview.fileLabel}`} />
          ) : <div className="pdf-loading">Preparando vista previa…</div>}
          <div className="pdf-modal-actions">
            <button className="button button-outline" onClick={() => downloadPdf(pdfPreview.fileLabel, [pdfPreview.history, pdfPreview.symbolism, pdfPreview.steps])}><ArrowDownToLine size={16} /> Descargar PDF</button>
            <button className="text-link" onClick={() => setPdfPreview(null)}>Volver a la ficha <ArrowLeft size={15} /></button>
          </div>
        </Modal>
      )}
      {legalDialog && (
        <Modal title={legalCopy[legalDialog].title} eyebrow={legalCopy[legalDialog].eyebrow} onClose={() => setLegalDialog(null)}>
          <div className="legal-body">{legalCopy[legalDialog].body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="legal-disclaimer"><CircleHelp size={16} /> Texto informativo para el prototipo. Requiere revisión y adaptación por el responsable del proyecto antes de su uso real.</div>
          <button className="button button-dark legal-close" onClick={() => setLegalDialog(null)}>Entendido <Check size={16} /></button>
        </Modal>
      )}
    </>
  );
}

export default App;
