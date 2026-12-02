import assert from "node:assert/strict";
import test from "node:test";
import {
  parseVaultDisburseInput, isTenantScope, type TenantScope, type VaultDisburseInput,
  type AuthContext,
} from "tilcai-core/api";

test("pinned Core exposes additive vault contracts and reads legacy credentials", () => {
  const scopes: TenantScope[] = ["vault:read", "vault:disburse", "payments"];
  assert.ok(scopes.every(isTenantScope));
  const legacy: AuthContext = { tenantId: "tenant_fixture_legacy", environment: "testnet",
    scopes: ["payments", "accounts:read", "accounts:write"], credential: null };
  assert.ok(legacy.scopes.every(isTenantScope));
  const input: VaultDisburseInput = parseVaultDisburseInput({
    schema: "tilcai-payments-v1", vaultId: "vault_consumer_fixture", network: "eip155:43114",
    assetId: "eip155:43114/erc20:0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E",
    to: "0x2222222222222222222222222222222222222222", amountAtomic: "9900000",
    externalRef: "consumer_fixture", idempotencyKey: "consumer_fixture",
  });
  assert.equal(input.amountAtomic, "9900000");
  assert.throws(() => parseVaultDisburseInput({ ...input, tenantId: "tenant_other" }));
});
