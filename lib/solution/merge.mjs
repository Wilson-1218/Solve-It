function hasSolution(solution) {
  return Boolean(solution && (solution.steps?.length || solution.solutionOps?.length || solution.locate?.length));
}

export function treeHasSolution(parts) {
  return (parts || []).some((part) => hasSolution(part.solveItSolution) || treeHasSolution(part.parts));
}

export function mergeParts(base, incoming) {
  if (!base?.length) return Array.isArray(incoming) ? incoming : [];
  if (!incoming?.length) return base;
  return base.map((part) => {
    const match = incoming.find((item) => item && (item.id === part.id || item.label === part.label));
    return {
      ...part,
      solveItSolution: match && "solveItSolution" in match ? match.solveItSolution : part.solveItSolution ?? null,
      parts: mergeParts(part.parts || [], match?.parts || []),
    };
  });
}

/** Keep the official stem, figure, and marking. Copy Schema v2 onto the question and its parts. */
export function applySolution(base, overlay) {
  const parts = mergeParts(base?.parts || [], overlay?.parts || []);
  const solveItSolution = overlay && "solveItSolution" in overlay ? overlay.solveItSolution : base?.solveItSolution ?? null;
  const refined = Boolean(hasSolution(solveItSolution) || treeHasSolution(parts) || overlay?.isRefined);
  return {
    ...base,
    isRefined: refined,
    solveItSolution: solveItSolution || null,
    parts,
  };
}

export function mergeApproved(questions, approved) {
  const map = new Map((approved || []).filter((item) => item?.id).map((item) => [item.id, item]));
  const merged = (questions || []).map((question) => {
    const extra = map.get(question.id);
    return extra ? applySolution(question, extra) : question;
  });
  const ids = new Set((questions || []).map((question) => question.id));
  const first = questions?.[0];
  const uniform = Boolean(first) && questions.every((question) => question.year === first.year && question.paper === first.paper);
  if (!uniform) return merged;
  for (const extra of map.values()) {
    if (ids.has(extra.id)) continue;
    if (extra.year === first.year && extra.paper === first.paper) merged.push(applySolution(extra, extra));
  }
  return merged;
}
