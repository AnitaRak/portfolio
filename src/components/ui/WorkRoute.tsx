import type { CSSProperties } from "react";


import type { Step } from "@/types/profile";

const ROUTE_HEIGHT = 120;
const COLUMN_WIDTH = 200;

/** Hauteur de chaque arrêt sur le tracé, en pixels depuis le haut. */
const STOP_HEIGHTS = [84, 30, 72, 20, 50];

const stopHeight = (index: number) => STOP_HEIGHTS[index % STOP_HEIGHTS.length];

/** Relie les arrêts par une courbe souple, comme un itinéraire sur une carte. */
function buildRoute(stopCount: number) {
  let path = `M 0 ${stopHeight(0)}`;
  for (let index = 1; index < stopCount; index++) {
    const x = index * COLUMN_WIDTH;
    const middle = x - COLUMN_WIDTH / 2;
    path += ` C ${middle} ${stopHeight(index - 1)}, ${middle} ${stopHeight(index)}, ${x} ${stopHeight(index)}`;
  }
  return path;
}

/** Les étapes d'un projet, présentées comme les arrêts d'une tournée. */
export function WorkRoute({ steps }: { steps: Step[] }) {
  return (
    <div className="bg-tint">
      <div className="container-page py-10 md:py-12">
        <h2 className="text-2xl">Du terrain à la production</h2>
        <div className="relative mt-6 md:mt-4">
          <svg
            aria-hidden="true"
            className="route-line absolute top-0 left-2 hidden w-[calc(100%-0.5rem)] md:block"
            height={ROUTE_HEIGHT}
            viewBox={`0 0 ${steps.length * COLUMN_WIDTH} ${ROUTE_HEIGHT}`}
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d={buildRoute(steps.length)}
              className="stroke-accent"
              strokeWidth={3}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <ol
            className="grid md:grid-cols-(--columns)"
            style={{ "--columns": `repeat(${steps.length}, minmax(0, 1fr))` } as CSSProperties}
          >
            {steps.map(({ title, detail }, index) => {
              const isLast = index === steps.length - 1;
              return (
                <li
                  key={title}
                  className={`relative border-l-3 pb-6 pl-6 last:pb-0 md:border-l-0 md:pb-0 md:pl-0 md:pr-6 ${
                    isLast ? "border-transparent" : "border-accent"
                  }`}
                >
                  <div aria-hidden="true" className="hidden md:block" style={{ height: ROUTE_HEIGHT }}>
                    <span
                      className="absolute left-[7px] w-px bg-soft"
                      style={{ top: stopHeight(index), height: ROUTE_HEIGHT - stopHeight(index) }}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 -left-[9.5px] size-4 rounded-full border-3 border-accent md:top-(--stop) md:left-0 md:-translate-y-1/2 ${
                      isLast ? "bg-accent" : "bg-page"
                    }`}
                    style={{ "--stop": `${stopHeight(index)}px` } as CSSProperties}
                  />
                  <h3 className="text-xl md:mt-2">{title}</h3>
                  <p className="mt-1.5 text-base leading-snug">{detail}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
