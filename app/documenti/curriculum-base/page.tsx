"use client";

import { useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

type Education = {
  title: string;
  school: string;
  period: string;
};

export default function CurriculumBasePage() {
  const [fullName, setFullName] = useState("");
  const [headline, setHeadline] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [profile, setProfile] = useState("");
  const [skills, setSkills] = useState("");
  const [languages, setLanguages] = useState("");

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      role: "",
      company: "",
      period: "",
      description: "",
    },
  ]);

  const [education, setEducation] = useState<Education[]>([
    {
      title: "",
      school: "",
      period: "",
    },
  ]);

  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  function updateExperience(
    index: number,
    field: keyof Experience,
    value: string
  ) {
    setExperiences((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  }

  function updateEducation(
    index: number,
    field: keyof Education,
    value: string
  ) {
    setEducation((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  }

  function addExperience() {
    setExperiences((current) => [
      ...current,
      {
        role: "",
        company: "",
        period: "",
        description: "",
      },
    ]);
  }

  function addEducation() {
    setEducation((current) => [
      ...current,
      {
        title: "",
        school: "",
        period: "",
      },
    ]);
  }

  function removeExperience(index: number) {
    setExperiences((current) =>
      current.length === 1
        ? current
        : current.filter((_, itemIndex) => itemIndex !== index)
    );
  }

  function removeEducation(index: number) {
    setEducation((current) =>
      current.length === 1
        ? current
        : current.filter((_, itemIndex) => itemIndex !== index)
    );
  }

  function generateCv() {
    if (!fullName.trim()) {
      setError("Inserisci nome e cognome.");
      setGenerated(false);
      return;
    }

    if (!email.trim() && !phone.trim()) {
      setError("Inserisci almeno un contatto tra email e telefono.");
      setGenerated(false);
      return;
    }

    setError("");
    setGenerated(true);
  }

  function reset() {
    setFullName("");
    setHeadline("");
    setEmail("");
    setPhone("");
    setCity("");
    setProfile("");
    setSkills("");
    setLanguages("");
    setExperiences([
      {
        role: "",
        company: "",
        period: "",
        description: "",
      },
    ]);
    setEducation([
      {
        title: "",
        school: "",
        period: "",
      },
    ]);
    setGenerated(false);
    setError("");
  }

  function printCv() {
    window.print();
  }

  const filteredExperiences = experiences.filter(
    (item) =>
      item.role.trim() ||
      item.company.trim() ||
      item.period.trim() ||
      item.description.trim()
  );

  const filteredEducation = education.filter(
    (item) => item.title.trim() || item.school.trim() || item.period.trim()
  );

  const skillItems = skills
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const languageItems = languages
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <ToolTemplate
      category="Documenti"
      categoryHref="/documenti"
      icon="📋"
      title="Curriculum base"
      description="Organizza dati personali, profilo, esperienze, formazione, competenze e lingue in un CV semplice e stampabile."
      currentToolId="curriculum-base"
      badge="Documenti"
      secondaryBadge="Curriculum"
      faqItems={[
        {
          question: "Questo curriculum è Europass?",
          answer:
            "No. È un modello base e pulito pensato per creare rapidamente un CV leggibile.",
        },
        {
          question: "Posso aggiungere più esperienze?",
          answer:
            "Sì. Puoi aggiungere più esperienze lavorative e più percorsi di formazione.",
        },
        {
          question: "Posso stamparlo?",
          answer:
            "Sì. Dopo aver generato il curriculum puoi usare il pulsante di stampa.",
        },
      ]}
    >
      <Alert title="Curriculum semplice e modificabile" icon="ℹ️" variant="info">
        <p>
          Inserisci solo le informazioni che vuoi mostrare. Il risultato è una
          base ordinata che puoi rileggere e adattare prima di usarla.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati personali"
          description="Inserisci le informazioni principali del curriculum."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <TextInput
              label="Nome e cognome"
              value={fullName}
              onChange={setFullName}
              placeholder="Es. Mario Rossi"
            />

            <TextInput
              label="Titolo professionale"
              value={headline}
              onChange={setHeadline}
              placeholder="Es. Tecnico manutentore"
            />

            <TextInput
              label="Email"
              value={email}
              onChange={setEmail}
              placeholder="Es. mario@email.it"
            />

            <TextInput
              label="Telefono"
              value={phone}
              onChange={setPhone}
              placeholder="Es. 333 1234567"
            />

            <TextInput
              label="Città"
              value={city}
              onChange={setCity}
              placeholder="Es. Roma"
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Profilo"
              value={profile}
              onChange={setProfile}
              placeholder="Es. breve presentazione professionale, esperienza e obiettivi."
              rows={5}
            />
          </div>

          <section className="mt-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-950">
                  Esperienze lavorative
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Aggiungi solo le esperienze che vuoi mostrare.
                </p>
              </div>

              <button
                type="button"
                onClick={addExperience}
                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
              >
                + Aggiungi
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {experiences.map((item, index) => (
                <Card key={index} variant="soft">
                  <div className="flex items-center justify-between">
                    <p className="font-black text-slate-950">
                      Esperienza {index + 1}
                    </p>

                    {experiences.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeExperience(index)}
                        className="text-sm font-black text-red-600"
                      >
                        Rimuovi
                      </button>
                    )}
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <TextInput
                      label="Ruolo"
                      value={item.role}
                      onChange={(value) =>
                        updateExperience(index, "role", value)
                      }
                      placeholder="Es. Addetto manutenzione"
                    />

                    <TextInput
                      label="Azienda"
                      value={item.company}
                      onChange={(value) =>
                        updateExperience(index, "company", value)
                      }
                      placeholder="Es. Azienda S.p.A."
                    />

                    <TextInput
                      label="Periodo"
                      value={item.period}
                      onChange={(value) =>
                        updateExperience(index, "period", value)
                      }
                      placeholder="Es. 2023 - oggi"
                    />
                  </div>

                  <div className="mt-5">
                    <TextArea
                      label="Descrizione"
                      value={item.description}
                      onChange={(value) =>
                        updateExperience(index, "description", value)
                      }
                      placeholder="Es. principali attività, responsabilità e risultati."
                      rows={4}
                    />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-slate-950">
                  Formazione
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Inserisci diplomi, corsi o altri percorsi rilevanti.
                </p>
              </div>

              <button
                type="button"
                onClick={addEducation}
                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
              >
                + Aggiungi
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {education.map((item, index) => (
                <Card key={index} variant="soft">
                  <div className="flex items-center justify-between">
                    <p className="font-black text-slate-950">
                      Formazione {index + 1}
                    </p>

                    {education.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        className="text-sm font-black text-red-600"
                      >
                        Rimuovi
                      </button>
                    )}
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-3">
                    <TextInput
                      label="Titolo"
                      value={item.title}
                      onChange={(value) =>
                        updateEducation(index, "title", value)
                      }
                      placeholder="Es. Diploma"
                    />

                    <TextInput
                      label="Istituto"
                      value={item.school}
                      onChange={(value) =>
                        updateEducation(index, "school", value)
                      }
                      placeholder="Es. Istituto..."
                    />

                    <TextInput
                      label="Periodo"
                      value={item.period}
                      onChange={(value) =>
                        updateEducation(index, "period", value)
                      }
                      placeholder="Es. 2018 - 2023"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <TextArea
              label="Competenze"
              value={skills}
              onChange={setSkills}
              placeholder="Es. Excel, manutenzione, organizzazione, problem solving"
              rows={4}
            />

            <TextArea
              label="Lingue"
              value={languages}
              onChange={setLanguages}
              placeholder="Es. Italiano madrelingua, Inglese B2"
              rows={4}
            />
          </div>

          {error && (
            <div className="mt-7">
              <Alert
                title="Controlla i dati inseriti"
                icon="⚠️"
                variant="danger"
              >
                <p>{error}</p>
              </Alert>
            </div>
          )}

          <ToolActions
            onCalculate={generateCv}
            onReset={reset}
            calculateLabel="Genera curriculum"
          />
        </ToolFormCard>
      </div>

      {generated && (
        <section className="mt-8 print:mt-0">
          <Card className="print:border-0 print:shadow-none" variant="default">
            <div className="border-b border-slate-200 pb-8">
              <h1 className="text-4xl font-black text-slate-950">
                {fullName}
              </h1>

              {headline.trim() && (
                <p className="mt-2 text-xl font-bold text-blue-600">
                  {headline}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-slate-700">
                {email.trim() && <span>{email}</span>}
                {phone.trim() && <span>{phone}</span>}
                {city.trim() && <span>{city}</span>}
              </div>
            </div>

            {profile.trim() && (
              <CvSection title="Profilo">
                <p className="whitespace-pre-line leading-7 text-slate-800">
                  {profile}
                </p>
              </CvSection>
            )}

            {filteredExperiences.length > 0 && (
              <CvSection title="Esperienze lavorative">
                <div className="space-y-6">
                  {filteredExperiences.map((item, index) => (
                    <div key={index}>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="text-lg font-black text-slate-950">
                            {item.role || "Ruolo"}
                          </p>
                          {item.company && (
                            <p className="font-semibold text-slate-700">
                              {item.company}
                            </p>
                          )}
                        </div>

                        {item.period && (
                          <p className="text-sm font-bold text-slate-600">
                            {item.period}
                          </p>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-3 whitespace-pre-line leading-7 text-slate-800">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CvSection>
            )}

            {filteredEducation.length > 0 && (
              <CvSection title="Formazione">
                <div className="space-y-5">
                  {filteredEducation.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div>
                        <p className="font-black text-slate-950">
                          {item.title || "Titolo"}
                        </p>
                        {item.school && (
                          <p className="text-slate-700">{item.school}</p>
                        )}
                      </div>

                      {item.period && (
                        <p className="text-sm font-bold text-slate-600">
                          {item.period}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CvSection>
            )}

            {(skillItems.length > 0 || languageItems.length > 0) && (
              <div className="grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-2">
                {skillItems.length > 0 && (
                  <div>
                    <h2 className="text-xl font-black text-slate-950">
                      Competenze
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skillItems.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {languageItems.length > 0 && (
                  <div>
                    <h2 className="text-xl font-black text-slate-950">
                      Lingue
                    </h2>
                    <ul className="mt-4 space-y-2 text-slate-800">
                      {languageItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </Card>

          <button
            type="button"
            onClick={printCv}
            className="mt-6 w-full rounded-2xl bg-slate-950 px-6 py-4 text-base font-black text-white print:hidden sm:w-auto"
          >
            🖨️ Stampa curriculum
          </button>
        </section>
      )}
    </ToolTemplate>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  rows: number;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-slate-200 py-8">
      <h2 className="text-xl font-black text-slate-950">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}