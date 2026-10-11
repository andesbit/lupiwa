"use client";

import { useState } from "react";

export default function TextoEditor({ inicial }: { inicial: string }) {
  const [texto, setTexto] = useState(inicial);
  const [estado, setEstado] = useState<"" | "guardando" | "guardado" | "error">("");

  async function guardar() {
    setEstado("guardando");
    try {
      const res = await fetch("/api/towa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a: texto }),
      });
      setEstado(res.ok ? "guardado" : "error");
    } catch {
      setEstado("error");
    }
  }

  return (
    <div className="space-y-3">
      <textarea
        value={texto}
        onChange={(e) => {
          setTexto(e.target.value);
          setEstado("");
        }}
        rows={8}
        className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white p-4 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={guardar}
          disabled={estado === "guardando"}
          className="text-sm font-medium bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 px-4 py-2 rounded-full transition-all disabled:opacity-50"
        >
          {estado === "guardando" ? "Guardando..." : "Guardar"}
        </button>
        {estado === "guardado" && <span className="text-sm text-green-600">Guardado ✓</span>}
        {estado === "error" && <span className="text-sm text-red-600">Error al guardar</span>}
      </div>
    </div>
  );
}
