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
  return (ops || []).filter((op) => {
    if (!op || typeof op !== "object") return true;
    const source = op.sourcePart;
    if (typeof source !== "string" || source === "") return true;
    return source === activePartId;
  });
}
