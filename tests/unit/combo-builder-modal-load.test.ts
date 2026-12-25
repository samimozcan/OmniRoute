import assert from "node:assert/strict";
import { test } from "node:test";
import { loadComboBuilderModalData } from "../../src/lib/combos/builderModalData.ts";

const catalog = {
  providers: [{ providerId: "openai", models: [{ id: "gpt-6.1-terra" }] }],
  comboRefs: [],
};
const builderPath = "/api/combos/builder/options";

test("a failed alias endpoint does not discard a successful model catalog", async () => {
  const fetcher: typeof fetch = async (input) => {
    if (input === "/api/models/alias") return new Response(null, { status: 500 });
    return Response.json(input === builderPath ? catalog : {});
  };
  const data = await loadComboBuilderModalData(fetcher);
  assert.deepEqual(data.builderData, catalog);
  assert.deepEqual(data.aliasesData, {});
  assert.deepEqual(data.optionalFailures, ["/api/models/alias"]);
});

test("network and JSON errors in optional endpoints do not hide the catalog", async () => {
  const fetcher: typeof fetch = async (input) => {
    if (input === "/api/provider-nodes") throw new Error("network failure");
    if (input === "/api/pricing") return new Response("invalid");
    return Response.json(input === builderPath ? catalog : { aliases: {} });
  };
  const data = await loadComboBuilderModalData(fetcher);
  assert.deepEqual(data.builderData, catalog);
  assert.deepEqual(data.optionalFailures, ["/api/provider-nodes", "/api/pricing"]);
});

test("catalog authentication failures are not treated as an empty catalog", async () => {
  const fetcher: typeof fetch = async (input) =>
    input === builderPath ? new Response(null, { status: 401 }) : Response.json({});
  await assert.rejects(loadComboBuilderModalData(fetcher), /HTTP 401/);
});

test("malformed catalog is rejected, but a genuine empty catalog is valid", async () => {
  const bad: typeof fetch = async () => Response.json({});
  await assert.rejects(loadComboBuilderModalData(bad), /invalid catalog payload/);
  const empty: typeof fetch = async (input) =>
    Response.json(input === builderPath ? { providers: [], comboRefs: [] } : {});
  assert.deepEqual((await loadComboBuilderModalData(empty)).builderData.providers, []);
});
