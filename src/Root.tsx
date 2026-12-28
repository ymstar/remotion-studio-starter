import React from "react";
import { Composition, Folder } from "remotion";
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
    </Folder>
  );
};
