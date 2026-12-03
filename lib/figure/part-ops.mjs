/** Tag part ops that bubble onto a shared figure, and keep only the open part. */

export function solutionOpsForFigure(node, sourcePart) {
  const own = (node?.solveItSolution?.solutionOps || []).map((op) =>
    sourcePart ? { ...op, sourcePart } : op,
  );
  const nested = (node?.parts || []).flatMap((part) =>
    part.figure?.ops?.length ? [] : solutionOpsForFigure(part, part.id),
  );
  return [...own, ...nested];
}

export function solutionOpsForPart(ops, activePartId) {
  const untagged = [];
  const tagged = [];
  for (const op of ops || []) {
    const source = op && typeof op === "object" ? op.sourcePart : "";
    if (typeof source === "string" && source !== "") tagged.push(op);
    else untagged.push(op);
  }
  if (typeof activePartId === "string" && activePartId !== "") {
    return [...untagged, ...tagged.filter((op) => op.sourcePart === activePartId)];
  }
  const hasRoot = untagged.some((op) => op && typeof op === "object");
  if (hasRoot || tagged.length === 0) return untagged;
  const first = tagged[0].sourcePart;
  return tagged.filter((op) => op.sourcePart === first);
}
