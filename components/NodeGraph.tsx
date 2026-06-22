"use client";

import { motion } from "motion/react";

type Node = { id: string; label: string; value: number; x: number; y: number };

const CENTER = { x: 200, y: 185 };

// Six nodes arranged around a central core. The numbers are decorative —
// repurpose them as scores, percentages, or remove them entirely.
const NODES: Node[] = [
  { id: "design", label: "Design", value: 94, x: 200, y: 50 },
  { id: "speed", label: "Speed", value: 88, x: 338, y: 120 },
  { id: "seo", label: "SEO", value: 91, x: 338, y: 250 },
  { id: "motion", label: "Motion", value: 86, x: 200, y: 320 },
  { id: "a11y", label: "Access", value: 79, x: 62, y: 250 },
  { id: "dx", label: "DX", value: 96, x: 62, y: 120 },
];

function valueColor(value: number) {
  if (value >= 90) return "#6c8cff";
  if (value >= 84) return "#b06cff";
  return "#2bd9c4";
}

/**
 * Animated node-and-edge graph used in the feature-spotlight section.
 * Edges draw + flow, nodes pulse, and values fade in when scrolled into view.
 * Purely decorative — relabel the nodes to fit your product.
 */
export function NodeGraph() {
  return (
    <svg
      viewBox="0 0 400 370"
      className="h-auto w-full max-w-[460px]"
      role="img"
      aria-label="Animated graph linking a central core to six surrounding capability nodes."
    >
      {/* Edges */}
      {NODES.map((n, i) => (
        <motion.line
          key={`edge-${n.id}`}
          x1={CENTER.x}
          y1={CENTER.y}
          x2={n.x}
          y2={n.y}
          stroke={valueColor(n.value)}
          strokeWidth={1.2}
          strokeDasharray="4 6"
          strokeOpacity={0.5}
          style={{ animation: "edge-flow 1.4s linear infinite" }}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
        />
      ))}

      {/* Outer nodes */}
      {NODES.map((n, i) => (
        <motion.g
          key={`node-${n.id}`}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200, damping: 16 }}
        >
          <circle
            cx={n.x}
            cy={n.y}
            r={20}
            fill={valueColor(n.value)}
            fillOpacity={0.14}
            stroke={valueColor(n.value)}
            strokeWidth={1.4}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: `node-pulse ${3 + i * 0.3}s ease-in-out infinite`,
            }}
          />
          <text
            x={n.x}
            y={n.y + 1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={700}
            fill="#f3f5fb"
          >
            {n.value}
          </text>
          <text
            x={n.x}
            y={n.y + 33}
            textAnchor="middle"
            fontSize={9}
            fill="#9aa3bd"
            style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            {n.label}
          </text>
        </motion.g>
      ))}

      {/* Central core */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 180, damping: 14 }}
      >
        <circle cx={CENTER.x} cy={CENTER.y} r={34} fill="#0f1124" stroke="#b06cff" strokeWidth={1.6} />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={34}
          fill="none"
          stroke="#6c8cff"
          strokeWidth={1.6}
          strokeOpacity={0.5}
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: "node-pulse 2.6s ease-in-out infinite",
          }}
        />
        <text
          x={CENTER.x}
          y={CENTER.y - 3}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill="#f3f5fb"
        >
          CORE
        </text>
        <text x={CENTER.x} y={CENTER.y + 12} textAnchor="middle" fontSize={9} fill="#9aa3bd">
          all in one
        </text>
      </motion.g>
    </svg>
  );
}
