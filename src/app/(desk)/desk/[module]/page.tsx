"use client";

import { ModulePage } from "@/components/desk/ModulePage";
import { moduleConfigs, type ModuleKey } from "@/lib/modules";
import { notFound } from "next/navigation";
import { use } from "react";

const special = new Set(["tracking", "settings", "bilty", "letterhead"]);

export default function DeskModuleRoute({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = use(params);
  if (special.has(module) || !moduleConfigs[module]) notFound();
  return <ModulePage moduleKey={module as ModuleKey} />;
}
