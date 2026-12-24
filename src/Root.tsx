import React from "react";
import { Composition } from "remotion";
import { MyComponent, type Props } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition<Props>
        id="MyComp"
        component={MyComponent}
        durationInFrames={3600}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          brandTitle: "قصة جوجل — إيقاع ورسوم",
        }}
      />
    </>
  );
};
