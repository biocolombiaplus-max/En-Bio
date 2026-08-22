/**
 * Marca de En-Bio: mensajero corriendo con un maletín de entrega — la
 * versión vectorial de la ilustración de marca, para que se vea igual en
 * el header del sitio y en la imagen que WhatsApp muestra al compartir el
 * link (src/app/opengraph-image.tsx). Trazos gruesos con puntas
 * redondeadas en vez de una silueta rellena: más simple de mantener nítido
 * a cualquier tamaño y menos propenso a verse "hecho por IA".
 */
export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="enbio-mark-grad" x1="4" y1="4" x2="96" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#e766d4" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="26" fill="url(#enbio-mark-grad)" />

      {/* líneas de velocidad, detrás de la pierna trasera */}
      <path d="M10 46h13M14 56h11" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={4.5} strokeLinecap="round" />

      {/* pierna trasera (en zancada) */}
      <path d="M46 55 30 60 20 74" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {/* pierna delantera (plantada) */}
      <path d="M46 55 58 68 53 88" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {/* torso, arranca justo debajo del casco */}
      <path d="M58 33 46 55" stroke="#ffffff" strokeWidth={10.5} strokeLinecap="round" strokeLinejoin="round" />
      {/* brazo, extendido hacia el maletín */}
      <path d="M56 36 68 42 77 48" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {/* casco, apoyado sobre el torso sin espacio de por medio */}
      <circle cx="60" cy="26" r="11.5" fill="#ffffff" />

      {/* maletín con cruz, al final del brazo */}
      <rect x="74" y="42" width="21" height="21" rx="5" fill="#ffffff" transform="rotate(10 84.5 52.5)" />
      <path
        d="M84.5 47v11M79 52.5h11"
        stroke="url(#enbio-mark-grad)"
        strokeWidth={3}
        strokeLinecap="round"
        transform="rotate(10 84.5 52.5)"
      />
    </svg>
  );
}
