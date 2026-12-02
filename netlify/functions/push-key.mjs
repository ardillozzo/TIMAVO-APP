import { vapid } from "../lib/push.mjs";
export default async () => {
  const k = await vapid();
  return new Response(JSON.stringify({ key: k.publicKey }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
export const config = { path: "/push/key" };
