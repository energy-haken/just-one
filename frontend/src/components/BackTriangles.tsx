import RedTriangle from '../assets/triangles/red_triangle.svg'
import BlueTriangle from '../assets/triangles/blue_triangle.svg'
import YellowTriangle from '../assets/triangles/yellow_triangle.svg'
import GreenTriangle from '../assets/triangles/green_triangle.svg'
import PinkTriangle from '../assets/triangles/pink_triangle.svg'
import OrangeTriangle from '../assets/triangles/orange_triangle.svg'

import { useMemo } from "react";

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function shuffle<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

type Positioning = "random" | "aligned";

export default function BackgroundTriangles({
                                              count = 20,
                                              positioning = "random",
                                            }: {
  count?: number;
  positioning?: Positioning;
}) {
  const TRIANGLES = [
    RedTriangle,
    BlueTriangle,
    YellowTriangle,
    GreenTriangle,
    PinkTriangle,
    OrangeTriangle,
  ];

  const triangles = useMemo(() => {
    // positions verticales réparties + mélangées (pour aligned)
    const verticalPositions = shuffle(
        Array.from({ length: count }, (_, i) => (i + 1) * (100 / (count + 1)))
    );

    return Array.from({ length: count }).map((_, i) => {
      const Triangle = TRIANGLES[Math.floor(Math.random() * TRIANGLES.length)];
      const isLeft = Math.random() < 0.5;

      const alignedPosition =
          positioning === "aligned"
              ? {
                top: verticalPositions[i],
                left: isLeft ? 2 : 90,
              }
              : {
                top: random(0, 100),
                left: random(0, 100),
              };

      return {
        id: i,
        Triangle,
        size: random(40, 150),
        rotation: random(0, 360),
        opacity: random(0.2, 0.6),
        ...alignedPosition,
      };
    });
  }, [count, positioning]);

  return (
      <div style={{ position: "fixed", inset: 0, zIndex: -10, pointerEvents: "none" }}>
        {triangles.map(({ id, Triangle, size, top, left, rotation, opacity }) => (
            <img
                key={id}
                src={Triangle}
                alt=""
                style={{
                  position: "absolute",
                  width: size,
                  height: size,
                  top: `${top}%`,
                  left: `${left}%`,
                  transform: `rotate(${rotation}deg)`,
                  opacity,
                }}
            />
        ))}
      </div>
  );
}
