"use client";

import Image from "next/image";
import { marqueeSkills } from "@/lib/data";
import { FadeUp } from "./ScrollFx";

/* Skills strip + two counter-scrolling rows of work, like the reference's
 * client-logo bar and image wall. Content is duplicated once for a seamless loop. */

function GalleryRow({
  images,
  reverse = false,
  duration,
}: {
  images: { src: string; alt: string }[];
  reverse?: boolean;
  duration: string;
}) {
  const doubled = [...images, ...images];
  return (
    <div className="flex overflow-hidden">
      <div
        className={`animate-marquee flex w-max shrink-0 gap-4 pr-4 ${reverse ? "reverse" : ""}`}
        style={{ "--marquee-dur": duration } as React.CSSProperties}
      >
        {doubled.map((img, i) => {
          const isLoopCopy = i >= images.length;
          return (
            <Image
              key={`${img.src}-${i}`}
              src={img.src}
              alt={isLoopCopy ? "" : img.alt}
              aria-hidden={isLoopCopy}
              width={1200}
              height={760}
              className="h-40 w-64 rounded-2xl border border-line object-cover object-top md:aspect-[1.58] md:h-auto md:w-[28vw] md:max-w-[30rem]"
            />
          );
        })}
      </div>
    </div>
  );
}

const dataShots = [
  {
    src: "/images/projects/data-insights.svg",
    alt: "Data analytics dashboard with category comparisons",
  },
  {
    src: "/images/projects/feature-matrix.svg",
    alt: "Feature correlation heatmap and contribution bars",
  },
  {
    src: "/images/projects/validation-report.svg",
    alt: "Model validation report with a confusion matrix and ROC curve",
  },
  {
    src: "/images/projects/forecast-model.svg",
    alt: "Forecast chart with historical and projected values",
  },
];

const visionShots = [
  {
    src: "/images/projects/detection-lab.svg",
    alt: "Computer vision scene with object detection boxes",
  },
  {
    src: "/images/projects/segmentation-map.svg",
    alt: "Image segmentation preview with labeled regions",
  },
  {
    src: "/images/projects/neural-network.svg",
    alt: "Diagram of connected neural network layers",
  },
  {
    src: "/images/projects/image-classifier.svg",
    alt: "Image classification preview with confidence scores",
  },
];

export default function Showcase() {
  return (
    <section className="overflow-hidden py-20 md:py-28">
      {/* tech strip — stands in for the client-logo bar */}
      <FadeUp>
        <div className="flex overflow-hidden border-y border-line py-5">
          <div
            className="animate-marquee flex w-max shrink-0 items-center gap-10 pr-10"
            style={{ "--marquee-dur": "40s" } as React.CSSProperties}
          >
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="display flex items-center gap-10 whitespace-nowrap text-xl text-foreground/70 md:text-2xl"
              >
                {skill}
                <span className="grad-text text-base">✦</span>
              </span>
            ))}
          </div>
        </div>
      </FadeUp>

      <FadeUp delay={0.15} className="mt-14 space-y-4">
        <GalleryRow images={dataShots} duration="46s" />
        <GalleryRow images={visionShots} reverse duration="56s" />
      </FadeUp>
    </section>
  );
}
