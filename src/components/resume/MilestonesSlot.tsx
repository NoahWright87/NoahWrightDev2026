import * as React from "react";
import { MilestoneCard } from "./MilestoneCard";
import { TabbedSlot } from "./TabbedSlot";
import { milestoneColor, milestoneTabs } from "./timeline";
import type { ResumeMarker } from "@/lib/resume";

/**
 * A milestone slot that keeps its own tab selection. The plain fallback list
 * uses it under each job; the pinned view drives its slot from scroll instead.
 */
export function MilestonesSlot({ markers }: { markers: ResumeMarker[] }) {
  const [pick, setPick] = React.useState<string | null>(null);
  const tabs = milestoneTabs(markers);
  const shown = markers.find((m) => m.id === pick) ?? markers.find((m) => m.id === tabs[0].id)!;
  return (
    <TabbedSlot
      tabs={tabs}
      selectedId={shown.id}
      onPick={setPick}
      label="Awards, education and training"
    >
      <MilestoneCard marker={shown} color={milestoneColor(shown)} />
    </TabbedSlot>
  );
}
