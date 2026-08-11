import Checkbox from "../../../components/Checkbox";
import InputNumber from "../../../components/InputNumber";
import type { PreventivoAssicurazione } from "../../../types/insurance";

type PreventivoCardProps = {
  preventivo: PreventivoAssicurazione;
  onChange: (preventivo: PreventivoAssicurazione) => void;
};

export default function PreventivoCard({
  preventivo,
  onChange,
}: PreventivoCardProps) {
  function aggiornaCampo(
    campo: "nome" | "compagnia" | "premioAnnuale",
    valore: string
  ) {
    onChange({
      ...preventivo,
      [campo]:
        campo === "premioAnnuale"
          ? Number(valore.replace(/\./g, "").replace(",", ".")) || 0
          : valore,
    });
  }

  function aggiornaCopertura(
    campo: keyof PreventivoAssicurazione["coperture"],
    valore: boolean
  ) {
    onChange({
      ...preventivo,
      coperture: {
        ...preventivo.coperture,
        [campo]: valore,
      },
    });
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-black text-slate-950">
            Nome del preventivo
          </label>

          <input
            type="text"
            value={preventivo.nome}
            onChange={(event) =>
              aggiornaCampo("nome", event.target.value)
            }
            placeholder="Es. Preventivo A"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-black text-slate-950">
            Compagnia
          </label>

          <input
            type="text"
            value={preventivo.compagnia}
            onChange={(event) =>
              aggiornaCampo("compagnia", event.target.value)
            }
            placeholder="Es. Compagnia assicurativa"
            className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="mt-6">
        <InputNumber
          label="Premio annuale"
          value={
            preventivo.premioAnnuale > 0
              ? String(preventivo.premioAnnuale)
              : ""
          }
          onChange={(valore) =>
            aggiornaCampo("premioAnnuale", valore)
          }
          placeholder="Es. 620"
          suffix="€"
        />
      </div>

      <div className="mt-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
          Coperture incluse
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Checkbox
            label="RC Auto"
            description="Copertura obbligatoria."
            checked={preventivo.coperture.rcAuto}
            onChange={(valore) =>
              aggiornaCopertura("rcAuto", valore)
            }
          />

          <Checkbox
            label="Furto e incendio"
            checked={preventivo.coperture.furtoIncendio}
            onChange={(valore) =>
              aggiornaCopertura("furtoIncendio", valore)
            }
          />

          <Checkbox
            label="Cristalli"
            checked={preventivo.coperture.cristalli}
            onChange={(valore) =>
              aggiornaCopertura("cristalli", valore)
            }
          />

          <Checkbox
            label="Eventi naturali"
            checked={preventivo.coperture.eventiNaturali}
            onChange={(valore) =>
              aggiornaCopertura("eventiNaturali", valore)
            }
          />

          <Checkbox
            label="Assistenza stradale"
            checked={preventivo.coperture.assistenzaStradale}
            onChange={(valore) =>
              aggiornaCopertura("assistenzaStradale", valore)
            }
          />

          <Checkbox
            label="Tutela legale"
            checked={preventivo.coperture.tutelaLegale}
            onChange={(valore) =>
              aggiornaCopertura("tutelaLegale", valore)
            }
          />

          <Checkbox
            label="Kasko"
            checked={preventivo.coperture.kasko}
            onChange={(valore) =>
              aggiornaCopertura("kasko", valore)
            }
          />
        </div>
      </div>
    </section>
  );
}