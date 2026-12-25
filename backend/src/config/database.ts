import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "../entity/contract.js";
import contractJson from "../entity/contract.json" with { type: "json" };
import { env } from "./env.js";

export const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: env.databaseUrl,
});
