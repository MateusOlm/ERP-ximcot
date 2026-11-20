import { Branch } from "@/domain/entities/company-module/branch/branch";
import { InMemoryBranchDb } from "../branch/in-memory-branch-db";

export const branch = Branch.create(
  "branch-1",
  "Matriz",
  "1",
  "company-1",
);

export const createBranchDatabase = () => InMemoryBranchDb.create([branch]);
