/**
 * The resume rail's geometry for a given size: job nodes, milestone branches,
 * lane segments, year ticks, and conversions between dates and rail positions.
 */

import {
  ENTRIES_CHRONOLOGICAL,
  FORK_YEAR,
  MERGE_YEAR,
  MILESTONE_GROUPS,
  PRIMARY_TRACK,
  TIMELINE_END,
  TIMELINE_START,
  entryEnd,
  yearToFraction,
} from "@/lib/resume";
import { buildRailPaths, mergeCurve, trackX } from "./scrollRail";

/** Lays out the rail for a rail element of this size. */
export function buildRailGeometry(width: number, height: number) {
  const padTop = 34;
  const padBottom = 34;
  const usable = Math.max(1, height - padTop - padBottom);

  /* Drawn to scale, so vertical distance is elapsed time and the rail
     doubles as a date axis the marker's position can be read against. */
  const nodes = ENTRIES_CHRONOLOGICAL.map((entry) => ({
    entry,
    x: trackX(width, entry.track),
    y: padTop + yearToFraction(entry.start) * usable,
  }));

  const yearToY = (y: number) => padTop + yearToFraction(y) * usable;

  /*
   * Awards, degrees, training and certs are short branches off the lane of
   * the job they happened during: out, a node, and back in, like a feature
   * branch. They branch to the *outside* of the lane, away from the other
   * one, so nothing crowds the gap between the two careers. Milestones close
   * together are one group, drawn as one node with a count; its card lists
   * them as tabs.
   */
  const laneGap = Math.abs(trackX(width, 2) - trackX(width, 1));
  const BEND = 8;
  const groupNodes = MILESTONE_GROUPS.map((group) => {
    const laneX = trackX(width, group.track);
    const outward = group.track === PRIMARY_TRACK ? -1 : 1;
    /* As far out as the space beside the lane allows, without reaching the
       rail's edge. */
    const room = outward < 0 ? laneX - 7 : width - laneX - 7;
    const x = laneX + outward * Math.max(4, Math.min(laneGap * 0.45, room));
    const yNew = yearToY(group.end);
    const yOld = yearToY(group.start);
    return {
      group,
      laneX,
      x,
      y: (yNew + yOld) / 2,
      d:
        `M ${laneX} ${yOld + BEND} ` +
        `C ${laneX} ${yOld + BEND * 0.4}, ${x} ${yOld + BEND * 0.6}, ${x} ${yOld} ` +
        `L ${x} ${yNew} ` +
        `C ${x} ${yNew - BEND * 0.6}, ${laneX} ${yNew - BEND * 0.4}, ${laneX} ${yNew - BEND}`,
    };
  });

  /** Read a rail position back as a date. Newest is at the top. */
  const yearAtY = (y: number) =>
    TIMELINE_END - ((y - padTop) / usable) * (TIMELINE_END - TIMELINE_START);

  const primaryNodes = nodes.filter((n) => n.entry.track === PRIMARY_TRACK);
  const branchNodes = nodes.filter((n) => n.entry.track !== PRIMARY_TRACK);

  /* Where the career splits in two: the first civilian job that starts at or
     after the fork. Everything civilian before that belongs to an earlier
     chapter, not to the branch. */
  const forkNode = branchNodes.find((n) => n.entry.start >= FORK_YEAR - 0.01);
  /* Where an earlier civilian chapter runs into service: a civilian job that
     ends exactly as the first service entry begins. */
  const serviceStart = primaryNodes.length ? primaryNodes[0].entry.start : null;
  const mergeNode =
    serviceStart === null
      ? undefined
      : branchNodes.find((n) => Math.abs(entryEnd(n.entry) - serviceStart) < 0.02);

  const paths = buildRailPaths({
    railWidth: width,
    serviceStartY: primaryNodes.length ? primaryNodes[0].y : yearToY(TIMELINE_START),
    branchToY: forkNode ? forkNode.y : yearToY(FORK_YEAR),
    serviceEndY: yearToY(MERGE_YEAR),
  });

  const ticks: number[] = [];
  for (let y = 2010; y <= Math.floor(TIMELINE_END); y += 2) ticks.push(y);

  /*
   * Both lanes are drawn one segment per job, spanning that job's own start
   * and end rather than running to the next node. That matters because the
   * career is not continuous on either lane: there are years of service with
   * no civilian job and a short gap between leaving active duty and joining
   * the Reserve, and a segment that ran node-to-node would silently paper
   * over both. Per-job segments also let each civilian job carry its own
   * color — same hue as the one beside it means a promotion at the same
   * employer, a new hue means a new company.
   */
  const segmentFor = (node: (typeof nodes)[number]) => {
    const endY = yearToY(entryEnd(node.entry));
    if (node.entry.id === forkNode?.entry.id) {
      /* Carries the fork curve in with it, so the branch is already the color
         of the job it leads to. The curve lands on this node, so the run of
         the job continues straight up from there. */
      return `${paths.branchCurve} L ${paths.civilianX} ${endY}`;
    }
    if (node.entry.id === mergeNode?.entry.id) {
      /* Rises into the service lane, so leaving this job to enlist reads as
         one line becoming the other. */
      const bend = Math.min(30, Math.max(12, node.y - endY));
      return (
        `M ${paths.civilianX} ${node.y} L ${paths.civilianX} ${endY + bend} ` +
        mergeCurve({ railWidth: width, fromY: endY + bend, toY: endY })
      );
    }
    return `M ${node.x} ${node.y} L ${node.x} ${endY}`;
  };

  const branchSegments = branchNodes.map((node) => ({
    id: node.entry.id,
    entry: node.entry,
    d: segmentFor(node),
  }));

  const primarySegments = primaryNodes.map((node) => ({
    id: node.entry.id,
    entry: node.entry,
    d: segmentFor(node),
  }));

  return {
    nodes,
    groupNodes,
    paths,
    branchSegments,
    primarySegments,
    yearToY,
    yearAtY,
    ticks,
    bottomY: height - padBottom,
  };
}

export type RailGeometry = ReturnType<typeof buildRailGeometry>;
