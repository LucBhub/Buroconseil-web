import { mapsUrl, site } from "@/content/site";

/**
 * Plan stylisé de la maquette : Montauban, Grenade-sur-Garonne, Toulouse sur la
 * ligne signal, la Garonne en bande douce, un petit damier pour la bastide.
 * Schéma sans échelle : il situe, il ne guide pas. Version verticale en mobile
 * pour que les libellés restent lisibles.
 */
const ALT =
  "Schéma de la zone d'intervention : Montauban au nord, Grenade-sur-Garonne au centre, Toulouse au sud-est";

function Damier({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <g fill="#a8462a" stroke="#762d19" strokeWidth="2">
      {[0, 50].flatMap((dy) =>
        [0, 26, 52].map((dx) => (
          <rect key={`${dx}-${dy}`} x={x + dx} y={y + dy} width="22" height="22" />
        )),
      )}
    </g>
  );
}

export function SiteMap() {
  return (
    <figure className="plan">
      <svg className="plan-horizontal" viewBox="0 0 1200 420" role="img" aria-label={ALT}>
        <path
          d="M120 70C320 90 420 150 540 200S780 300 880 330S1080 380 1200 392"
          fill="none"
          stroke="#a9d3c1"
          strokeWidth="42"
        />
        <text x="150" y="132" fontSize="17">
          La Garonne
        </text>
        <path
          d="M300 80L520 200H600L624 232H636L668 152H684L704 200H760L940 330"
          fill="none"
          stroke="#11704a"
          strokeWidth="5"
        />
        <g fill="#f2e49a" stroke="#11704a" strokeWidth="8">
          <circle cx="300" cy="80" r="17" />
          <circle cx="940" cy="330" r="17" />
        </g>
        <Damier x={506} y={164} />
        <text x="334" y="74" fontSize="30" fontWeight="700">
          Montauban
        </text>
        <text x="334" y="100" fontSize="17">
          Tarn-et-Garonne
        </text>
        <text x="260" y="300" fontSize="38" fontWeight="700">
          {site.address.city}
        </text>
        <text x="260" y="332" fontSize="18">
          Le comptoir : {site.address.street}
        </text>
        <text x="968" y="324" fontSize="30" fontWeight="700">
          Toulouse
        </text>
      </svg>

      <svg className="plan-vertical" viewBox="0 0 360 440" role="img" aria-label={ALT}>
        <path
          d="M-10 60C90 110 130 190 200 240S320 340 370 420"
          fill="none"
          stroke="#a9d3c1"
          strokeWidth="34"
        />
        <text x="14" y="140" fontSize="14">
          La Garonne
        </text>
        <path
          d="M92 62L150 206H168L178 232H188L206 168H218L228 206H236L272 372"
          fill="none"
          stroke="#11704a"
          strokeWidth="5"
        />
        <g fill="#f2e49a" stroke="#11704a" strokeWidth="7">
          <circle cx="92" cy="62" r="13" />
          <circle cx="272" cy="372" r="13" />
        </g>
        <g transform="translate(150 193) scale(0.52)">
          <Damier x={0} y={0} />
        </g>
        <text x="116" y="60" fontSize="22" fontWeight="700">
          Montauban
        </text>
        <text x="116" y="80" fontSize="14">
          Tarn-et-Garonne
        </text>
        <text x="14" y="272" fontSize="22" fontWeight="700">
          Grenade-
        </text>
        <text x="14" y="297" fontSize="22" fontWeight="700">
          sur-Garonne
        </text>
        <text x="14" y="320" fontSize="14">
          29A avenue du
        </text>
        <text x="14" y="339" fontSize="14">
          Président Kennedy
        </text>
        <text x="272" y="414" fontSize="22" fontWeight="700" textAnchor="middle">
          Toulouse
        </text>
      </svg>

      <figcaption>
        <span>Schéma de la zone d&apos;intervention, sans échelle.</span>
        <a className="lien" href={mapsUrl} target="_blank" rel="noopener noreferrer">
          Ouvrir l&apos;itinéraire
        </a>
      </figcaption>
    </figure>
  );
}
