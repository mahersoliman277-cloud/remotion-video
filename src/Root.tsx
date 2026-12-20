import React from "react";
import { Composition } from "remotion";
import { MyComponent, type Props } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition<Props>
        id="MyComp"
        component={MyComponent}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          title: "Remotion + Termux",
          subtitle: "نصوص متحركة عبر GitHub Actions",
          outro: "جاهز للمونتاج التالي",
        }}
      />
    </>
  );
};
