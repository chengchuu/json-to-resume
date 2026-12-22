export function validRepository (repository) {
  return typeof repository === "string" && /^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository)
    && !repository.endsWith("/.") && !repository.endsWith("/..");
}

export function visibleContribution ({ enabled, type, number }) {
  return enabled !== false && (type === "pr" || type === "issue") && Number.isSafeInteger(number) && number > 0;
}
