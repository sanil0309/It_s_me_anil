"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { FileDown } from "lucide-react";
import { motion } from "framer-motion";
import { Loader } from "@/components/loader";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartLink } from "@/components/ui/smart-link";
import { SocialLinks } from "@/components/ui/social-links";
import { languageOrder, programs, type LanguageId } from "@/data/programs";
import { site } from "@/data/site";
import { useMedia, useReducedMotionPref } from "@/hooks/use-media";
import { cx } from "@/lib/utils";

const HeroCanvas = dynamic(() => import("@/components/three/hero-canvas"), { ssr: false });

let webgl: boolean | null = null;
function supportsWebGL() {
  if (webgl === null) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
const never = () => () => {};

export function Hero() {
  const canRender3D = useSyncExternalStore(never, supportsWebGL, () => null);
  const wide = useMedia("(min-width: 1024px)");
  const still = useReducedMotionPref();
  const [language, setLanguage] = useState<LanguageId>("c");
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // The loader leaves when the scene is drawn, and never holds the page past 3.5 seconds.
  useEffect(() => {
    const id = setTimeout(() => setLoaded(true), ready || canRender3D === false ? 500 : 3500);
    return () => clearTimeout(id);
  }, [ready, canRender3D]);

  const next = useCallback(
    () => setLanguage((l) => languageOrder[(languageOrder.indexOf(l) + 1) % languageOrder.length]),
    [],
  );
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => {
    setReady(false);
    setLoaded(true);
  }, []);

  return (
    <section id="top" aria-label="Introduction" className="hero-bg relative isolate overflow-hidden lg:min-h-svh">
      <Loader done={loaded} />

      <div className="hero-stage relative mt-16 h-[42svh] min-h-72 sm:h-[48svh] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
        <Image
          src="/images/workstation.webp"
          alt="A 3D developer desk with a monitor showing code, a glowing keyboard and a computer tower"
          width={1400}
          height={1050}
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 58vw, 100vw"
          className={cx(
            "absolute inset-0 h-full w-full object-contain transition-opacity duration-500 lg:left-auto lg:right-0 lg:w-[58%]",
            ready && "opacity-0",
          )}
        />
        {canRender3D && (
          <ErrorBoundary onError={onFail}>
            <HeroCanvas language={language} wide={wide} still={still} onReady={onReady} onFinished={next} onSelect={next} />
          </ErrorBoundary>
        )}
      </div>

      <div className="shell pointer-events-none relative z-10 pb-14 pt-2 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pb-12 lg:pt-24 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
        <div className="lg:max-w-[29rem] xl:max-w-[32rem]">
          <h1 className="whitespace-nowrap font-display text-[clamp(4.5rem,22vw,8rem)] font-bold leading-[0.82] tracking-[-0.045em] lg:text-[clamp(6rem,9.5vw,9.5rem)]">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden="true">
              {[...site.name.toUpperCase()].map((letter, i) => (
                <span key={i} className="hero-letter" style={{ "--i": i } as React.CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>
          <motion.div initial={{ x: -24 }} animate={loaded ? { x: 0 } : undefined} transition={{ duration: 0.8, ease: [0.2, 0.9, 0.3, 1] }}>
            <p className="mt-6 text-xl font-semibold lg:mt-8 lg:text-2xl">{site.degree}</p>
            <p className="mt-2 text-lg text-cyan">{site.roles}</p>
            <p className="mt-4 max-w-md text-lg text-mist">“{site.tagline}”</p>
          </motion.div>

          <div className="mt-7 flex flex-wrap gap-x-3 gap-y-4">
            <a href="#projects" className="key key-primary">Explore My Projects</a>
            <a href="#contact" className="key">Contact Me</a>
            <SmartLink href={site.resume} download={`${site.name}-Resume.pdf`} placeholder="Resume not added yet" className="key">
              <FileDown size={19} aria-hidden="true" />
              Download Resume
            </SmartLink>
          </div>
          <div className="mt-7">
            <SocialLinks />
          </div>
        </div>

        {canRender3D && (
          <div className="pointer-events-auto mt-10 lg:absolute lg:bottom-8 lg:right-0 lg:mt-0">
            <div role="group" aria-label="Program on the monitor" className="flex flex-wrap items-center gap-3">
              {wide && <p className="mr-1 text-mist">Type on your keyboard, or run a program in</p>}
              {!wide && <p className="w-full text-mist">Tap the 3D keys, or run a program in</p>}
              {languageOrder.map((id) => (
                <button key={id} type="button" className="key !min-h-11 !px-4 !py-2" aria-pressed={language === id} data-pressed={language === id} style={language === id ? ({ "--cap": "#2563f0", "--side": "#123a9c", color: "#fff" } as React.CSSProperties) : undefined} onClick={() => setLanguage(id)}>
                  {programs[id].label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
