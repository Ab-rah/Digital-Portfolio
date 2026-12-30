"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type {
  Project,
  ProjectImage,
  MetaItem,
  DetailItem,
  OutcomeItem,
  StackGroup,
  Pipeline,
} from "@/lib/project-types";
import { emptyProject, slugify } from "@/lib/project-types";

/* ---------- small shared bits ---------- */

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-gray-500">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-[15px] text-black outline-none transition-colors focus:border-black";
const textareaClass = `${inputClass} resize-y`;

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8 rounded-lg border border-gray-200 p-6">
      <h2 className="font-serif text-xl text-black">{title}</h2>
      {description && <p className="mb-5 mt-1 text-sm text-gray-500">{description}</p>}
      {!description && <div className="mb-5" />}
      {children}
    </section>
  );
}

function RowActions({ onRemove }: { onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="ml-3 shrink-0 self-start text-xs font-medium uppercase tracking-widest text-gray-400 hover:text-red-600"
    >
      Remove
    </button>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-1 text-xs font-semibold uppercase tracking-widest text-black hover:text-gray-500"
    >
      + {label}
    </button>
  );
}

/* ---------- the form ---------- */

export default function ProjectForm({
  mode,
  initialProject,
}: {
  mode: "create" | "edit";
  initialProject?: Project;
}) {
  const router = useRouter();
  const originalSlug = initialProject?.slug;
  const [project, setProject] = useState<Project>(initialProject ?? emptyProject());
  const [tagsText, setTagsText] = useState(project.tags.join(", "));
  const [pipelinesText, setPipelinesText] = useState(
    JSON.stringify(project.pipelines, null, 2),
  );
  const [pipelinesError, setPipelinesError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof Project>(key: K, value: Project[K]) =>
    setProject((p) => ({ ...p, [key]: value }));

  /* ---- images ---- */
  const updateImage = (i: number, field: keyof ProjectImage, value: string) => {
    const next = [...project.images];
    next[i] = { ...next[i], [field]: value };
    set("images", next);
  };
  const addImage = () => set("images", [...project.images, { src: "", alt: "" }]);
  const removeImage = (i: number) => set("images", project.images.filter((_, idx) => idx !== i));

  /* ---- meta ---- */
  const updateMeta = (i: number, field: keyof MetaItem, value: string) => {
    const next = [...project.meta];
    next[i] = { ...next[i], [field]: value };
    set("meta", next);
  };
  const addMeta = () => set("meta", [...project.meta, { key: "", value: "" }]);
  const removeMeta = (i: number) => set("meta", project.meta.filter((_, idx) => idx !== i));

  /* ---- architecture / challenges (both are DetailItem[]) ---- */
  const makeDetailListHandlers = (key: "architecture" | "challenges") => ({
    update: (i: number, field: keyof DetailItem, value: string) => {
      const next = [...project[key]];
      next[i] = { ...next[i], [field]: value };
      set(key, next);
    },
    add: () => set(key, [...project[key], { term: "", body: "" }]),
    remove: (i: number) => set(key, project[key].filter((_, idx) => idx !== i)),
  });
  const architectureH = makeDetailListHandlers("architecture");
  const challengesH = makeDetailListHandlers("challenges");

  /* ---- outcomes ---- */
  const updateOutcome = (i: number, field: keyof OutcomeItem, value: string) => {
    const next = [...project.outcomes];
    next[i] = { ...next[i], [field]: value };
    set("outcomes", next);
  };
  const addOutcome = () =>
    set("outcomes", [...project.outcomes, { value: "", label: "", proof: "" }]);
  const removeOutcome = (i: number) =>
    set("outcomes", project.outcomes.filter((_, idx) => idx !== i));

  /* ---- stack groups ---- */
  const updateStackTitle = (i: number, value: string) => {
    const next = [...project.stack];
    next[i] = { ...next[i], title: value };
    set("stack", next);
  };
  const updateStackItems = (i: number, value: string) => {
    const next = [...project.stack];
    next[i] = {
      ...next[i],
      items: value.split(",").map((s) => s.trim()).filter(Boolean),
    };
    set("stack", next);
  };
  const addStackGroup = () =>
    set("stack", [...project.stack, { title: "", items: [] } as StackGroup]);
  const removeStackGroup = (i: number) =>
    set("stack", project.stack.filter((_, idx) => idx !== i));

  const generateSlug = () => set("slug", slugify(project.title));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    let pipelines: Pipeline[] = [];
    try {
      pipelines = pipelinesText.trim() ? JSON.parse(pipelinesText) : [];
      setPipelinesError("");
    } catch {
      setPipelinesError("This isn't valid JSON — fix it before saving, or clear the field.");
      return;
    }

    if (!project.slug || !project.title) {
      setError("Slug and title are required.");
      return;
    }

    const payload: Project = {
      ...project,
      pipelines,
      tags: tagsText.split(",").map((s) => s.trim()).filter(Boolean),
    };

    setSaving(true);
    try {
      const url = mode === "create" ? "/api/projects" : `/api/projects/${originalSlug}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSaving(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server.");
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!originalSlug) return;
    if (!confirm(`Delete "${project.title}"? This can't be undone.`)) return;
    setSaving(true);
    const res = await fetch(`/api/projects/${originalSlug}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Could not delete this project.");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl px-6 py-12 md:px-12">
      <h1 className="mb-8 font-serif text-3xl text-black">
        {mode === "create" ? "New project" : `Edit — ${initialProject?.title}`}
      </h1>

      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <SectionCard title="Basics">
        <Field label="Title">
          <input
            className={inputClass}
            value={project.title}
            onChange={(e) => set("title", e.target.value)}
            required
          />
        </Field>

        <Field label="Slug" hint="Used in the URL: /projects/<slug>. Letters, numbers, hyphens only.">
          <div className="flex gap-2">
            <input
              className={inputClass}
              value={project.slug}
              onChange={(e) => set("slug", slugify(e.target.value))}
              required
            />
            <button
              type="button"
              onClick={generateSlug}
              className="shrink-0 rounded-md border border-gray-300 px-3 text-xs font-medium uppercase tracking-widest text-gray-600 hover:border-black hover:text-black"
            >
              From title
            </button>
          </div>
        </Field>

        <Field label="Category label" hint='Shown above the title — e.g. "System 01" or "Earlier project".'>
          <input
            className={inputClass}
            value={project.kicker}
            onChange={(e) => set("kicker", e.target.value)}
          />
        </Field>

        <Field label="Short description" hint="One or two sentences. Shown on the homepage tile and as the page subtitle.">
          <textarea
            className={textareaClass}
            rows={2}
            value={project.oneLine}
            onChange={(e) => set("oneLine", e.target.value)}
          />
        </Field>

        <Field label="Content / problem statement" hint="The longer write-up — what it does, the problem it solves.">
          <textarea
            className={textareaClass}
            rows={5}
            value={project.content}
            onChange={(e) => set("content", e.target.value)}
          />
        </Field>

        <Field label="Tags" hint="Comma-separated. Shown as chips on the tile and detail page.">
          <input
            className={inputClass}
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
          />
        </Field>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={project.featured}
            onChange={(e) => set("featured", e.target.checked)}
            className="h-4 w-4"
          />
          Full case study (workflow diagram, architecture, outcomes) — leave unchecked for a shorter write-up
        </label>
      </SectionCard>

      <SectionCard title="Links">
        <Field label="Project category">
          <input className={inputClass} value={project.category ?? ""}
            onChange={(e) => set("category", e.target.value)} />
        </Field>
        <Field label="Case study link">
          <input
            type="url"
            className={inputClass}
            value={project.studyLink ?? ""}
            onChange={(e) => set("studyLink", e.target.value)}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="GitHub link">
          <input
            className={inputClass}
            value={project.githubLink}
            onChange={(e) => set("githubLink", e.target.value)}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="Live link" hint="Optional — a deployed demo or product URL.">
          <input
            className={inputClass}
            value={project.liveLink}
            onChange={(e) => set("liveLink", e.target.value)}
            placeholder="https://…"
          />
        </Field>
      </SectionCard>

      <SectionCard
        title="Images"
        description="Reference a path already in /public (e.g. /projects/nl2sql/dashboard.png) or a full URL. This admin panel doesn't upload files — add the image to your project first, then reference it here."
      >
        {project.images.map((img, i) => (
          <div key={i} className="mb-3 flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                className={inputClass}
                placeholder="/projects/example/screenshot.png"
                value={img.src}
                onChange={(e) => updateImage(i, "src", e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Alt text"
                value={img.alt}
                onChange={(e) => updateImage(i, "alt", e.target.value)}
              />
            </div>
            <RowActions onRemove={() => removeImage(i)} />
          </div>
        ))}
        <AddButton label="Add image" onClick={addImage} />
      </SectionCard>

      <SectionCard title="Meta" description='Small facts shown near the title — e.g. Role, Ownership, Artefact.'>
        {project.meta.map((m, i) => (
          <div key={i} className="mb-3 flex items-start gap-2">
            <input
              className={inputClass}
              placeholder="Key (e.g. Role)"
              value={m.key}
              onChange={(e) => updateMeta(i, "key", e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="Value (e.g. Architect & lead developer)"
              value={m.value}
              onChange={(e) => updateMeta(i, "value", e.target.value)}
            />
            <RowActions onRemove={() => removeMeta(i)} />
          </div>
        ))}
        <AddButton label="Add meta row" onClick={addMeta} />
      </SectionCard>

      <SectionCard title="Architecture" description="Term + explanation pairs. Only shown for full case studies.">
        {project.architecture.map((d, i) => (
          <div key={i} className="mb-4 flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                className={inputClass}
                placeholder="Term"
                value={d.term}
                onChange={(e) => architectureH.update(i, "term", e.target.value)}
              />
              <textarea
                className={textareaClass}
                rows={2}
                placeholder="Explanation"
                value={d.body}
                onChange={(e) => architectureH.update(i, "body", e.target.value)}
              />
            </div>
            <RowActions onRemove={() => architectureH.remove(i)} />
          </div>
        ))}
        <AddButton label="Add architecture point" onClick={architectureH.add} />
      </SectionCard>

      <SectionCard title="Hard problems solved" description="Same shape as Architecture — term + explanation.">
        {project.challenges.map((d, i) => (
          <div key={i} className="mb-4 flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                className={inputClass}
                placeholder="Term"
                value={d.term}
                onChange={(e) => challengesH.update(i, "term", e.target.value)}
              />
              <textarea
                className={textareaClass}
                rows={2}
                placeholder="Explanation"
                value={d.body}
                onChange={(e) => challengesH.update(i, "body", e.target.value)}
              />
            </div>
            <RowActions onRemove={() => challengesH.remove(i)} />
          </div>
        ))}
        <AddButton label="Add hard problem" onClick={challengesH.add} />
      </SectionCard>

      <SectionCard title="Outcomes" description="A number, what it means, and where it came from (measured / simulated / projected).">
        {project.outcomes.map((o, i) => (
          <div key={i} className="mb-4 flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                className={inputClass}
                placeholder="Value (e.g. ~1 → 100+)"
                value={o.value}
                onChange={(e) => updateOutcome(i, "value", e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Label — what this number means"
                value={o.label}
                onChange={(e) => updateOutcome(i, "label", e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Provenance (e.g. measured · load testing)"
                value={o.proof}
                onChange={(e) => updateOutcome(i, "proof", e.target.value)}
              />
            </div>
            <RowActions onRemove={() => removeOutcome(i)} />
          </div>
        ))}
        <AddButton label="Add outcome" onClick={addOutcome} />

        <div className="mt-6 border-t border-gray-100 pt-5">
          <Field label="Outcomes note title" hint='Optional caption below the outcomes grid, e.g. "Service objectives defined for the target state".'>
            <input
              className={inputClass}
              value={project.outcomeNote.title}
              onChange={(e) => set("outcomeNote", { ...project.outcomeNote, title: e.target.value })}
            />
          </Field>
          <Field label="Outcomes note body">
            <textarea
              className={textareaClass}
              rows={3}
              value={project.outcomeNote.body}
              onChange={(e) => set("outcomeNote", { ...project.outcomeNote, body: e.target.value })}
            />
          </Field>
        </div>
      </SectionCard>

      <SectionCard title="Stack" description="Grouped technology tags — e.g. 'Application', 'Data', 'Client & platform'.">
        {project.stack.map((g, i) => (
          <div key={i} className="mb-4 flex items-start gap-2">
            <div className="flex-1 space-y-2">
              <input
                className={inputClass}
                placeholder="Group title (e.g. Application)"
                value={g.title}
                onChange={(e) => updateStackTitle(i, e.target.value)}
              />
              <input
                className={inputClass}
                placeholder="Comma-separated items"
                value={g.items.join(", ")}
                onChange={(e) => updateStackItems(i, e.target.value)}
              />
            </div>
            <RowActions onRemove={() => removeStackGroup(i)} />
          </div>
        ))}
        <AddButton label="Add stack group" onClick={addStackGroup} />
      </SectionCard>

      <SectionCard
        title="Workflow diagram (advanced)"
        description="The pipeline diagram data, as JSON. Leave empty for no diagram. Edit with care — this is the one section without a row-by-row editor."
      >
        <textarea
          className={`${textareaClass} font-mono text-xs`}
          rows={10}
          value={pipelinesText}
          onChange={(e) => setPipelinesText(e.target.value)}
          spellCheck={false}
        />
        {pipelinesError && <p className="mt-2 text-xs text-red-600">{pipelinesError}</p>}
        <p className="mt-2 text-xs text-gray-400">
          Shape: {"[{ caption, stages: [{ label, sub, tone: 'human'|'neutral'|'verify'|'out' }] }]"}
        </p>
      </SectionCard>

      <div className="flex items-center gap-3 pb-20 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-black px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Saving…" : mode === "create" ? "Create project" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:border-black hover:text-black"
        >
          Cancel
        </button>
        {mode === "edit" && (
          <button
            type="button"
            onClick={onDelete}
            className="ml-auto text-sm font-medium text-red-600 hover:text-red-800"
          >
            Delete project
          </button>
        )}
      </div>
    </form>
  );
}
