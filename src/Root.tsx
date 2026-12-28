import React from "react";
import { Composition, Folder } from "remotion";
import "./fonts";
import { FontShowcase } from "./compositions/FontShowcase";
import { HelloStudio } from "./compositions/HelloStudio";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Starter">
      <Composition
        id="HelloStudio16x9"
        component={HelloStudio}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FontShowcase16x9"
        component={FontShowcase}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </Folder>
  );
};
