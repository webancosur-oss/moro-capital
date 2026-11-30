"use client";

import { getImageProps } from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";

import Container from "@/components/layout/Container/Container";
import Reveal from "@/components/ui/Reveal/Reveal";
import styles from "./FeaturedProject.module.css";

const facts = [
  {
    value: "80",
    label: "Departamentos",
  },
  {
    value: "36",
    label: "Oficinas",
  },
  {
    value: "37",
    label: "Estacionamientos",
  },
  {
    value: "02",
    label: "Locales comerciales",
  },
];

/* Art direction: panorámica en desktop, torre vertical en móvil */
const imageAlt = "Moro 416 - proyecto inmobiliario en Huancayo";

const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({
  alt: imageAlt,
  src: "/images/projects/moro416.webp",
  width: 1500,
  height: 587,
  quality: 80,
  sizes: "(max-width: 1440px) 100vw, 1400px",
});

const {
  props: { srcSet: mobileSrcSet, ...mobileImgProps },
} = getImageProps({
  alt: imageAlt,
  src: "/images/about/moro416.webp",
  width: 1122,
  height: 1402,
  quality: 80,
  sizes: "100vw",
});

export default function FeaturedProject() {
  return (
    <section
      id="proyecto-destacado"
      className={styles.project}
    >
      <Container>

        {/* =====================================
            CABECERA
        ===================================== */}

        <div className={styles.header}>

          <Reveal>
            <div className={styles.heading}>

              <h2 className={styles.title}>
                Moro
                <br />
                <strong>416</strong>
              </h2>

              <div className={styles.accent} />

            </div>
          </Reveal>


          <Reveal>
            <div className={styles.location}>

              <div className={styles.locationIcon}>
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                />
              </div>

              <div className={styles.locationContent}>

                <span>
                  HUANCAYO · JUNÍN
                </span>

                <p>
                  Av. Giráldez y Ferrocarril
                </p>

              </div>

            </div>
          </Reveal>

        </div>


        {/* =====================================
            IMAGEN PRINCIPAL
        ===================================== */}

        <Reveal>
          <div className={styles.visual}>

            <picture>
              <source
                media="(min-width: 700px)"
                srcSet={desktopSrcSet}
                sizes="(max-width: 1440px) 100vw, 1400px"
              />
              <source
                media="(max-width: 699px)"
                srcSet={mobileSrcSet}
                sizes="100vw"
              />
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <img
                {...mobileImgProps}
                className={styles.image}
              />
            </picture>

            <div className={styles.overlay} />


            <div className={styles.visualContent}>

              <span className={styles.visualLabel}>
                PROYECTO DESTACADO
              </span>

              <h3>
                Un proyecto que
                <br />
                <strong>materializa una visión.</strong>
              </h3>

              <p>
                Un desarrollo de uso mixto que integra
                departamentos, oficinas y espacios comerciales
                en una ubicación estratégica de Huancayo.
              </p>

            </div>


            <a
              href="https://www.ancosur.com/moro416"
              className={styles.explore}
            >
              <span>
                Conocer Moro 416
              </span>

              <span className={styles.exploreIcon}>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.7}
                />
              </span>
            </a>

          </div>
        </Reveal>


        {/* =====================================
            PARTE INFERIOR
        ===================================== */}

        <div className={styles.bottom}>

          <Reveal>
            <div className={styles.statement}>

              <span>
                MORO 416
              </span>

              <h3>
                Experiencia que se
                <br />
                convierte en <strong>ejecución.</strong>
              </h3>

            </div>
          </Reveal>


          <div className={styles.facts}>

            {facts.map((fact) => (

              <Reveal key={fact.label}>

                <div className={styles.fact}>

                  <strong>
                    {fact.value}
                  </strong>

                  <span>
                    {fact.label}
                  </span>

                </div>

              </Reveal>

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}