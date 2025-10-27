import Tenants from "@/config/apps.json";

export function loadTenants() {
  return Tenants as Array<{ id: string; name: string }>;
}

export function validateTenantId(appId: string) {
  const tenants = loadTenants();
  return tenants.find((t) => t.id === appId) || null;
}
