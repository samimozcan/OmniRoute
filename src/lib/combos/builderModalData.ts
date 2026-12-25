/** Keep the required builder catalog independent from optional presentation data. */
export async function loadComboBuilderModalData(fetcher: typeof fetch = fetch) {
  async function read(path: string) {
    let response: Response;
    try {
      response = await fetcher(path);
    } catch {
      throw new Error(`${path}: network request failed`);
    }
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
    try {
      const data = await response.json();
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("Expected an object");
      }
      return data;
    } catch {
      throw new Error(`${path}: invalid JSON payload`);
    }
  }

  const paths = [
    "/api/models/alias",
    "/api/provider-nodes",
    "/api/pricing",
    "/api/combos/builder/options",
  ] as const;
  const [aliases, nodes, pricing, builder] = await Promise.allSettled(paths.map(read));
  if (builder.status === "rejected") throw builder.reason;
  const builderData = builder.value;
  if (!Array.isArray(builderData.providers) || !Array.isArray(builderData.comboRefs)) {
    throw new Error(`${paths[3]}: invalid catalog payload`);
  }
  const optional = [aliases, nodes, pricing];
  return {
    aliasesData: aliases.status === "fulfilled" ? aliases.value : {},
    nodesData: nodes.status === "fulfilled" ? nodes.value : {},
    pricingData: pricing.status === "fulfilled" ? pricing.value : {},
    builderData,
    optionalFailures: optional.flatMap((result, index) =>
      result.status === "rejected" ? [paths[index]] : []
    ),
  };
}
