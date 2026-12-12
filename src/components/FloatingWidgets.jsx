"use client";

import { useState } from "react";
import JokeWidget from "@/components/JokeWidget";
import DogWidget from "@/components/DogWidget";

/** Coordinates left-docked fun widgets so their panels never overlap. */
export default function FloatingWidgets() {
  const [activeWidget, setActiveWidget] = useState(null);

  return (
    <>
      <JokeWidget
        open={activeWidget === "joke"}
        onOpenChange={(nextOpen) => setActiveWidget(nextOpen ? "joke" : null)}
      />
      <DogWidget
        open={activeWidget === "dog"}
        onOpenChange={(nextOpen) => setActiveWidget(nextOpen ? "dog" : null)}
      />
    </>
  );
}
