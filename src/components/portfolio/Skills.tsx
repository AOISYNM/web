import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import ScrollReveal from "@/components/ScrollReveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const displayFont = { fontFamily: "'Cinzel Decorative', 'Cinzel', serif" };
const bodyFont = { fontFamily: "'Cinzel', serif" };

const radarConfig = {
  current: { color: "#FF3B16" },
} satisfies ChartConfig;

type RadarKey = keyof typeof radarConfig;
type RadarRow = { topic: string; description: string } & Record<
  RadarKey,
  number
>;

const radarData: RadarRow[] = [
  {
    topic: "Logical Thinking",
    description: "Breaking complex problems into structured steps",
    current: 80,

  },
  {
    topic: "Problem Solving",
    description: "Finding effective solutions to difficult challenges",
    current: 75,

  },
  {
    topic: "Technical Knowledge",
    description: "Understanding programming concepts and systems",
    current: 75,

  },
  {
    topic: "AI & Computational Thinking",
    description: "Exploring intelligent systems, ML, DL and NLP",
    current: 65,

  },
  {
    topic: "Creativity & Innovation",
    description: "Turning ideas into original digital solutions",
    current: 80,

  },
  {
    topic: "Learning Agility",
    description: "Adapting quickly and learning unfamiliar technologies",
    current: 85,

  },
];

const radarKeys = Object.keys(radarConfig) as RadarKey[];

/** Splits a long axis label into short lines so it fits on small screens */
function wrapLabel(text: string, maxChars = 13) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const TICK_LINE_HEIGHT = 1.2; // em

/** Custom axis label: wraps onto several lines, grows away from the chart */
function RadarAxisTick({
  x = 0,
  y = 0,
  index = 0,
  payload,
  textAnchor,
}: {
  x?: number;
  y?: number;
  index?: number;
  payload?: { value: string };
  textAnchor?: "start" | "middle" | "end" | "inherit";
}) {
  const lines = wrapLabel(payload?.value ?? "");
  // Labels near the top extend upward, labels near the bottom extend downward
  const angle = ((90 - (360 * index) / radarData.length) * Math.PI) / 180;
  const lift =
    ((1 + Math.sin(angle)) / 2) * (lines.length - 1) * TICK_LINE_HEIGHT;

  return (
    <text
      x={x}
      y={y}
      textAnchor={textAnchor}
      fill="#E8E5E0"
      style={bodyFont}
      className="text-[9px] font-bold tracking-[0.06em] sm:text-[11px]"
    >
      {lines.map((line, i) => (
        <tspan
          key={line}
          x={x}
          dy={i === 0 ? `${0.35 - lift}em` : `${TICK_LINE_HEIGHT}em`}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

type RadarTooltipProps = {
  active?: boolean;
  payload?: {
    dataKey?: string | number;
    value?: number | string;
    payload?: RadarRow;
  }[];
};

/** Tooltip styled to match the site (independent of the shadcn theme) */
function RadarTooltip({ active, payload }: RadarTooltipProps) {
  if (!active || !payload?.length) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  return (
    <div
      style={bodyFont}
      className="max-w-[220px] rounded-md border border-[#E8E5E0]/10 bg-[#0D0D0D]/95 px-3 py-2.5 shadow-[0_0_16px_rgba(213,34,15,0.15)] backdrop-blur"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF3B16]">
        {row.topic}
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-[#9A9692]">
        {row.description}
      </p>
      <div className="mt-2.5 flex flex-col gap-1">
        {[...payload].reverse().map((item) => {
          const key = item.dataKey as RadarKey;
          const cfg = radarConfig[key];
          if (!cfg) return null;
          return (
            <div
              key={key}
              className="flex items-center justify-between gap-4 text-[11px] font-bold tracking-widest text-[#E8E5E0]"
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cfg.color }}
                />
              </span>
              <span>{item.value}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SkillRadar() {
  const ref = useRef<HTMLDivElement>(null);
  // Mount the chart when it scrolls into view so its draw-in animation is seen
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();

  const ariaLabel = `Radar chart of core strengths: ${radarData
    .map((r) => `${r.topic} ${r.current} percent`)
    .join(", ")}`;

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#E8E5E0]/10 bg-[#0D0D0D] p-6 sm:p-8 md:p-10">
      {/* Soft crimson glow behind the chart */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(213,34,15,0.10),transparent_62%)]"
      />

      <div className="relative flex flex-col items-start">
        <h3
          style={bodyFont}
          className="mb-4 max-w-full border-l-2 border-[#FF3B16] bg-gradient-to-r from-[#D5220F]/20 to-transparent py-1.5 pl-3 pr-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF3B16] md:text-[11px] md:tracking-[0.25em]"
        >
          Core Strengths
        </h3>

        <div
          ref={ref}
          role="img"
          aria-label={ariaLabel}
          className="mx-auto aspect-square w-full max-w-[440px]"
        >
          {inView && (
            <ChartContainer
              config={radarConfig}
              className="aspect-auto h-full w-full"
            >
              <RadarChart
                data={radarData}
                outerRadius="66%"
                margin={{ top: 28, right: 28, bottom: 28, left: 28 }}
              >
                <ChartTooltip cursor={false} content={<RadarTooltip />} />
                <PolarGrid stroke="#E8E5E0" strokeOpacity={0.14} />
                <PolarAngleAxis
                  dataKey="topic"
                  tick={<RadarAxisTick />}
                />
                <PolarRadiusAxis
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                />
                {radarKeys.map((key) => (
                  <Radar
                    key={key}
                    dataKey={key}
                    stroke={`var(--color-${key})`}
                    strokeWidth={2}
                    fill={`var(--color-${key})`}
                    fillOpacity={key === "current" ? 0.5 : 0.3}
                    dot={{
                      r: 3,
                      fillOpacity: 1,
                      fill: `var(--color-${key})`,
                    }}
                    isAnimationActive={!reduceMotion}
                  />
                ))}
              </RadarChart>
            </ChartContainer>
          )}
        </div>

        {/* Legend */}
        <ul className="mt-6 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {[...radarKeys].reverse().map((key) => (
            <li
              key={key}
              style={bodyFont}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A9692]"
            >
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type IconPath = { d: string; box: string; tint: string; fit?: string };

const ICON_PATHS: Record<string, IconPath> = {
  "Python": { d: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z", box: "0 0 24 24", tint: "#7FB3E5" },
  "Pandas": { d: "M16.922 0h2.623v18.104h-2.623zm-4.126 12.94h2.623v2.57h-2.623zm0-7.037h2.623v5.446h-2.623zm0 11.197h2.623v5.446h-2.623zM4.456 5.896h2.622V24H4.455zm4.213 2.559h2.623v2.57H8.67zm0 4.151h2.623v5.447H8.67zm0-11.187h2.623v5.446H8.67Z", box: "0 0 24 24", tint: "#9FA8F5" },
  "NumPy": { d: "M10.315 4.876L6.3048 2.8517l-4.401 2.1965 4.1186 2.0683zm1.8381.9277l4.2045 2.1223-4.3622 2.1906-4.125-2.0718zm5.6153-2.9213l4.3193 2.1658-3.863 1.9402-4.2131-2.1252zm-1.859-.9329L12.021 0 8.1742 1.9193l4.0068 2.0208zm-3.0401 16.7443V24l4.7107-2.3507-.0053-5.3085zm4.7037-4.2057l-.0052-5.2528-4.6985 2.3356v5.2546zm5.6553-.9845v5.327l-4.0178 2.0052-.0029-5.3028zm0-1.8626V6.4214l-4.0253 2.001.0034 5.2633zM11.2062 11.571L8.0333 9.9756v6.895s-3.8804-8.2564-4.2399-8.998c-.0463-.0957-.2371-.2007-.2858-.2262C2.8118 7.2812.773 6.2485.773 6.2485V18.43l2.8204 1.5076v-6.3674s3.8392 7.3775 3.878 7.458c.0389.0807.4245.8582.8362 1.1314.5485.363 2.8992 1.7766 2.8992 1.7766z", box: "0 0 24 24", tint: "#7FB2D6" },
  "Scikit-learn": { d: "M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088a9.74 9.74 0 0 0 .584-.643c.043-.292.205-.66.489-1.106a1.848 1.848 0 0 1-.537.176c-.144.265-.37.55-.676.855-.354.335-.607.554-.76.656a.795.795 0 0 1-.437.152c-.35 0-.514-.308-.494-.924-.22.316-.425.549-.612.7a.914.914 0 0 1-.578.224c-.194 0-.36-.09-.496-.273a1.03 1.03 0 0 1-.193-.507 4.016 4.016 0 0 1-.726.583c-.224.132-.47.197-.74.197-.3 0-.543-.096-.727-.288a.978.978 0 0 1-.257-.524v.004c-.3.276-.564.48-.79.611a1.295 1.295 0 0 1-.649.197.693.693 0 0 1-.571-.275c-.145-.183-.218-.43-.218-.739 0-.464.101-1.02.302-1.67.201-.65.445-1.25.733-1.797l.842-.312a.21.21 0 0 1 .06-.013c.063 0 .116.047.157.14.04.095.061.221.061.38 0 .451-.104.888-.312 1.31-.207.422-.532.873-.974 1.352-.018.23-.027.388-.027.474 0 .193.036.345.106.458.071.113.165.169.282.169a.71.71 0 0 0 .382-.13c.132-.084.333-.26.602-.523.028-.418.187-.798.482-1.142.324-.38.685-.569 1.08-.569.206 0 .37.054.494.16a.524.524 0 0 1 .186.417c0 .458-.486.829-1.459 1.114.088.43.32.646.693.646a.807.807 0 0 0 .417-.117c.129-.076.321-.243.575-.497.032-.252.118-.495.259-.728.182-.3.416-.544.701-.73.285-.185.537-.278.756-.278.276 0 .47.127.58.381l.677-.374h.186l-.292.971c-.15.488-.226.823-.226 1.004 0 .19.067.285.202.285.086 0 .181-.045.285-.137.104-.092.25-.232.437-.42v.001c.143-.155.274-.32.392-.494-.19-.084-.285-.21-.285-.375 0-.17.058-.352.174-.545.116-.194.275-.29.479-.29.172 0 .258.088.258.265 0 .139-.05.338-.149.596.367-.04.687-.32.961-.842l.228-.01c1.059-2.438.828-5.075-.83-6.732-1.019-1.02-2.408-1.5-3.895-1.471zm4.725 8.203a8.938 8.938 0 0 1-1.333 2.151 1.09 1.09 0 0 0-.012.147c0 .168.047.309.14.423.092.113.206.17.34.17.296 0 .714-.264 1.254-.787-.001.04-.003.08-.003.121 0 .146.012.368.036.666l.733-.172c0-.2.003-.357.01-.474.01-.157.033-.33.066-.517.02-.11.07-.216.152-.315l.186-.216a5.276 5.276 0 0 1 .378-.397c.062-.055.116-.099.162-.13a.26.26 0 0 1 .123-.046c.055 0 .083.035.083.106 0 .07-.052.236-.156.497-.194.486-.292.848-.292 1.084 0 .175.046.314.136.418a.45.45 0 0 0 .358.155c.365 0 .803-.269 1.313-.808v-.381c-.361.426-.623.64-.784.64-.109 0-.163-.067-.163-.2 0-.1.065-.316.195-.65.19-.486.285-.836.285-1.048a.464.464 0 0 0-.112-.319.36.36 0 0 0-.282-.127c-.165 0-.354.077-.567.233-.213.156-.5.436-.863.84.053-.262.165-.622.335-1.08l-.809.156a6.54 6.54 0 0 0-.399 1.074c-.04.156-.07.316-.092.48a7.447 7.447 0 0 1-.49.45.38.38 0 0 1-.229.08.208.208 0 0 1-.174-.082.352.352 0 0 1-.064-.222c0-.1.019-.214.056-.343.038-.13.12-.373.249-.731l.308-.849zm-17.21-2.927c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486zm12.285.358h.166v.21H15.4zm.427 0h.166v.865l.46-.455h.195l-.364.362.428.684h-.198l-.357-.575-.164.166v.41h-.166zm1.016 0h.166v.21h-.166zm.481.122h.166v.288h.172v.135h-.172v.717c0 .037.006.062.02.075.012.013.037.02.074.02a.23.23 0 0 0 .078-.01v.141a.802.802 0 0 1-.136.014.23.23 0 0 1-.15-.043.15.15 0 0 1-.052-.123v-.79h-.141v-.136h.141zm-3.562.258c.081 0 .15.012.207.038.057.024.1.061.13.11s.045.106.045.173h-.176c-.006-.111-.075-.167-.208-.167a.285.285 0 0 0-.164.041.134.134 0 0 0-.06.117c0 .035.015.065.045.088.03.024.08.044.15.06l.16.039a.47.47 0 0 1 .224.105c.047.046.07.108.07.186a.3.3 0 0 1-.052.175.327.327 0 0 1-.152.116.585.585 0 0 1-.226.041c-.136 0-.24-.03-.309-.088-.069-.059-.105-.149-.109-.269h.176c.004.037.01.065.017.084a.166.166 0 0 0 .034.054c.044.043.112.065.204.065a.31.31 0 0 0 .177-.045.139.139 0 0 0 .067-.119.116.116 0 0 0-.038-.09.287.287 0 0 0-.124-.055l-.156-.038a1.248 1.248 0 0 1-.159-.05.359.359 0 0 1-.098-.061.22.22 0 0 1-.058-.083.32.32 0 0 1-.016-.108c0-.096.036-.174.109-.232a.45.45 0 0 1 .29-.087zm1.035 0a.46.46 0 0 1 .202.043.351.351 0 0 1 .187.212.577.577 0 0 1 .023.126h-.168a.256.256 0 0 0-.078-.168.242.242 0 0 0-.17-.06.248.248 0 0 0-.155.05.306.306 0 0 0-.1.144.662.662 0 0 0-.034.224.58.58 0 0 0 .035.214.299.299 0 0 0 .101.135.261.261 0 0 0 .157.048c.142 0 .227-.084.256-.252h.167a.519.519 0 0 1-.065.22.35.35 0 0 1-.146.138.464.464 0 0 1-.216.048.448.448 0 0 1-.246-.066.441.441 0 0 1-.161-.192.703.703 0 0 1-.057-.293c0-.085.01-.163.032-.233a.522.522 0 0 1 .095-.182.403.403 0 0 1 .15-.117.453.453 0 0 1 .191-.04zm.603.03h.166v1.046H15.4zm1.443 0h.166v1.046h-.166zm-5.05.618c-.08 0-.2.204-.356.611-.155.407-.308.977-.459 1.71.281-.312.509-.662.683-1.05.175-.387.262-.72.262-.999a.455.455 0 0 0-.036-.197c-.025-.05-.056-.075-.093-.075zm4.662 1.797c-.221 0-.431.188-.629.563-.197.376-.296.722-.296 1.038 0 .12.029.216.088.29a.273.273 0 0 0 .223.111c.221 0 .43-.188.625-.565.196-.377.294-.725.294-1.043a.457.457 0 0 0-.083-.29.269.269 0 0 0-.222-.104zm-2.848.007c-.146 0-.285.11-.417.333-.133.222-.2.51-.2.866.566-.159.849-.452.849-.881 0-.212-.077-.318-.232-.318Z", box: "0 0 24 24", tint: "#FFA652" },
  "TensorFlow": { d: "M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z", box: "0 0 24 24", tint: "#FFA94D" },
  "PyTorch": { d: "M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226 1.327 1.327 0 0015.573 3.9z", box: "0 0 24 24", tint: "#FF6B4A" },
  "Streamlit": { d: "M16.673 11.32l6.862-3.618c.233-.136.554.12.442.387L20.463 17.1zm-8.556-.229l3.473-5.187c.203-.328.578-.316.793-.028l7.886 11.75zm-3.375 7.25c-.28 0-.835-.284-.993-.716l-3.72-9.46c-.118-.331.139-.614.48-.464l19.474 10.306c-.149.147-.453.337-.72.334z", box: "0 0 24 24", tint: "#FF7B72" },
  "FastAPI": { d: "M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896", box: "0 0 24 24", tint: "#4FD6C0" },
  "Django": { d: "M11.146 0h3.924v18.166c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.002 2.65-6.6 6.753-6.6.637 0 1.121.05 1.707.203zm0 9.143a3.894 3.894 0 00-1.325-.204c-1.988 0-3.134 1.223-3.134 3.365 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.098c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.53 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39z", box: "0 0 24 24", tint: "#44B78B", fit: "scale(0.86) translateY(-0.04em)" },
  "Next.js": { d: "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z", box: "0 0 24 24", tint: "#E8E5E0" },
  "TypeScript": { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z", box: "0 0 24 24", tint: "#6FB3F2" },
  "Tailwind CSS": { d: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z", box: "0 0 24 24", tint: "#6AD7F2" },
  "XGBoost": { d: "M9.68 2.14 L9.25 2.43 L8.81 2.87 L8.52 3.45 L8.38 4.17 L8.38 4.90 L7.80 5.04 L7.22 5.62 L6.93 6.20 L6.78 6.64 L6.78 7.36 L7.07 8.09 L8.09 9.10 L8.09 10.12 L6.93 11.28 L6.35 12.00 L6.20 12.29 L6.20 13.30 L6.64 14.03 L7.36 14.61 L8.67 15.48 L9.10 15.91 L8.67 16.78 L8.09 17.65 L7.51 18.81 L7.51 19.83 L7.80 20.41 L8.09 20.70 L10.12 21.71 L10.55 21.86 L11.42 21.86 L12.00 21.57 L12.43 21.13 L13.30 19.68 L13.74 19.39 L14.17 19.68 L14.75 20.26 L15.19 20.55 L15.77 20.84 L16.64 20.84 L17.07 20.70 L17.65 20.41 L17.65 10.55 L17.51 10.26 L16.78 9.54 L17.07 9.10 L17.07 7.94 L16.93 7.51 L16.64 7.07 L16.20 6.64 L15.62 6.35 L14.46 6.35 L13.45 5.19 L13.01 5.04 L12.87 3.59 L12.58 3.01 L11.86 2.29 L11.28 2.00 L10.12 2.00 Z", box: "0 0 24 24", tint: "#93B8E8" },
};

/** Brand-colored <svg> glyph, sized in em so it scales with the chip */
function BrandIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const icon = ICON_PATHS[name];
  if (!icon) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox={icon.box}
      className={className}
      style={
        {
          color: icon.tint,
          ...(icon.fit ? { transform: icon.fit } : {}),
        } as CSSProperties
      }
    >
      <path fill="currentColor" fillRule="evenodd" d={icon.d} />
    </svg>
  );
}
type OrbitNode = { name: string; role: string };
type OrbitRing = {
  label: string;
  diameter: number;
  mobileDiameter: number;
  duration: number;
  clockwise: boolean;
  phase: number;
  line: "solid" | "dashed";
  accent: string;
  glow: string;
  nodes: OrbitNode[];
};

const ORBIT_RINGS: OrbitRing[] = [
  {
    label: "Data Foundations",
    diameter: 36,
    mobileDiameter: 42,
    duration: 80,
    clockwise: true,
    phase: 20,
    line: "solid",
    accent: "#FF3B16",
    glow: "rgba(255,59,22,0.30)",
    nodes: [
      { name: "Python", role: "Language" },
      { name: "Pandas", role: "Data analysis" },
      { name: "NumPy", role: "Numerical computing" },
      { name: "Scikit-learn", role: "Classical ML" },
    ],
  },
  {
    label: "Models & Apps",
    diameter: 58,
    mobileDiameter: 57,
    duration: 120,
    clockwise: false,
    phase: 65,
    line: "dashed",
    accent: "#D5220F",
    glow: "rgba(213,34,15,0.34)",
    nodes: [
      { name: "TensorFlow", role: "Deep learning" },
      { name: "PyTorch", role: "Neural networks" },
      { name: "XGBoost", role: "Gradient boosting" },
      { name: "Streamlit", role: "Data apps" },
    ],
  },
  {
    label: "Web & Delivery",
    diameter: 79,
    mobileDiameter: 72,
    duration: 170,
    clockwise: true,
    phase: 45,
    line: "solid",
    accent: "#E8E5E0",
    glow: "rgba(232,229,224,0.22)",
    nodes: [
      { name: "FastAPI", role: "Backend APIs" },
      { name: "Django", role: "Python web framework" },
      { name: "Next.js", role: "React framework" },
      { name: "TypeScript", role: "Typed JavaScript" },
      { name: "Tailwind CSS", role: "Utility-first styling" },
    ],
  },
];

/** The single word the orbit's core displays */
const CORE_TEXT = "SKILLS";

/** Seeded starfield so every load has the same sky */
const STARS = (() => {
  let s = 42;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  return Array.from({ length: 44 }, () => ({
    left: rnd() * 100,
    top: rnd() * 100,
    size: 0.8 + rnd() * 1.5,
    tw: 3.5 + rnd() * 4,
    twd: rnd() * 4,
    peak: 0.3 + rnd() * 0.45,
    crimson: rnd() > 0.86,
  }));
})();

/** Bezel ring: a tick every 5°, a longer orange tick every 30° */
const BEZEL_TICKS = Array.from({ length: 72 }, (_, i) => ({
  angle: i * 5,
  major: i % 6 === 0,
}));

const ORBIT_CSS = `
@keyframes sk-spin { to { transform: rotate(360deg); } }
@keyframes sk-pulse {
  0% { transform: scale(1); opacity: 0.45; }
  100% { transform: scale(2); opacity: 0; }
}
@keyframes sk-twinkle {
  0%, 100% { opacity: 0.1; }
  50% { opacity: var(--sk-peak, 0.5); }
}

.sk-fwd { animation: sk-spin var(--sk-dur, 90s) linear infinite; }
.sk-bwd { animation: sk-spin var(--sk-dur, 90s) linear infinite reverse; }
.sk-pulse { animation: sk-pulse 6s cubic-bezier(0.2, 0.6, 0.3, 1) infinite; }
.sk-star { animation: sk-twinkle var(--sk-tw, 5s) ease-in-out var(--sk-twd, 0s) infinite; }

/* Stage font-size drives every node size, so the orbit scales as one.
   Phones: tied to the stage width (capped at 520px). md and up: the original sizing. */
.sk-stage {
  font-size: clamp(8px, calc(min(100vw - 3rem, 520px) * 0.025), 13px);
}
@media (min-width: 768px) {
  .sk-stage {
    font-size: clamp(9.5px, calc((100vw - 3rem) * 0.0145), 11.6px);
  }
}

/* Stop all motion while the orbit is off screen */
.sk-stage[data-run="false"] * { animation-play-state: paused !important; }

/* Engaging a skill pauses its ring (ring + counter-spin together) */
.sk-ring:hover,
.sk-ring:hover .sk-counter { animation-play-state: paused; }
.sk-ring:has(.sk-chip:focus-visible),
.sk-ring:has(.sk-chip:focus-visible) .sk-counter { animation-play-state: paused; }

.sk-spoke:hover { z-index: 30; }
.sk-spoke:has(.sk-chip:focus-visible) { z-index: 30; }

/* Lift the ring that holds the active skill above the other rings, so its
   tooltip is never covered by a chip from a neighbouring ring */
.sk-wrap:has(.sk-chip:hover),
.sk-wrap:has(.sk-chip:focus-visible) { z-index: 20; }

/* Comet: a short glowing arc that trails a bright head around each ring */
.sk-comet {
  position: absolute;
  inset: -1px;
  border-radius: 9999px;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px));
  mask-image: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px));
}
.sk-comet-fwd { background: conic-gradient(from 0deg, transparent 0deg 235deg, var(--sk-accent) 360deg); }
.sk-comet-bwd { background: conic-gradient(from 0deg, var(--sk-accent) 0deg, transparent 125deg 360deg); }
.sk-head {
  position: absolute;
  left: 50%;
  top: 0;
  width: 0.62em;
  height: 0.62em;
  border-radius: 9999px;
  transform: translate(-50%, -50%);
  background: var(--sk-accent);
  box-shadow: 0 0 0 0.2em #050505, 0 0 0.85em 0.2em var(--sk-glow);
  pointer-events: none;
}

/* Skill node */
.sk-chip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.62em;
  white-space: nowrap;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  padding: 0.42em 1.12em 0.42em 0.42em;
  border-radius: 9999px;
  border: 1px solid rgba(232, 229, 224, 0.14);
  background: linear-gradient(180deg, rgba(26, 26, 26, 0.97), rgba(9, 9, 9, 0.97));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  color: #E8E5E0;
  font-family: 'Cinzel', serif;
  font-size: 1em;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  transition: border-color 0.3s, box-shadow 0.3s, color 0.3s, transform 0.3s;
}
.sk-chip:hover,
.sk-chip:focus-visible {
  border-color: var(--sk-tint, var(--sk-accent));
  color: #fff;
  transform: scale(1.07);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7), 0 0 1.05em var(--sk-glow), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

/* Icon badge: a tinted, glowing disc so each skill's logo reads at a glance.
   The plain declarations are fallbacks for browsers without color-mix(). */
.sk-ic-wrap {
  --sk-c: var(--sk-tint, var(--sk-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 2.1em;
  height: 2.1em;
  border-radius: 9999px;
  border: 1px solid rgba(232, 229, 224, 0.28);
  border: 1px solid color-mix(in srgb, var(--sk-c) 65%, transparent);
  background: rgba(255, 255, 255, 0.08);
  background: radial-gradient(
    circle at 32% 26%,
    color-mix(in srgb, var(--sk-c) 40%, transparent),
    color-mix(in srgb, var(--sk-c) 10%, transparent) 72%
  );
  box-shadow: 0 0 0.9em var(--sk-glow);
  box-shadow:
    0 0 0.7em color-mix(in srgb, var(--sk-c) 27%, transparent),
    inset 0 0 0.5em color-mix(in srgb, var(--sk-c) 15%, transparent);
  transition: transform 0.3s, box-shadow 0.3s, background 0.3s;
}
.sk-chip .sk-ic {
  width: 1.3em;
  height: 1.3em;
  flex: none;
  color: var(--sk-c, var(--sk-tint, var(--sk-accent)));
  filter: drop-shadow(0 0 0.22em currentColor);
  transition: transform 0.3s;
}
.sk-chip:hover .sk-ic-wrap,
.sk-chip:focus-visible .sk-ic-wrap {
  transform: scale(1.1);
  background: radial-gradient(
    circle at 32% 26%,
    color-mix(in srgb, var(--sk-c) 62%, transparent),
    color-mix(in srgb, var(--sk-c) 20%, transparent) 75%
  );
  box-shadow:
    0 0 1.05em color-mix(in srgb, var(--sk-c) 48%, transparent),
    inset 0 0 0.5em color-mix(in srgb, var(--sk-c) 22%, transparent);
}
.sk-chip:hover .sk-ic,
.sk-chip:focus-visible .sk-ic { transform: scale(1.1); }
.sk-tip {
  position: absolute;
  left: 50%;
  top: calc(100% + 0.7em);
  transform: translate(-50%, -4px);
  padding: 0.45em 1em;
  border-radius: 9999px;
  border: 1px solid var(--sk-glow);
  background: rgba(9, 9, 9, 0.96);
  color: #E8E5E0;
  font-size: 0.82em;
  font-weight: 600;
  letter-spacing: 0.14em;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s, transform 0.3s;
}
.sk-chip:hover .sk-tip,
.sk-chip:focus-visible .sk-tip { opacity: 1; transform: translate(-50%, 0); }

/* Touch screens: a tap focuses the chip, so show its tooltip and pause its
   ring on focus too (sticky :hover is unreliable on phones) */
@media (hover: none) {
  .sk-chip:focus {
    border-color: var(--sk-tint, var(--sk-accent));
    color: #fff;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7), 0 0 1.05em var(--sk-glow), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }
  .sk-chip:focus .sk-ic-wrap {
    transform: scale(1.1);
    background: radial-gradient(
      circle at 32% 26%,
      color-mix(in srgb, var(--sk-c) 62%, transparent),
      color-mix(in srgb, var(--sk-c) 20%, transparent) 75%
    );
    box-shadow:
      0 0 1.05em color-mix(in srgb, var(--sk-c) 48%, transparent),
      inset 0 0 0.5em color-mix(in srgb, var(--sk-c) 22%, transparent);
  }
  .sk-chip:focus .sk-tip { opacity: 1; transform: translate(-50%, 0); }
  .sk-ring:has(.sk-chip:focus),
  .sk-ring:has(.sk-chip:focus) .sk-counter { animation-play-state: paused; }
  .sk-spoke:has(.sk-chip:focus) { z-index: 30; }
  .sk-wrap:has(.sk-chip:focus) { z-index: 20; }
}

/* Phones: tighter chips, and tooltips that wrap instead of running off screen */
@media (max-width: 767px) {
  .sk-chip {
    gap: 0.5em;
    padding: 0.36em 0.92em 0.36em 0.36em;
    letter-spacing: 0.06em;
  }
  .sk-ic-wrap {
    width: 1.95em;
    height: 1.95em;
  }
  .sk-tip {
    top: calc(100% + 0.6em);
    width: max-content;
    max-width: 13em;
    white-space: normal;
    text-align: center;
    line-height: 1.3;
    font-size: 1em;
    letter-spacing: 0.06em;
    padding: 0.4em 0.8em;
    border-radius: 0.9em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sk-fwd, .sk-bwd, .sk-pulse, .sk-star { animation: none; }
}
`;

/** Ring sizes: phone diameter by default, tablet+ diameter from md up */
const RING_SIZE_CSS = ORBIT_RINGS.map(
  (ring, i) => `
.sk-wrap-${i} { inset: ${(100 - ring.mobileDiameter) / 2}%; }
@media (min-width: 768px) {
  .sk-wrap-${i} { inset: ${(100 - ring.diameter) / 2}%; }
}`,
).join("");

const ORBIT_STYLES = ORBIT_CSS + RING_SIZE_CSS;

const ringVariants = (i: number): Variants => ({
  hidden: { opacity: 0, scale: 0.55 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.5,
      ease: EASE,
      delay: 0.2 + i * 0.22,
      delayChildren: 0.6 + i * 0.22,
      staggerChildren: 0.1,
    },
  },
});

const chipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.6, ease: "easeOut" } },
};

/** Divider pieces: the two rules draw outward from the centre gem */
const ruleVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0 },
  show: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 1.2, ease: EASE, delay: 0.3 },
  },
};

const gemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.3, rotate: -90 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 1, ease: EASE },
  },
};

function SkillOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  // `shown` plays the entrance once; `running` pauses the spin off screen
  const shown = useInView(ref, { once: true, amount: 0.25 });
  const running = useInView(ref);
  const reduceMotion = useReducedMotion();

  const initial = reduceMotion ? false : "hidden";
  const state = reduceMotion || shown ? "show" : "hidden";

  return (
    <div
      role="group"
      aria-label="Extended tech stack"
      className="mb-10 flex flex-col items-center md:mb-14 lg:mb-16"
    >
      <style>{ORBIT_STYLES}</style>

      <ScrollReveal direction="up" distance={80} duration={0.9}>
        <h2
          id="skills-heading"
          style={displayFont}
          className="pb-1 text-center text-[clamp(2rem,9vw,5.5rem)] font-black leading-[1.08] tracking-[0.02em] lg:text-[clamp(3rem,5.5vw,4.75rem)]"
        >
          <span className="block text-[#E8E5E0]">Technical</span>{" "}
          <span className="-mx-[0.2em] -mt-[0.1em] block bg-gradient-to-b from-[#FF3B16] to-[#D5220F] bg-clip-text px-[0.2em] pb-[0.15em] pt-[0.1em] text-transparent">
            Stack
          </span>
        </h2>
      </ScrollReveal>

      <div
        ref={ref}
        data-run={running ? "true" : "false"}
        className="sk-stage relative mx-auto mt-10 aspect-square w-full max-w-[520px] select-none md:max-w-[800px]"
      >
        {/* Backdrop: crimson glow + slow tick bezel + starfield */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          variants={fadeVariants}
          initial={initial}
          animate={state}
        >
          <div className="absolute inset-[-8%] bg-[radial-gradient(circle,rgba(213,34,15,0.13)_0%,rgba(213,34,15,0.05)_36%,transparent_64%)]" />
          {STARS.map((star, i) => (
            <i
              key={i}
              className={`sk-star absolute rounded-full ${
                star.crimson ? "bg-[#FF3B16]" : "bg-[#E8E5E0]"
              }`}
              style={
                {
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  "--sk-tw": `${star.tw}s`,
                  "--sk-twd": `${star.twd}s`,
                  "--sk-peak": star.peak,
                } as CSSProperties
              }
            />
          ))}
          <svg
            viewBox="-50 -50 100 100"
            fill="none"
            className="sk-bwd absolute inset-[2%] h-[96%] w-[96%]"
            style={{ "--sk-dur": "360s" } as CSSProperties}
          >
            {BEZEL_TICKS.map((t) => (
              <line
                key={t.angle}
                x1="0"
                y1="-49"
                x2="0"
                y2={t.major ? -45.8 : -47.6}
                transform={`rotate(${t.angle})`}
                stroke={t.major ? "#FF3B16" : "#E8E5E0"}
                strokeOpacity={t.major ? 0.85 : 0.28}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        </motion.div>

        {/* Core (a little larger on phones so its label fits) — carries
            a single "SKILLS" wordmark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            style={displayFont}
            className="pointer-events-auto relative flex aspect-square w-[19%] cursor-pointer items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_26%,#FF8A55_0%,#FF3B16_32%,#C71F0D_64%,#5E0606_100%)] shadow-[0_0_46px_rgba(255,59,22,0.38),0_0_12px_rgba(255,59,22,0.3),inset_0_2px_6px_rgba(255,255,255,0.4),inset_0_-12px_26px_rgba(0,0,0,0.5)] md:w-[14.5%]"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={
              reduceMotion || shown
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.4 }
            }
            transition={{ duration: 1.2, ease: EASE }}
            whileHover={{ scale: 1.06 }}
          >
            {/* Expanding pulse halo — the main "notice me" cue */}
            <span
              aria-hidden="true"
              className="sk-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#FF3B16]/60"
            />
            {/* Crisp static rim just outside the blob */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[7%] rounded-full border border-[#FF3B16]/45"
            />
            {/* Inner bevel highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[9%] rounded-full border border-white/25"
            />
            <span
              className="relative whitespace-nowrap px-1 text-center text-[1em] font-black uppercase leading-none tracking-[0.14em] text-white md:text-[1.08em]"
              style={{
                textShadow:
                  "0 1px 2px rgba(0,0,0,0.4), 0 0 14px rgba(255,238,230,0.45)",
              }}
            >
              {CORE_TEXT}
            </span>
          </motion.div>
        </div>

        {/* Rings (sized per breakpoint by the .sk-wrap-N rules in RING_SIZE_CSS) */}
        {ORBIT_RINGS.map((ring, ri) => {
          const ringSpin = ring.clockwise ? "sk-fwd" : "sk-bwd";
          const counterSpin = ring.clockwise ? "sk-bwd" : "sk-fwd";
          return (
            <motion.div
              key={ring.label}
              className={`sk-wrap sk-wrap-${ri} pointer-events-none absolute`}
              variants={ringVariants(ri)}
              initial={initial}
              animate={state}
            >
              <ul
                aria-label={ring.label}
                className={`sk-ring ${ringSpin} absolute inset-0 m-0 list-none rounded-full p-0`}
                style={
                  {
                    "--sk-dur": `${ring.duration}s`,
                    "--sk-accent": ring.accent,
                    "--sk-glow": ring.glow,
                    borderWidth: 1,
                    borderStyle: ring.line,
                    borderColor: "rgba(232,229,224,0.13)",
                  } as CSSProperties
                }
              >
                <li
                  aria-hidden="true"
                  className={`sk-comet ${
                    ring.clockwise ? "sk-comet-fwd" : "sk-comet-bwd"
                  } list-none`}
                />
                <li aria-hidden="true" className="sk-head list-none" />

                {ring.nodes.map((node, ni) => {
                  const angle = ring.phase + (360 / ring.nodes.length) * ni;
                  const tint = ICON_PATHS[node.name]?.tint;
                  return (
                    <li
                      key={node.name}
                      className="sk-spoke pointer-events-none absolute inset-0"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      <div className="absolute left-1/2 top-0 w-max">
                        <div className="-translate-x-1/2 -translate-y-1/2">
                          {/* cancels the spoke angle, then the ring's spin */}
                          <div style={{ transform: `rotate(${-angle}deg)` }}>
                            <div
                              className={`sk-counter ${counterSpin}`}
                              style={
                                { "--sk-dur": `${ring.duration}s` } as CSSProperties
                              }
                            >
                              <motion.button
                                type="button"
                                variants={chipVariants}
                                className="sk-chip pointer-events-auto"
                                style={
                                  {
                                    "--sk-accent": ring.accent,
                                    "--sk-glow": ring.glow,
                                    ...(tint ? { "--sk-tint": tint } : {}),
                                  } as CSSProperties
                                }
                                aria-label={`${node.name} — ${node.role}`}
                              >
                                {ICON_PATHS[node.name] && (
                                  <span className="sk-ic-wrap" aria-hidden="true">
                                    <BrandIcon
                                      name={node.name}
                                      className="sk-ic"
                                    />
                                  </span>
                                )}
                                <span>{node.name}</span>
                                <span className="sk-tip">{node.role}</span>
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/** Ornamental rule that marks the break between the orbit and the strengths */
function OrbitDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduceMotion = useReducedMotion();

  const initial = reduceMotion ? false : "hidden";
  const state = reduceMotion || inView ? "show" : "hidden";

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className="mx-auto mb-10 flex w-full max-w-3xl items-center gap-3 md:mb-14 md:gap-4 lg:mb-16"
      initial={initial}
      animate={state}
    >
      <motion.span
        variants={ruleVariants}
        style={{ originX: 1 }}
        className="h-px flex-1 bg-gradient-to-r from-transparent via-[#720909] to-[#FF3B16]/80"
      />

      <motion.span
        variants={gemVariants}
        className="relative flex h-5 w-5 shrink-0 items-center justify-center"
      >
        <span className="absolute inset-0 rotate-45 border border-[#FF3B16]/70 bg-[#0D0D0D] shadow-[0_0_15px_rgba(255,59,22,0.38)]" />
        <span className="absolute inset-[5px] rotate-45 border border-[#E8E5E0]/20" />
        <span className="relative h-1.5 w-1.5 rotate-45 bg-[#FF3B16]" />
      </motion.span>

      <motion.span
        variants={ruleVariants}
        style={{ originX: 0 }}
        className="h-px flex-1 bg-gradient-to-l from-transparent via-[#720909] to-[#FF3B16]/80"
      />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#050505] py-20 sm:py-24 md:py-32"
    >
      {/* Crimson seam separating this section from the one above */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#720909] to-transparent"
      />

      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        {/* All screen sizes: "Technical Stack" title + orbit */}
        <SkillOrbit />

        {/* Break between the orbit and the strengths below */}
        <OrbitDivider />

        {/* Description + radar: stacked below lg (radar under the text),
            side by side from lg up */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <ScrollReveal direction="up" distance={80} duration={0.9}>
            {/* The heading lives above the orbit at every size, so only the
                text stays here. Phones: plain text. md and up: inside a card
                that matches the radar card. */}
            <div className="relative mx-auto w-full max-w-2xl text-center md:max-w-xl md:overflow-hidden md:rounded-lg md:border md:border-[#E8E5E0]/10 md:bg-[#0D0D0D] md:p-10 lg:mx-0 lg:max-w-none lg:text-left">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_50%_55%,rgba(213,34,15,0.10),transparent_62%)] md:block"
              />
              <p
                style={bodyFont}
                className="relative text-base leading-[1.9] tracking-[0.02em] text-[#9A9692] sm:text-lg"
              >
                The languages, libraries and tools I work with, from Python and
                machine learning to web development. Everything here is
                self-taught: I started with Python, and my focus today is
                machine learning and deep learning. The percentages show where
                I am right now, and they change as I keep learning.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={80} duration={0.9}>
            <div className="mx-auto w-full max-w-xl lg:max-w-none">
              <SkillRadar />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}