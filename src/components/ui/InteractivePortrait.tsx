"use client";

import dynamic from "next/dynamic";

const GlobeBehindPortrait = dynamic(
  () =>
    import("@/components/scenes/GlobeBehindPortrait").then(
      (m) => m.GlobeBehindPortrait,
    ),
  { ssr: false },
);

const RobotHeroCenterpiece = dynamic(
  () =>
    import("@/components/scenes/RobotCompanion").then(
      (m) => m.RobotHeroCenterpiece,
    ),
  { ssr: false },
);

/**
 * Replaces the static hero portrait with the large rotating 3D AI Robot
 * floating dead-center inside the enlarged wireframe globe.
 */
export function InteractivePortrait() {
  return (
    <div className="relative flex w-full max-w-[360px] flex-col items-center justify-center sm:max-w-[460px] lg:max-w-[520px]">
      {/* Enlarged centered wireframe AI globe + geometric cage directly behind robot */}
      <GlobeBehindPortrait />

      {/* Frameless live 3D AI Robot rotating inside the globe */}
      <RobotHeroCenterpiece />
    </div>
  );
}
