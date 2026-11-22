"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import styles from "./dataSphere.module.scss";
import { items, profile, projects } from "../utils/staticText/staticText";
import { Key, RingSpec, Styles } from "../utils/types/types";
import dynamic from "next/dynamic";
const ContactForm = dynamic(() => import('../contactForm/contactForm').then(m => m.ContactForm))

const RINGS: RingSpec[] = [
  { radius: '--r1', count: 18, tiltX: 0,  tiltZ: 0,   speed: 10, dir: 1  },
  { radius: '--r2', count: 24, tiltX: 65, tiltZ: 30,  speed: 16, dir: -1 },
  { radius: '--r3', count: 30, tiltX: 90, tiltZ: -55, speed: 22, dir: 1  },
];

function Saturn({
  hue,
  idx,
  active,
  s
}: {
  hue: number;
  idx: number;
  active: boolean;
  s: Styles;
}) {
  return (
    <div
      id="about"
      className={s.saturn}
      data-active={active}
      style={{ ["--hue" as string]: String(hue) }}
    >
      <div
        className={s.sphere}
        data-active={active}
        style={{
          animationDuration: `${14 + idx * 3}s`,
          animationDirection: idx % 2 === 0 ? "normal" : "reverse",
          ["--hue" as string]: String(hue),
        }}
      >
        <span className={s.sphereSpec} />
      </div>

      {RINGS.map((r, ri) => (
        <div
          key={ri}
          className={s.ring}
          style={{
            width: `calc(var(${r.radius}) * 2)`,
            height: `calc(var(${r.radius}) * 2)`,
            transform: `translate(-50%, -50%) rotateX(${r.tiltX}deg) rotateZ(${r.tiltZ}deg)`,
          }}
        >
          <div
            className={s.ringRot}
            style={{
              ["--dur" as string]: `${r.speed}s`,
              animationDuration: `var(--dur)`,
              animationDirection: r.dir === 1 ? "normal" : "reverse",
            }}
          >
            {Array.from({ length: r.count }).map((_, i) => {
              const angle = (360 / r.count) * i;
              const ch = (i + ri + idx) % 2 === 0 ? "0" : "1";

              return (
                <span
                  key={i}
                  className={s.bit}
                  style={{
                    transform: `rotate(${angle}deg) translateX(var(${r.radius})) rotate(-${angle}deg)`
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SphereMenu() {
  const t = useTranslations("Sphere");
  const locale = useLocale();
  const projectTexts = t.raw("projects") as { category: string; description: string }[];
  const stacks = t.raw("stacks") as { group: string; items: string[] }[];

  const [open, setOpen] = useState<Key | null>(null);

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {items.map((it, idx) => {
          const active = open === it.key;

          return (
            <button
              key={it.key}
              type="button"
              onClick={() => setOpen(active ? null : it.key)}
              aria-expanded={active}
              className={styles.button}
            >
              <div className={styles.info}>
                <Saturn hue={it.hue} idx={idx} active={active} s={styles} />
                <span className={styles.label}>{t(`items.${it.key}.label`)}</span>
                <span className={styles.hint}>{t(`items.${it.key}.hint`)}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className={styles.panel}>
        {open === "projects" && (
          <div className={styles.projectsGrid}>
            {projects.slice(0, 3).map((p, idx) => (
              <a
                key={p.title}
                href={p.link}
                className={styles.card}
                target="_blank"
                rel="noopener noreferrer"
              >
                <p className={styles.category}>{projectTexts[idx]?.category}</p>
                <p className={styles.title}>{p.title}</p>
                <p className={styles.description}>{projectTexts[idx]?.description}</p>
              </a>
            ))}
          </div>
        )}

        {open === "stack" && (
          <div className={styles.stackGrid}>
            {stacks.map((s) => (
              <div key={s.group} className={styles.card}>
                <p className={styles.category}>{s.group}</p>

                <div className={styles.tags}>
                  {s.items.map((i) => (
                    <span key={i} className={styles.tag}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {open === "about" && (
          <div className={styles.panelInner}>
            <p className={styles.description}>{profile.tagline}</p>

            <Link href={`/${locale}/about`} prefetch={false} className={styles.link}>
              {t("aboutLink")}
            </Link>
          </div>
        )}

        {open === "contact" && <ContactForm />}
      </div>
    </section>
  );
}