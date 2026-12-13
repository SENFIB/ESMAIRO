"use client";

import Link from "next/link";
import { useApp } from "@/components/app-provider";

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="glass-strong mx-auto mt-10 max-w-xl p-10 text-center">
      <p className="text-6xl font-black accent-text">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">{t("notFound")}</h1>
      <Link href="/" className="btn btn-primary mt-6">{t("goHome")}</Link>
    </div>
  );
}
