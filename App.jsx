import { useState, useRef, useCallback } from "react";

// ================================================================
// COLORES DE MARCA
// ================================================================
const G_PRIMARY  = "#1b8a40";
const G_DARK     = "#0d5c28";
const G_LIGHT_BG = "#f0f9f3";
const YELLOW     = "#f5c400";
const ORANGE_TAG = "#c26000";

// ================================================================
// DATOS EDITABLES
// ================================================================
const PHONE = "664 871 484";
const BRAND = "MejoramosTuLuz";

const NAV_LINKS = ["Luz","Gas","Luz+Gas","Comparador de tarifas","Calculadora de factura","Contrata"];

const PLANS = [
  {
    badge:"2 años", badgeColor:G_PRIMARY, title:"Plan Ahorro Inteligente",
    desc:"+ 9 euros en 300 de descuento en tu Factura Plan Bienvenido. ¡Mejor precio automático! Paga menos durante las horas de mayor consumo*",
    sub:"Precio fijo del mismo durante 9 años.",
  },
  {
    badge:"10 años precio fijo", badgeColor:G_PRIMARY, title:"Plan Supertranquilidad",
    desc:"20% Dto. en el precio de energía + 5% bono sostenible. Luz a precio Fijo 24h para lo que pase que pase.",
    sub:"El mismo precio toda la vida, con estabilidad garantizada durante 10 años.",
  },
  {
    badge:"100€ dto mes", badgeColor:ORANGE_TAG, title:"Plan Estable",
    desc:"24 Dto. en el precio de energía en las horas de menor consumo. La estabilidad que además te devuelve dinero.",
    sub:"Con 100€ de cashback para ahorrar desde el primer mes.",
  },
];

const BENEFITS = [
  { icon:"🌿", title:"Energía 100% sostenible", desc:"Toda nuestra electricidad proviene de fuentes 100% renovables." },
  { icon:"🔓", title:"Sin Permanencia en Luz", desc:"Cámbiarte al plan que quieras, cuando lo desees." },
  { icon:"📱", title:"Gestión online", desc:"Accede a todos tus servicios y consulta tu consumo en tiempo real." },
  { icon:"📊", title:"Conoce tu consumo", desc:"Toma mejores decisiones con información detallada de tu gasto." },
];

const FAQS = [
  { q:"¿Qué tarifas de luz están disponibles?", a:"Ofrecemos tarifas de precio fijo, precio variable y tarifas 24h. En todos los casos la energía es 100% renovable." },
  { q:"¿Qué compañía de luz me ofrece el mejor precio por kWh?", a:"Depende de tu consumo. Usa nuestro comparador para calcular tu tarifa personalizada." },
  { q:"¿Con qué compañía contratar la luz para ahorrar?", a:"Podemos ayudarte a ahorrar gracias a la comparación entre todas las compañías y nuestros planes sin permanencia." },
  { q:"¿Iberdrola tiene tarifas de luz más baratas que otras compañías?", a:"Nuestras tarifas son competitivas y siempre incluyen energía 100% sostenible sin coste adicional." },
  { q:"¿Qué diferencias hay entre las distintas comercializadoras?", a:"Varía en precio, estabilidad del contrato, atención al cliente y tipo de energía suministrada." },
  { q:"¿Qué documentación necesito para contratar la luz o el gas?", a:"DNI/NIE y CUPS de tu suministro. Si es un alta nueva, también el Certificado de Instalación Eléctrica (CIE)." },
  { q:"¿Qué hago si quiero cambiarme de compañía?", a:"Solo necesitas tu DNI y CUPS. Gestionamos el cambio sin cortes de suministro." },
  { q:"¿Cuánto tarda el alta de luz?", a:"Normalmente entre 24 y 72 horas laborables." },
  { q:"¿Cómo puedo consultar y descargar mis facturas online?", a:"Desde tu área de cliente puedes descargar todas tus facturas en cualquier momento." },
  { q:"¿Las tarifas del mercado libre tienen permanencia?", a:"No. Ninguno de nuestros planes incluye permanencia." },
];

// ================================================================
// HELPERS
// ================================================================
function nowStr() {
  return new Date().toLocaleString("es-ES", { dateStyle:"short", timeStyle:"short" });
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,7);
}

// ================================================================
// TEXTOS LEGALES
// ================================================================
const LEGAL_PRIVACIDAD = `POLÍTICA DE PRIVACIDAD IBERDROLA CLIENTES S.A.U.

La presente política de privacidad es aplicable al tratamiento de datos personales que Iberdrola Clientes S.A.U. (en lo sucesivo, "Iberdrola Clientes" o "IBERDROLA"), realiza de sus clientes dentro de sus webs, apps y cualquier otra plataforma digital o medio electrónico, incluido el tratamiento de datos de usuarios de redes sociales y en función de su relación con IBERDROLA. Igualmente, esta política de privacidad es aplicable, según se detalla en cada momento, al tratamiento de datos personales de clientes potenciales relativos a la realización de campañas, organización de eventos y actividades, sorteos y promociones de IBERDROLA.

¿QUIÉN ES EL RESPONSABLE DEL TRATAMIENTO DE SUS DATOS?
IBERDROLA CLIENTES, S.A.U., con C.I.F. A-95758389, domicilio social en Plaza Euskadi, 5, 48009 Bilbao es el Responsable del tratamiento de los datos relativos a los interesados y garantiza su seguridad y tratamiento confidencial, conforme a lo dispuesto en el Reglamento General de Protección de Datos ("RGPD") y cualquier otra normativa que resulte de aplicación. El interesado podrá contactar con el Delegado de Protección de Datos para resolver sus dudas relacionadas con el tratamiento de sus datos personales a través de dpo@iberdrola.es.

¿CON QUÉ FINALIDAD TRATAMOS SUS DATOS PERSONALES?
Dentro de las plataformas digitales de IBERDROLA la recogida y tratamiento de los datos personales del usuario se realizará con las siguientes finalidades: proporcionar acceso y uso a la plataforma digital; gestión de consultas o solicitudes; mejora de la accesibilidad y personalización de la navegación; mostrar publicidad basada en intereses; gestión de la relación contractual y prestación de servicios solicitados; y envío de comunicaciones comerciales si el usuario lo ha consentido.

¿POR CUÁNTO TIEMPO CONSERVAREMOS SUS DATOS?
Los datos personales proporcionados para la contratación de productos y servicios serán tratados durante el tiempo en que la relación contractual permanezca vigente y, como mínimo, un plazo de 3 años posteriores a la baja. Si el usuario lo hubiera consentido, sus datos podrán ser tratados para fines comerciales durante 2 años posteriores a la finalización de sus contratos.

¿CUÁL ES LA LEGITIMACIÓN PARA EL TRATAMIENTO DE SUS DATOS?
La legitimación para el tratamiento de sus datos son los consentimientos obtenidos del usuario o cliente potencial, la derivada del uso de las plataformas digitales, la contratación de productos o servicios, y la normativa aplicable al suministro de electricidad, gas y productos similares.

¿CUÁLES SON SUS DERECHOS CUANDO NOS FACILITA SUS DATOS?
El interesado puede ejercer los derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición al tratamiento de sus datos. Todos estos derechos podrán ser ejercitados mediante escrito dirigido a IBERDROLA CLIENTES, S.A.U. - Att. Responsable Protección de Datos, Apartado de correos nº 1732, 28080 Madrid, o a través de: Teléfono 900 225 235; correo electrónico: protecciondatos.comercial@iberdrola.es; o en cualquiera de los Puntos de Atención.

Para el caso de que el usuario no obtenga la respuesta o satisfacción pretendidas, IBERDROLA le informa de su derecho a interponer una reclamación ante la Agencia Española de Protección de Datos, con domicilio en C/Jorge Juan nº6, 28001 Madrid o a través de Internet en la dirección: http://www.aepd.es/

MEDIDAS DE SEGURIDAD
El acceso a las plataformas digitales se realiza en un entorno seguro. Puede asegurarse que se halla dentro de un entorno seguro por la dirección "url" que comienza por "https".`;

const LEGAL_AVISO = `AVISO LEGAL

En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se exponen a continuación los datos identificativos de la empresa titular de este sitio web:

DATOS IDENTIFICATIVOS
• Denominación Social: AVANTFORCE SL
• Nombre Comercial: MejoramosTuLuz.es
• CIF: B64820442
• Domicilio Social: Avenida de la Gran Vía de Hortaleza, 51, 28043, Madrid.
• Datos Registrales: Inscrita en el Registro Mercantil de Madrid; Hoja Registral: M-460945, Tomo: 25.578, Folio: 158, Sección: 8.
• Teléfono de contacto: 664871484
• Email de contacto: info@mejoramostuluz.es

OBJETO
El presente Aviso Legal regula el uso del sitio web MejoramosTuLuz.es. La navegación por el sitio web de AVANTFORCE SL atribuye la condición de usuario del mismo e implica la aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal, que pueden sufrir modificaciones.

CONDICIONES DE USO
El usuario se compromete a hacer un uso adecuado del sitio web de conformidad con la ley, la buena fe, el orden público, los usos del tráfico y el presente Aviso Legal. El usuario responderá frente a AVANTFORCE SL o frente a terceros, de cualesquiera daños y perjuicios que pudieran causarse como consecuencia del incumplimiento de dicha obligación. Cualquier utilización distinta a la autorizada está expresamente prohibida, facultando a AVANTFORCE SL a denegar o retirar el acceso y su uso en cualquier momento.

PROPIEDAD INTELECTUAL E INDUSTRIAL
Todos los contenidos del sitio web, como textos, fotografías, gráficos, imágenes, iconos, tecnología, software, así como su diseño gráfico y códigos fuente, constituyen una obra cuya propiedad pertenece a AVANTFORCE SL o a sus licenciantes, sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación sobre los mismos.

EXCLUSIÓN DE RESPONSABILIDAD
AVANTFORCE SL no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza derivados de: la falta de disponibilidad, mantenimiento y efectivo funcionamiento de la web; la existencia de virus o programas maliciosos; o el uso ilícito, negligente o fraudulento de los contenidos.

LEGISLACIÓN APLICABLE Y JURISDICCIÓN
Para la resolución de todas las controversias relacionadas con el presente sitio web será de aplicación la legislación española, a la que se someten expresamente las partes, siendo competentes los Juzgados y Tribunales de Madrid.`;

const LEGAL_COOKIES = `POLÍTICA DE COOKIES

¿QUÉ SON LAS COOKIES?
En MejoramosTuLuz.es utilizamos cookies y/o tecnologías similares que almacenan y recuperan información cuando navegas. En general, estas tecnologías pueden servir para finalidades muy diversas, como, por ejemplo, reconocerte como usuario, obtener información sobre tus hábitos de navegación, o personalizar la forma en que se muestra el contenido.

¿QUIÉN ES EL RESPONSABLE DEL USO DE LAS COOKIES EN ESTE SITIO WEB?
El responsable del tratamiento de la información obtenida a través de las cookies es AVANTFORCE SL, con domicilio en Avenida de la Gran Vía de Hortaleza, 51, 28043, Madrid.

¿QUÉ TIPOS DE COOKIES UTILIZA MEJORAMOSTULUZ.ES?
• Cookies Técnicas: Son aquellas necesarias para la navegación y el buen funcionamiento de nuestra página web. Permiten, por ejemplo, controlar el tráfico y la comunicación de datos o utilizar elementos de seguridad.
• Cookies de Preferencias o Personalización: Permiten recordar información para que accedas al servicio con determinadas características (por ejemplo, el idioma).
• Cookies de Análisis o Medición: Son aquellas que nos permiten cuantificar el número de usuarios y realizar el análisis estadístico de la utilización que hacen los usuarios del servicio ofertado.
• Cookies de Publicidad Comportamental: Almacenan información del comportamiento de los usuarios obtenida a través de la observación de sus hábitos de navegación, permitiendo desarrollar un perfil específico para mostrar publicidad.

¿CÓMO PUEDO ACEPTAR, DENEGAR O REVOCAR EL CONSENTIMIENTO PARA EL USO DE COOKIES?
Puede gestionar sus preferencias a través de nuestro panel de configuración. Asimismo, puede bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador:
• Google Chrome: https://support.google.com/chrome/answer/95647?hl=es
• Mozilla Firefox: https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias
• Microsoft Edge: https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09
• Safari (Mac): https://support.apple.com/es-es/guide/safari/sfri11471/mac
• Safari (iPhone/iPad): https://support.apple.com/es-es/HT201265
• Opera: https://help.opera.com/en/latest/web-preferences/#cookies

TRANSFERENCIAS INTERNACIONALES DE DATOS
Puedes informarte de las transferencias a terceros países que, en su caso, realizan los terceros identificados en esta política de cookies en sus correspondientes políticas.

PLAZO DE CONSERVACIÓN
La información será conservada durante el tiempo necesario para cumplir con las finalidades para las que fue recabada, salvo que el usuario revoque su consentimiento o solicite la eliminación de sus datos antes de dicho plazo.

ACTUALIZACIÓN DE LA POLÍTICA DE COOKIES
MejoramosTuLuz.es puede modificar esta Política de Cookies en función de nuevas exigencias legislativas, reglamentarias, o con la finalidad de adaptar dicha política a las instrucciones dictadas por la Agencia Española de Protección de Datos.`;

// ================================================================
// ================================================================
export default function App() {
  const [modal, setModal]         = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [heroTab, setHeroTab]     = useState("luz");
  const [faqOpen, setFaqOpen]     = useState(0);
  const [showAdmin, setShowAdmin] = useState(false);
  const [leads, setLeads]         = useState([]);
  const [toast, setToast]         = useState(null);
  const [loaded, setLoaded]       = useState(false);

  if (!loaded) {
    setLoaded(true);
    (async () => {
      try {
        const r = await window.storage.get("tutarifa_leads");
        if (r && r.value) setLeads(JSON.parse(r.value));
      } catch {}
    })();
  }

  const addLead = useCallback(async (lead) => {
    const entry = { id: uid(), fecha: nowStr(), ...lead };
    setLeads(prev => {
      const next = [...prev, entry];
      (async () => {
        try { await window.storage.set("tutarifa_leads", JSON.stringify(next)); } catch {}
      })();
      return next;
    });
    showToastMsg("✅ ¡Enviado! Nos pondremos en contacto contigo pronto.");
  }, []);

  function showToastMsg(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  if (showAdmin === "ok") {
    return <AdminPanel leads={leads} setLeads={setLeads} onClose={() => setShowAdmin(false)} />;
  }
  if (showAdmin === true) {
    return <AdminLogin onSuccess={() => setShowAdmin("ok")} onClose={() => setShowAdmin(false)} />;
  }

  return (
    <div style={{ fontFamily:"'Nunito Sans',Helvetica,sans-serif" }} className="bg-white min-h-screen text-gray-800">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap"/>

      {/* TOAST */}
      {toast && (
        <div className="fixed top-5 left-1/2 z-[200] bg-gray-900 text-white text-sm font-semibold px-6 py-3 rounded-full shadow-xl"
          style={{ transform:"translateX(-50%)" }}>
          {toast}
        </div>
      )}

      {/* LEGAL MODAL OVERLAY */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 px-4 overflow-y-auto"
          style={{ backgroundColor:"rgba(0,0,0,0.55)" }}
          onClick={() => setLegalModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative overflow-hidden my-4"
            onClick={e => e.stopPropagation()}>
            <div className="h-2 w-full" style={{ backgroundColor:G_PRIMARY }}/>
            <button onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold z-10">✕</button>
            <div className="px-8 py-6 max-h-[80vh] overflow-y-auto">
              <h2 className="font-black text-lg text-gray-800 mb-4" style={{ color:G_PRIMARY }}>{legalModal.title}</h2>
              <div className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">{legalModal.content}</div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL OVERLAY */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 px-4 overflow-y-auto"
          style={{ backgroundColor:"rgba(0,0,0,0.55)" }}
          onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm relative overflow-hidden my-4"
            onClick={e => e.stopPropagation()}>
            <div className="h-2 w-full" style={{ backgroundColor:G_PRIMARY }}/>
            <button onClick={() => setModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold z-10">✕</button>
            <div className="flex justify-center pt-5 pb-2"><LogoSmall brand={BRAND}/></div>
            {modal === "form"    && <ModalForm    addLead={addLead} />}
            {modal === "invoice" && <ModalInvoice addLead={addLead} />}
            {modal === "callback"&& <ModalCallback addLead={addLead} />}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* HEADER                                                        */}
      {/* ============================================================ */}
      <header style={{ backgroundColor:G_PRIMARY, borderBottom:"3px solid " + G_DARK }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-3 gap-4">
            <img style={{ mixBlendMode:"screen" }} src="data:image/png;base64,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Zsva1244Z/DBXTmv5pvflfSGl1rO9+VeN/Bz9nv4J/s/aH/wj/wb8NWOgwFQkj28eZ5gCSPNnfdLKQScGR2Ir2Siiu6EIwSjFWR9DQoU6MFSoxUYrZJWS9EgoooqjUKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAPHfjD+z78Ff2gNDPh74x+GrHXoApWN7iPE8IJBPlTLtliJIGTG6k1/Fn/AMFfP+DVjwz4j0bVPjZ+xYGGoIHnmsgg+0E43EyRxqFuFLbsyRotwu4ErPg1/ddRXNVwsJvnWku63+fdeT0PJxuT0a8/bw9ystpx0l6PpKP92Sa9Hqv8Ej4ofCzx58GvGV14B+I+nSabqdofmjkHyuhJAdGHDo2DhgSOMdQa8+r/AFOv+Dh//gh94A/a3+EOrftHfBmwi0zxboyS316sMeEY4zJdAICQDjN0oBDqPOA8xGL/AOXP4t8J+IfAnie/8G+LLV7LU9Mne3uYHwSkkZwRkZBHoQSCOQSKKFaTbp1Faa+5ruv8uj+TZl2OqTnLC4pJVoau20ovacetns1vF6O6s3ztFFFdJ6x//9P/AD/6/rV/4NZf+Cbdh+1D+0a3xv8AiHZefoOib5MSKQGtoColCkjrcSskGVYMI1nFfyVV/r6f8G3f7L1r+zn/AME9NKvJrQ21/rbpFIwPySJYqUdlHbdePdMfr7Vw4te0lCh0k7v0W/3uyfkzwM6X1ipQy/7NRtz84Qs2vSUnCL/uto/oBjjSJFiiUKqgAADAAHYU+iiu498KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAGSRxyxtFKoZWBBBGQQexr/LN/wCDpb/gmzZfsq/tOf8AC7/h3ZeT4e8RbJCEBISGYsIskD/li6PbksxPl+R3Nf6mtfz6/wDByV+y1b/tIf8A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Kf8AUf8A+Uv/ALof3DUV/Dzvb1NG9vU0f6of9P8A/wAl/wDtg/4gp/1H/wDlL/7of3DUV/Dzvb1NG9vU0f6of9P/APyX/wC2D/iCn/Uf/wCUv/uh/cNRX8PO9vU0b29TR/qh/wBP/wDyX/7YP+IKf9R//lL/AO6H9w1Ffw8729TRvb1NH+qH/T//AMl/+2D/AIgp/wBR/wD5S/8Auh/cNRX8PO9vU0b29TR/qh/0/wD/ACX/AO2D/iCn/Uf/AOUv/uh/cNTJJI4Y2mmYIiAlmJwAB1JNfw+b29TSFiepo/1Q/wCn/wD5L/8AbB/xBT/qP/8AKX/3Q/qx+N37fv7OHwWs5on1mPxDqqZVbDSXW4feOzyA+XHg9dzbh2U9K/CP9pv9uv4x/tKLJoF866J4bLhl0u0Y4facqZ5DhpSPTCpkAhQRmvimivawGRYbCtTS5pd3+i6fn5n3fDnh7lWUyVZR9pVX2pdP8K2Xrq/MKKKK9o+7CiiigD//1/8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Q/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9H/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//2Q==" alt="Iberdrola Colaborador Oficial"
              className="h-20 object-contain flex-shrink-0"/>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-sm text-white">📞</span>
              <div className="flex flex-col">
                <span className="text-xs opacity-80 text-white">Atención al cliente</span>
                <span className="font-black text-base leading-none text-white">{PHONE}</span>
              </div>
            </div>
            <button onClick={() => setShowAdmin(true)} title="Panel de administración"
              className="ml-1 opacity-25 hover:opacity-80 text-base transition-opacity flex-shrink-0 text-white">⚙</button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* HERO — centrado                                               */}
      {/* ============================================================ */}
      <section style={{ backgroundColor:G_DARK }}>
        <div className="max-w-4xl mx-auto px-4 py-14 text-center">
          <div className="flex gap-2 mb-5 flex-wrap justify-center">
            <HeroBadge>PRECIO FIJO DE LUZ</HeroBadge>
            <HeroBadge>SIN PERMANENCIA</HeroBadge>
          </div>
          <h1 className="text-white font-black leading-tight mb-3">
            <span className="block text-2xl md:text-3xl">Plan Supertranquilidad</span>
            <span className="block text-3xl md:text-4xl mt-1">Estabilidad hoy y mañana</span>
          </h1>
          <p className="text-white text-sm mb-8 opacity-80 leading-relaxed max-w-lg mx-auto">
            Disfruta del mismo precio a largo plazo y protege tu factura frente a la incertidumbre.
          </p>
          <div className="flex items-center gap-4 mb-8 justify-center flex-wrap">
            <div className="rounded-xl px-6 py-3 text-center" style={{ backgroundColor:"rgba(0,0,0,0.3)" }}>
              <p className="text-white text-xs font-semibold uppercase tracking-wide">PRECIO FIJO 24H</p>
              <p className="text-white font-black text-2xl">10 AÑOS*</p>
            </div>
            <div className="rounded-xl px-6 py-3 text-center" style={{ backgroundColor:"rgba(0,0,0,0.3)" }}>
              <p className="text-white text-xs">y hasta</p>
              <p className="font-black text-2xl" style={{ color:YELLOW }}>20% DTO.</p>
              <p className="text-white text-xs font-semibold">EN LUZ</p>
            </div>
          </div>
          <YellowBtn onClick={() => setModal("form")}>Calcular mi Tarifa →</YellowBtn>
        </div>
      </section>

      {/* Banner Luz + Gas */}
      <div className="border-b border-t border-gray-200 py-3 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 flex-wrap text-center">
          <span className="font-bold text-sm">⚡ Luz + 🔥 Gas</span>
          <span className="text-sm text-gray-500 hidden sm:inline">Infórmate de todas las tarifas más baratas.</span>
          <span className="font-bold text-sm" style={{ color:G_PRIMARY }}>¡NUEVO PLAN! Precio Fijo 24H durante 10 AÑOS</span>
          <YellowBtn onClick={() => setModal("form")}>Obtener oferta</YellowBtn>
        </div>
      </div>

      {/* ============================================================ */}
      {/* PLANES                                                        */}
      {/* ============================================================ */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center font-black text-xl text-gray-800 mb-10">
            Encuentra el Plan de Luz a tu Medida y SIN permanencia.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLANS.map((plan,i) => (
              <div key={i} className="border border-gray-200 rounded-2xl p-5 pt-7 relative shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="absolute -top-3.5 left-5">
                  <span className="text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm"
                    style={{ backgroundColor:plan.badgeColor }}>{plan.badge}</span>
                </div>
                <h3 className="font-black text-sm text-gray-800 mb-2">{plan.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-2">{plan.desc}</p>
                <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">{plan.sub}</p>
                <button onClick={() => setModal("form")}
                  className="w-full text-white font-bold py-2.5 rounded-full text-sm hover:opacity-90 transition-opacity"
                  style={{ backgroundColor:G_PRIMARY }}>
                  Me interesa
                </button>
              </div>
            ))}
            {/* Card calcular — SIN imagen */}
            <div className="rounded-2xl p-5 pt-7 text-white shadow-sm flex flex-col" style={{ backgroundColor:G_DARK }}>
              <h3 className="font-black text-sm mb-3">Te ayudamos a Calcular tu tarifa</h3>
              <p className="text-xs opacity-75 mb-5 flex-1">NUEVO PLAN: Precio Fijo 24H durante 10 AÑOS. No te afecten los cambios horarios.</p>
              <button onClick={() => setModal("form")}
                className="w-full font-black py-2.5 rounded-full text-sm text-gray-900 hover:opacity-90 transition-opacity"
                style={{ backgroundColor:YELLOW }}>
                Calcular tu Tarifa
              </button>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-center mt-5">*Mantenemos el precio según Protección Eléctrica hogar.</p>
        </div>
      </section>

      {/* Banner Factura */}
      <section className="px-4 mb-12">
        <div className="max-w-3xl mx-auto rounded-2xl p-8 text-white text-center" style={{ backgroundColor:G_DARK }}>
          <p className="font-bold text-base mb-1">🍃 Compara tu factura ¡y ahorra!</p>
          <p className="text-sm opacity-75 mb-2">Envíanos la factura y calcularemos tu ahorro según tu consumo</p>
          <p className="font-bold text-sm mb-5">¡NUEVO PLAN! Precio Fijo 24H durante 10 AÑOS</p>
          <YellowBtn onClick={() => setModal("invoice")}>Enviar factura</YellowBtn>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SOLUCIONES HOGAR                                              */}
      {/* ============================================================ */}
      <section className="py-12 px-4" style={{ backgroundColor:G_LIGHT_BG }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center font-black text-xl mb-1" style={{ color:G_PRIMARY }}>Soluciones para cuidar de tu hogar</h2>
          <p className="text-center text-sm text-gray-500 mb-10">24 horas al día, 7 días a la semana</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              { badge:"50%dto Socios", title:"Pack Hogar", desc:"Pack de servicios con el que tendrás todo cubierto: instalaciones eléctricas, electrodomésticos y televisión, con amplia protección." },
              { badge:"Incluido contrato", title:"Asistencia Hogar", desc:"Cobertura para urgencias en tu hogar. Descuento en el consumo de cada electrodoméstico sin instalaciones adicionales." },
            ].map((s,i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-5 pt-8 relative shadow-sm">
                <div className="absolute -top-3.5 left-5">
                  <span className="text-white text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor:G_PRIMARY }}>{s.badge}</span>
                </div>
                <h3 className="font-black text-base text-gray-800 mb-2">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <a href="#" className="text-xs font-bold" style={{ color:G_PRIMARY }}>¿Qué incluye? ›</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ventajas */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center font-black text-xl text-gray-800 mb-10">¿Qué ventajas tienes con nosotros?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {BENEFITS.map((b,i) => (
              <div key={i}>
                <div className="text-4xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-sm text-gray-800 mb-2">{b.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ                                                           */}
      {/* ============================================================ */}
      <section className="py-14 px-4" style={{ backgroundColor:G_LIGHT_BG }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-black text-xl text-gray-800 mb-8 text-center">Preguntas frecuentes</h2>
          <div className="divide-y divide-gray-200">
            {FAQS.map((faq,i) => (
              <div key={i}>
                <button
                  className="w-full flex items-center justify-between py-4 text-left text-sm font-semibold text-gray-800 hover:text-green-700 transition-colors"
                  onClick={() => setFaqOpen(faqOpen===i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className="ml-4 flex-shrink-0 text-base"
                    style={{ color:faqOpen===i?G_PRIMARY:"#aaa", display:"inline-block",
                      transform:faqOpen===i?"rotate(180deg)":"rotate(0deg)", transition:"transform .2s" }}>
                    ∨
                  </span>
                </button>
                {faqOpen===i && <div className="pb-5 text-sm text-gray-500 leading-relaxed pr-8">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-4 text-xs flex-wrap">
            <a href="#" className="hover:text-white transition-colors"
              onClick={e => { e.preventDefault(); setLegalModal({ title: "Política de Privacidad", content: LEGAL_PRIVACIDAD }); }}>
              Política de privacidad
            </a>
            <a href="#" className="hover:text-white transition-colors"
              onClick={e => { e.preventDefault(); setLegalModal({ title: "Política de Cookies", content: LEGAL_COOKIES }); }}>
              Política de cookies
            </a>
            <a href="#" className="hover:text-white transition-colors"
              onClick={e => { e.preventDefault(); setLegalModal({ title: "Aviso Legal", content: LEGAL_AVISO }); }}>
              Aviso legal
            </a>

          </div>
          <span className="font-black text-sm text-white">korvecta</span>
        </div>
      </footer>
    </div>
  );
}

// ================================================================
// MODAL FORMULARIO PRINCIPAL (igual que las capturas)
// ================================================================
function ModalForm({ addLead }) {
  const [step, setStep]           = useState(1); // 1 = datos, 2 = consumo, 3 = resultado
  const [tab, setTab]             = useState("Luz");
  const [vivienda, setVivienda]   = useState("");
  const [tieneLuz, setTieneLuz]   = useState(null);
  const [compania, setCompania]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [privacy, setPrivacy]     = useState(false);
  const [sending, setSending]     = useState(false);
  const [sent, setSent]           = useState(false);
  const [openDrop, setOpenDrop]   = useState(null);
  const [showCallInput, setShowCallInput] = useState(false);
  const [callPhone, setCallPhone] = useState("");
  const [callSending, setCallSending] = useState(false);
  const [callSent, setCallSent]   = useState(false);
  // Paso 2
  const [potencia, setPotencia]   = useState("");
  const [consumo, setConsumo]     = useState("");
  const [precioActual, setPrecioActual] = useState("");
  const [ahorro, setAhorro]       = useState(null);

  const TABS      = ["Luz","Gas","Luz+Gas"];
  const VIVIENDAS = ["Vivienda habitual","Vivienda de fin de semana / vacaciones"];
  const COMPANIAS = ["Iberdrola","Endesa","Naturgy","Cepsa","Otra"];

  async function handleSubmit() {
    if (!email.trim() || !phone.trim() || !privacy) return;
    setSending(true);
    await addLead({
      tipo:"Formulario", tab, vivienda, tieneLuz, compania, email, telefono:phone
    });
    setSending(false); setSent(true);
  }

  function handleContinuar() {
    if (!email.trim() || !phone.trim() || !privacy) return;
    setStep(2);
  }

  function calcularAhorro() {
    const precio = parseFloat(precioActual.replace(",", "."));
    if (!precio || isNaN(precio)) return;
    const ahorroVal = (precio * 0.25).toFixed(2);
    const nuevoPrecio = (precio * 0.75).toFixed(2);
    setAhorro({ ahorroVal, nuevoPrecio, precioOriginal: precio.toFixed(2) });
    setStep(3);
  }

  if (sent) return (
    <div className="px-6 pb-8 text-center">
      <div className="text-5xl mb-3 mt-2">✅</div>
      <p className="font-black text-gray-800 text-lg mb-2">¡Solicitud recibida!</p>
      <p className="text-sm text-gray-500">Te contactaremos en breve con la mejor tarifa adaptada a ti.</p>
    </div>
  );

  // ── PASO 3: Resultado ahorro ──
  if (step === 3 && ahorro) return (
    <div className="px-6 pb-8 text-center">
      <div className="text-5xl mb-3 mt-2">🎉</div>
      <p className="font-black text-gray-800 text-lg mb-1">¡Tu ahorro estimado!</p>
      <p className="text-sm text-gray-500 mb-6">Basado en tu factura actual de <strong>{ahorro.precioOriginal}€</strong></p>
      <div className="rounded-2xl p-5 mb-4 text-white" style={{ backgroundColor:G_PRIMARY }}>
        <p className="text-xs opacity-80 mb-1 uppercase tracking-wide font-semibold">Ahorrarías cada mes</p>
        <p className="font-black text-4xl mb-1">{ahorro.ahorroVal}€</p>

      </div>
      <div className="flex gap-3 mb-5">
        <div className="flex-1 rounded-xl border border-gray-200 p-3 text-center">
          <p className="text-xs text-gray-400 mb-0.5">Pagas ahora</p>
          <p className="font-black text-gray-800 text-lg">{ahorro.precioOriginal}€</p>
        </div>
        <div className="flex-1 rounded-xl p-3 text-center" style={{ backgroundColor:G_LIGHT_BG }}>
          <p className="text-xs mb-0.5 font-semibold" style={{ color:G_PRIMARY }}>Con nosotros</p>
          <p className="font-black text-lg" style={{ color:G_PRIMARY }}>{ahorro.nuevoPrecio}€</p>
        </div>
      </div>
      <p className="text-xs text-gray-400 mb-5">¿Quieres que te llamemos para confirmar tu ahorro real?</p>
      <button onClick={handleSubmit} disabled={sending}
        className="w-full text-white font-black py-3.5 rounded-full text-sm flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all"
        style={{ backgroundColor:G_PRIMARY }}>
        {sending ? "Enviando…" : <><span>📞</span><span>Quiero que me llamen</span><span>›</span></>}
      </button>
      <button onClick={() => setStep(2)}
        className="w-full mt-2 text-xs font-semibold py-2 rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 transition-colors">
        ← Volver a editar datos
      </button>
    </div>
  );

  // ── PASO 2: Consumo ──
  if (step === 2) return (
    <div className="px-5 pb-6">
      <button onClick={() => setStep(1)} className="text-xs text-gray-400 hover:text-gray-600 mb-4 flex items-center gap-1 transition-colors">
        ← Volver
      </button>
      <h3 className="font-black text-gray-800 text-base text-center mb-1">Calcula tu ahorro</h3>
      <p className="text-xs text-center text-gray-500 mb-5">Introduce los datos de tu suministro actual</p>

      <label className="block mb-3">
        <span className="text-xs font-bold text-gray-600 mb-1 block">Potencia contratada (kWh)</span>
        <input type="number" placeholder="Ej: 3.45" value={potencia}
          onChange={e => setPotencia(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-green-400"/>
      </label>

      <label className="block mb-3">
        <span className="text-xs font-bold text-gray-600 mb-1 block">Consumo aproximado (kWh)</span>
        <input type="number" placeholder="Ej: 250" value={consumo}
          onChange={e => setConsumo(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-green-400"/>
      </label>

      <label className="block mb-5">
        <span className="text-xs font-bold text-gray-600 mb-1 block">Precio aproximado que pagas en tu factura actualmente (€)</span>
        <input type="number" placeholder="Ej: 85.00" value={precioActual}
          onChange={e => setPrecioActual(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-green-400"/>
      </label>

      <button onClick={calcularAhorro}
        disabled={!precioActual.trim()}
        className="w-full text-white font-black py-3.5 rounded-full text-sm flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all"
        style={{ backgroundColor:YELLOW, color:"#1a1a1a" }}>
        <span>⚡</span><span>Calcula cuánto te ahorrarías con nosotros</span>
      </button>
    </div>
  );

  // ── PASO 1: Formulario principal ──
  return (
    <div className="px-5 pb-6" onClick={() => setOpenDrop(null)}>

      {/* Dropdown tipo de vivienda */}
      <div className="relative mb-4" onClick={e => e.stopPropagation()}>
        <button
          onClick={() => setOpenDrop(openDrop==="vivienda" ? null : "vivienda")}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 text-sm text-left transition-colors"
          style={{ borderColor: openDrop==="vivienda" ? G_PRIMARY : "#d1d5db", color: vivienda?"#111":"#888" }}>
          <span>{vivienda || "Selecciona tipo de vivienda"}</span>
          <span style={{ color:G_PRIMARY }}>▼</span>
        </button>
        {openDrop==="vivienda" && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 text-white rounded-xl shadow-2xl z-20 overflow-hidden">
            <div className="px-4 py-3 flex items-center gap-2 opacity-60 text-sm border-b border-gray-600">
              <span>✓</span><span>Selecciona tipo de vivienda</span>
            </div>
            {VIVIENDAS.map(v => (
              <button key={v} onClick={() => { setVivienda(v); setOpenDrop(null); }}
                className="w-full text-left px-4 py-3 text-sm hover:bg-gray-600 transition-colors">
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ¿La vivienda tiene ya Luz? */}
      <p className="text-sm font-bold text-center mb-3" style={{ color:G_PRIMARY }}>
        ¿La vivienda tiene ya {tab === "Gas" ? "Gas" : "Luz"}?
      </p>
      <div className="flex items-center justify-center gap-6 mb-4" onClick={e => e.stopPropagation()}>
        {/* Si */}
        <label className="flex items-center gap-2 cursor-pointer">
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
            style={{ borderColor: tieneLuz==="si" ? ORANGE_TAG : "#ccc",
              backgroundColor: tieneLuz==="si" ? ORANGE_TAG : "white" }}
            onClick={() => setTieneLuz("si")}>
            {tieneLuz==="si" && <div className="w-2 h-2 rounded-full bg-white"/>}
          </div>
          <span className="text-sm font-semibold">Si</span>
          {/* Dropdown compañía */}
          {tieneLuz==="si" && (
            <div className="relative ml-1" onClick={e => e.stopPropagation()}>
              <button
                onClick={() => setOpenDrop(openDrop==="compania" ? null : "compania")}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs font-semibold transition-colors"
                style={{ borderColor: openDrop==="compania" ? G_PRIMARY : "#ccc",
                  color: compania ? "#111" : "#888" }}>
                <span>{compania || "Compañía"}</span>
                <span style={{ color:G_PRIMARY }}>▼</span>
              </button>
              {openDrop==="compania" && (
                <div className="absolute top-full left-0 mt-1 bg-gray-800 text-white rounded-xl shadow-2xl z-20 overflow-hidden min-w-36">
                  <div className="px-4 py-2 flex items-center gap-2 opacity-60 text-xs border-b border-gray-600">
                    <span>✓</span><span>Compañía</span>
                  </div>
                  {COMPANIAS.map(c => (
                    <button key={c} onClick={() => { setCompania(c); setOpenDrop(null); }}
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-600 transition-colors">
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </label>

        {/* No */}
        <label className="flex items-center gap-2 cursor-pointer" onClick={() => { setTieneLuz("no"); setCompania(""); }}>
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
            style={{ borderColor: tieneLuz==="no" ? "#ccc" : "#ccc",
              backgroundColor: "white" }}>
            {tieneLuz==="no" && <div className="w-2 h-2 rounded-full" style={{ backgroundColor:"#555" }}/>}
          </div>
          <span className="text-sm font-semibold">No</span>
        </label>
      </div>

      {/* Texto intermedio */}
      <p className="text-xs text-center text-gray-500 mb-3 leading-relaxed">
        Ya solo quedan tus datos para ofrecerte la<br/>mejor tarifa adaptada a tus necesidades
      </p>

      {/* Email + Móvil */}
      <div className="flex gap-2 mb-3">
        <input type="email" placeholder="Email" value={email}
          onChange={e => setEmail(e.target.value)}
          className="flex-1 border border-gray-200 rounded-2xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-400"/>
        <input type="tel" placeholder="Móvil" value={phone}
          onChange={e => setPhone(e.target.value)}
          className="flex-1 border border-gray-200 rounded-2xl px-3 py-2.5 text-sm focus:outline-none focus:border-green-400"/>
      </div>

      {/* Checkbox privacidad */}
      <label className="flex items-start gap-2 mb-4 cursor-pointer">
        <input type="checkbox" checked={privacy} onChange={e => setPrivacy(e.target.checked)}
          className="mt-0.5 w-4 h-4 flex-shrink-0" style={{ accentColor:G_PRIMARY }}/>
        <span className="text-xs text-gray-400 leading-relaxed">
          Marcando esta casilla das tu consentimiento para la cesión de tus datos personales. Consulta nuestra{" "}
          <a href="#" className="underline" style={{ color:G_PRIMARY }}>política de privacidad</a>.
        </span>
      </label>

      {/* Botón CONTINUAR */}
      <button onClick={handleContinuar}
        disabled={!email.trim() || !phone.trim() || !privacy}
        className="w-full text-white font-black py-3.5 rounded-full text-sm flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all"
        style={{ backgroundColor:G_PRIMARY }}>
        <span>Continuar</span><span>›</span>
      </button>

      {/* Precio info */}
      <p className="text-center text-xs mt-2 font-semibold" style={{ color:G_PRIMARY }}>
        0,109€/kWh sin impuestos · Precio 24h*
      </p>

      {/* Botón Te llamamos */}
      {!showCallInput ? (
        <button onClick={() => setShowCallInput(true)}
          className="w-full flex flex-col items-center py-2.5 rounded-xl text-white text-xs font-black transition-opacity hover:opacity-90 mt-4"
          style={{ backgroundColor:G_PRIMARY }}>
          <span>Te llamamos</span>
          <span>GRATIS</span>
        </button>
      ) : (
        <div className="mt-4">
          <input type="tel" placeholder="Tu número de móvil" value={callPhone}
            onChange={e => setCallPhone(e.target.value)}
            className="w-full border border-gray-200 rounded-2xl px-3 py-2.5 text-sm mb-2 focus:outline-none focus:border-green-400"/>
          <button onClick={async () => {
              if (!callPhone.trim()) return;
              setCallSending(true);
              await addLead({ tipo:"Callback", telefono:callPhone, esCliente:"—" });
              setCallSending(false); setCallSent(true);
            }}
            disabled={callSending || !callPhone.trim()}
            className="w-full text-white font-bold py-2.5 rounded-full text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
            style={{ backgroundColor:G_PRIMARY }}>
            {callSent ? "✅ ¡Te llamamos pronto!" : callSending ? "Enviando…" : "Llámame gratis"}
          </button>
        </div>
      )}
    </div>
  );
}

// ================================================================
// MODAL ENVIAR FACTURA
// ================================================================
function ModalInvoice({ addLead }) {
  const [file, setFile]       = useState(null);
  const [phone, setPhone]     = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent]       = useState(false);
  const ref = useRef();

  async function handleSend() {
    if (!file || !phone.trim()) return;
    setSending(true);
    await addLead({ tipo:"Factura", telefono:phone, archivo:file.name, tamaño:`${(file.size/1024).toFixed(0)} KB` });
    setSending(false); setSent(true);
  }

  if (sent) return (
    <div className="px-6 pb-7 text-center">
      <div className="text-4xl mb-3">✅</div>
      <p className="font-black text-gray-800 mb-1">¡Factura recibida!</p>
      <p className="text-xs text-gray-500">Te contactaremos pronto con el análisis de ahorro.</p>
    </div>
  );

  return (
    <div className="px-6 pb-7">
      <h3 className="font-black text-gray-800 text-lg text-center mb-1">Adjunta tu factura<br/>y te buscamos el mejor precio</h3>
      <p className="text-xs text-center text-gray-500 mb-1">Sube tu factura actual y calculamos cuánto puedes ahorrar</p>
      <p className="text-xs text-center text-gray-400 mb-4">PDF, JPG, BMP o PNG · Máx. 10 MB</p>
      <div onClick={() => ref.current.click()}
        className="border-2 border-dashed border-gray-200 rounded-xl p-4 mb-3 cursor-pointer hover:border-green-400 transition-colors text-center">
        <input ref={ref} type="file" accept=".pdf,.jpg,.jpeg,.png,.bmp" className="hidden"
          onChange={e => setFile(e.target.files[0])}/>
        {file
          ? <p className="text-sm font-semibold text-gray-700 truncate">📄 {file.name}</p>
          : <p className="text-sm text-gray-400">⬆ Subir Archivo</p>
        }
      </div>
      <input type="tel" placeholder="Móvil" value={phone} onChange={e => setPhone(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm mb-4 focus:outline-none focus:border-green-400"/>
      <button onClick={handleSend} disabled={sending || !file || !phone}
        className="w-full text-white font-bold py-3 rounded-full text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
        style={{ backgroundColor:G_PRIMARY }}>
        {sending?"Enviando…":"Enviar factura"}
      </button>
    </div>
  );
}

// ================================================================
// MODAL CALLBACK
// ================================================================
function ModalCallback({ addLead }) {
  const [esCliente, setEsCliente] = useState(null);
  const [phone, setPhone]         = useState("");
  const [sending, setSending]     = useState(false);
  const [sent, setSent]           = useState(false);

  async function handleSend() {
    if (!phone.trim()) return;
    setSending(true);
    await addLead({ tipo:"Callback", telefono:phone, esCliente });
    setSending(false); setSent(true);
  }

  if (sent) return (
    <div className="px-6 pb-7 text-center">
      <div className="text-4xl mb-3">📞</div>
      <p className="font-black text-gray-800 mb-1">¡Te llamamos pronto!</p>
      <p className="text-xs text-gray-500">Recibirás una llamada en breve.</p>
    </div>
  );

  return (
    <div className="px-6 pb-7">
      <h3 className="font-black text-gray-800 text-lg text-center mb-1">Te llamamos GRATIS</h3>
      <p className="text-xs text-center text-gray-500 mb-3">¿Ya eres cliente?</p>
      <div className="flex gap-6 justify-center mb-4">
        {["Sí","No"].map(v => (
          <label key={v} className="flex items-center gap-1.5 cursor-pointer">
            <input type="radio" name="cb_c" onChange={() => setEsCliente(v)} className="w-4 h-4" style={{ accentColor:G_PRIMARY }}/>
            <span className="text-sm font-semibold text-gray-700">{v}</span>
          </label>
        ))}
      </div>
      <input type="tel" placeholder="Móvil" value={phone} onChange={e => setPhone(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm mb-4 focus:outline-none focus:border-green-400"/>
      <button onClick={handleSend} disabled={sending || !phone}
        className="w-full text-white font-bold py-3 rounded-full text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
        style={{ backgroundColor:G_PRIMARY }}>
        {sending?"Enviando…":"Llámame Gratis"}
      </button>
    </div>
  );
}

// ================================================================
// LOGIN ADMIN
// ================================================================
const ADMIN_PASSWORD = "Papiciusemprendedormajair12";

function AdminLogin({ onSuccess, onClose }) {
  const [input, setInput]       = useState("");
  const [error, setError]       = useState(false);
  const [shake, setShake]       = useState(false);
  const [show, setShow]         = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [blocked, setBlocked]   = useState(false);

  function handleSubmit() {
    if (blocked) return;
    if (input === ADMIN_PASSWORD) { setError(false); onSuccess(); }
    else {
      const next = attempts + 1;
      setAttempts(next); setError(true); setShake(true);
      setTimeout(() => setShake(false), 600);
      setInput("");
      if (next >= 5) {
        setBlocked(true);
        setTimeout(() => { setBlocked(false); setAttempts(0); setError(false); }, 30000);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor:G_LIGHT_BG }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 relative"
        style={{ animation: shake ? "shake .5s ease" : "none" }}>
        <style>{`@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}`}</style>
        <button onClick={onClose} className="absolute top-4 right-5 text-gray-300 hover:text-gray-500 text-xl font-bold transition-colors">✕</button>
        <div className="flex justify-center mb-5">
          <LogoBig brand={BRAND}/>
        </div>
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{ backgroundColor:G_LIGHT_BG }}>🔒</div>
        </div>
        <h2 className="font-black text-gray-800 text-xl text-center mb-1">Zona Privada</h2>
        <p className="text-sm text-gray-400 text-center mb-6">Introduce el código de acceso</p>
        <div className="relative mb-4">
          <input type={show?"text":"password"} placeholder="Código de acceso" value={input}
            onChange={e => { setInput(e.target.value); setError(false); }}
            onKeyDown={e => e.key==="Enter" && handleSubmit()}
            disabled={blocked}
            className="w-full border-2 rounded-xl px-4 py-3 text-sm pr-12 focus:outline-none transition-colors"
            style={{ borderColor: error?"#ef4444":"#e5e7eb" }}/>
          <button type="button" onClick={() => setShow(s=>!s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg">{show?"🙈":"👁️"}</button>
        </div>
        {error && !blocked && <p className="text-red-500 text-xs text-center mb-3 font-semibold">❌ Código incorrecto. Intento {attempts} de 5.</p>}
        {blocked && <p className="text-orange-500 text-xs text-center mb-3 font-semibold">🚫 Demasiados intentos. Espera 30 segundos.</p>}
        <button onClick={handleSubmit} disabled={blocked || !input.trim()}
          className="w-full text-white font-black py-3 rounded-full text-sm hover:opacity-90 disabled:opacity-50 transition-all"
          style={{ backgroundColor:G_PRIMARY }}>
          {blocked ? "Bloqueado temporalmente" : "Entrar al panel →"}
        </button>
        <p className="text-xs text-gray-300 text-center mt-5">Solo el administrador tiene acceso</p>
      </div>
    </div>
  );
}

// ================================================================
// PANEL DE ADMINISTRACIÓN
// ================================================================
function AdminPanel({ leads, setLeads, onClose }) {
  const [filter, setFilter] = useState("");
  const filtered = leads.filter(l =>
    Object.values(l).some(v => String(v).toLowerCase().includes(filter.toLowerCase()))
  );
  const tipos = [...new Set(leads.map(l => l.tipo))];
  const totals = tipos.reduce((a,t) => { a[t]=leads.filter(l=>l.tipo===t).length; return a; }, {});
  const typeColors = { Formulario:G_PRIMARY, Factura:ORANGE_TAG, Callback:G_DARK };

  function exportCSV() {
    if (!leads.length) return;
    const headers = ["id","fecha","tipo","tab","vivienda","tieneLuz","compania","email","telefono","archivo","tamaño","esCliente"];
    const rows = leads.map(l => headers.map(h => `"${(l[h]||"").toString().replace(/"/g,'""')}"`).join(","));
    const csv  = [headers.join(","), ...rows].join("\n");
    const blob = new Blob(["\uFEFF"+csv], { type:"text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="clientes_tutarifabarata.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  async function clearAll() {
    if (!window.confirm("¿Eliminar todos los registros?")) return;
    try { await window.storage.delete("tutarifa_leads"); } catch {}
    setLeads([]);
  }

  return (
    <div style={{ fontFamily:"'Nunito Sans',Helvetica,sans-serif" }} className="min-h-screen bg-gray-50">
      <div className="px-6 py-3 shadow-sm flex items-center justify-between" style={{ backgroundColor:G_PRIMARY }}>
        <LogoBig brand={BRAND}/>
        <button onClick={onClose} className="text-white font-bold text-sm hover:opacity-75">← Volver a la web</button>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="font-black text-2xl text-gray-800 mb-2">📋 Clientes y Contactos</h1>
        <p className="text-sm text-gray-500 mb-8">Todos los formularios enviados desde la web aparecen aquí en tiempo real.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <KPICard label="Total registros" value={leads.length} color={G_PRIMARY}/>
          {tipos.map(t => <KPICard key={t} label={`Tipo: ${t}`} value={totals[t]} color={typeColors[t]||"#555"}/>)}
        </div>
        <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
          <input type="text" placeholder="🔍 Buscar por email, teléfono…" value={filter}
            onChange={e => setFilter(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-green-400 flex-1 min-w-48 bg-white"/>
          <div className="flex gap-2">
            <button onClick={exportCSV}
              className="text-white font-bold py-2 px-4 rounded-full text-sm hover:opacity-90 transition-opacity"
              style={{ backgroundColor:G_PRIMARY }}>⬇ Exportar CSV</button>
            <button onClick={clearAll}
              className="bg-red-500 text-white font-bold py-2 px-4 rounded-full text-sm hover:opacity-90">🗑 Limpiar</button>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400 bg-white rounded-2xl border border-gray-200">
            <div className="text-5xl mb-4">📭</div>
            <p className="font-semibold text-lg">Aún no hay registros</p>
            <p className="text-sm mt-1">Los datos de los formularios aparecerán aquí automáticamente.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor:G_LIGHT_BG }}>
                  {["#","Fecha","Tipo","Servicio","Vivienda","Compañía","Email","Teléfono","Archivo"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-black text-gray-600 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((l,i) => (
                  <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-400 text-xs">{i+1}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-gray-600 text-xs">{l.fecha}</td>
                    <td className="px-4 py-3">
                      <span className="text-white text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor:typeColors[l.tipo]||"#555" }}>{l.tipo}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-xs">{l.tab||"—"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs max-w-32 truncate">{l.vivienda||"—"}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{l.compania||"—"}</td>
                    <td className="px-4 py-3 text-gray-700 text-xs">{l.email||"—"}</td>
                    <td className="px-4 py-3 text-gray-700 text-xs font-semibold">{l.telefono||"—"}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs max-w-32 truncate">{l.archivo||"—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-3 border-t border-gray-100">
              <p className="text-xs text-gray-400">{filtered.length} registro{filtered.length!==1?"s":""} · Exporta a CSV para abrir en Excel o Google Sheets</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ================================================================
// COMPONENTES AUXILIARES
// ================================================================
function LogoBig({ brand }) {
  return (
    <div className="flex items-center gap-1.5 flex-shrink-0">
      <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">
        <span className="font-black text-xs" style={{ color:G_PRIMARY }}>T</span>
      </div>
      <span className="text-white font-black text-lg tracking-tight">{brand||BRAND}</span>
    </div>
  );
}
function LogoSmall({ brand }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ backgroundColor:G_PRIMARY }}>
        <span className="text-white text-xs font-black">T</span>
      </div>
      <span className="font-black text-sm" style={{ color:G_PRIMARY }}>{brand||BRAND}</span>
    </div>
  );
}
function HeroBadge({ children }) {
  return (
    <span className="text-white border border-white border-opacity-60 rounded text-xs px-2 py-0.5 uppercase tracking-wide font-semibold">
      {children}
    </span>
  );
}
function YellowBtn({ children, onClick }) {
  return (
    <button onClick={onClick}
      className="font-black text-gray-900 py-2.5 px-6 rounded-full text-sm hover:opacity-90 transition-opacity shadow-md"
      style={{ backgroundColor:YELLOW }}>
      {children}
    </button>
  );
}
function KPICard({ label, value, color }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm text-center">
      <p className="font-black text-3xl mb-1" style={{ color }}>{value}</p>
      <p className="text-xs text-gray-500 font-semibold">{label}</p>
    </div>
  );
}
