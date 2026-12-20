"use client";

import Image from "next/image";

// Logos rest in monochrome and show their original colours on hover. `colorSrc` is only
// for logos whose `src` was redrawn in white, or whose own colours are too dark for the strip.
const LOGOS = [
  { src: "/images/logo-governo.webp", alt: "Governo do Ceará", href: "https://www.ceara.gov.br", tone: true },
  { src: "/images/logo-flixbus.png", alt: "FlixBus", scale: 3.4, href: "https://www.flixbus.com" },
  { src: "/images/logo-fedex.png", alt: "FedEx", scale: 2.4, href: "https://www.fedex.com" },
  { src: "/images/logo-idace.png", alt: "Idace", scale: 1.15, href: "https://www.idace.ce.gov.br", tone: true },
  { src: "/images/logo-agropolos.webp", alt: "Instituto Agropolos", href: "https://institutoagropolos.org.br" },
  { src: "/images/logo-anjos.png", alt: "Instituto Anjos Digitais", href: "https://anjosdigitais.org" },
  { src: "/images/logo-ceara-sem-fome.png", alt: "Ceará Sem Fome", href: "https://www.ceara.gov.br/tag/ceara-sem-fome/", tone: true },
  { src: "/images/logo-com3.png", alt: "Com3 Brasil", scale: 0.85, href: "https://com3brasil.com.br" },
  { src: "/images/logo-movimenta.png", alt: "Movimenta Filmes", href: "https://2.0.movimentafilmes.com" },
  { src: "/images/logo-msf-advogados.webp", alt: "MSF Advogados", scale: 1.6, href: "https://sarrubboadvogados.com.br/" },
  { src: "/images/logo-silva-advs.png", colorSrc: "/images/logo-silva-advs-color.webp", alt: "Silva & Duarte Advogados", scale: 1.65, href: "https://www.silvaeduarteadvogados.com" },
  { src: "/images/logo-ujvp.webp", alt: "UJVP CE", href: "https://ujvp.org.br/" },
  { src: "/images/logo-colegio-pmce.webp", colorSrc: "/images/logo-colegio-pmce-color.webp", alt: "2º Colégio da Polícia Militar do Ceará", scale: 1.95, href: "https://www.pm.ce.gov.br/2021/03/24/2o-colegio-da-pmce-coronel-hervano-macedo-junior-recebe-homenagem-da-alece/" },
  { src: "/images/logo-laredo.png", alt: "Grupo Laredo", scale: 1.15, href: "https://www.instagram.com/laredoatacadoevarejo/" },
  { src: "/images/logo-white-martins.png", colorSrc: "/images/logo-white-martins-color.png", alt: "White Martins", scale: 1.4, href: "https://www.whitemartins.com.br/" },
];

export default function LogosMarquee() {
  // Even number of copies, because the animation shifts the track by -50%. Six keep
  // half the track wider than large screens, so no blank gap shows before it loops.
  const items = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    // The padding gives scaled logos room before overflow-hidden clips them; the negative
    // margin cancels it, so the section keeps its height.
    <div
      className="lm-marquee -my-5 overflow-hidden py-5"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div className="lm-marquee-track flex w-max items-center gap-10 sm:gap-14">
        {items.map((logo, index) => (
          <a
            key={`${logo.src}-${index}`}
            href={logo.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={logo.alt}
            aria-hidden={index >= LOGOS.length || undefined}
            tabIndex={index >= LOGOS.length ? -1 : undefined}
            className="lm-link relative h-[26px] w-[76px] shrink-0 cursor-pointer sm:h-7 sm:w-[84px]"
          >
            <div
              className="lm-logo pointer-events-none absolute inset-0"
              style={{ transform: `scale(${logo.scale ?? 1})` }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="200px"
                className={`lm-logo-img object-contain opacity-55 ${
                  logo.colorSrc ? "lm-logo-img-swap " : ""
                }${
                  logo.tone
                    ? "grayscale contrast-125 brightness-150"
                    : "grayscale brightness-0 invert"
                }`}
              />
              {logo.colorSrc && (
                <Image
                  src={logo.colorSrc}
                  alt=""
                  fill
                  sizes="200px"
                  className="lm-logo-img object-contain opacity-0"
                />
              )}
            </div>
          </a>
        ))}
      </div>
      <style>{`
        .lm-marquee-track {
          animation: lm-marquee 75s linear infinite;
        }
        .lm-marquee:hover .lm-marquee-track {
          animation-play-state: paused;
        }
        @keyframes lm-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .lm-marquee-track {
            animation: none;
          }
        }
        /* The link owns the hit area: some files have wide transparent margins that, once
           scaled, would otherwise cover the neighbouring logos. */
        .lm-link::after {
          content: "";
          position: absolute;
          inset: -12px -16px;
        }
        .lm-logo {
          transition: scale 300ms ease-out;
        }
        .lm-logo-img {
          transition: filter 300ms ease-out, opacity 300ms ease-out;
        }
        .lm-link:is(:hover, :focus-visible) .lm-logo {
          scale: 1.08;
        }
        /* The thin light edge keeps dark brand colours readable on the dark strip. */
        .lm-link:is(:hover, :focus-visible) .lm-logo-img {
          opacity: 1;
          filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 8px rgba(255, 255, 255, 0.2));
        }
        .lm-link:is(:hover, :focus-visible) .lm-logo-img-swap {
          opacity: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .lm-logo,
          .lm-logo-img {
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
