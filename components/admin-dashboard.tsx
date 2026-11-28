"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { useClerk } from "@clerk/nextjs";
import { upload } from "@vercel/blob/client";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUpRight, ImagePlus, LogOut, Plus, Save, Trash2, X } from "lucide-react";
import { CONTENT_FIELDS, type PortfolioProject, type ProjectCategory, type SiteContent } from "@/lib/site-copy";

type ProjectDraft = {
  name: string;
  url: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  category: ProjectCategory;
};

const emptyProject: ProjectDraft = {
  name: "",
  url: "",
  description: "",
  imageUrl: "",
  sortOrder: 0,
  category: "client",
};


async function responseJson(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The request could not be completed.");
  return data;
}

export function AdminDashboard() {
  const router = useRouter();
  const { signOut } = useClerk();
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [savingLogo, setSavingLogo] = useState(false);
  const [logoPreviewFailed, setLogoPreviewFailed] = useState(false);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [projectDraft, setProjectDraft] = useState<ProjectDraft>(emptyProject);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingContent, setSavingContent] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const hasContentChanges = useMemo(
    () =>
      Boolean(
        content &&
          draft &&
          Object.keys(draft).some(
            (key) => content[key as keyof SiteContent] !== draft[key as keyof SiteContent],
          ),
      ),
    [content, draft],
  );

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [contentResponse, projectResponse] = await Promise.all([
        fetch("/api/admin/content", { cache: "no-store" }),
        fetch("/api/admin/projects", { cache: "no-store" }),
      ]);
      const [contentData, projectData] = await Promise.all([
        responseJson(contentResponse),
        responseJson(projectResponse),
      ]);
      setContent(contentData.content);
      setDraft(contentData.content);
      setProjects(projectData.projects);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load the admin dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  async function saveContent() {
    if (!draft) return;
    setSavingContent(true);
    setError("");
    setNotice("");
    try {
      await responseJson(
        await fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: draft }),
        }),
      );
      setContent(draft);
      setNotice("Website copy saved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save website copy.");
    } finally {
      setSavingContent(false);
    }
  }

  function startNewProject() {
    setEditingId(null);
    setProjectDraft({
      ...emptyProject,
      sortOrder: projects.length ? Math.max(...projects.map((item) => item.sortOrder)) + 1 : 0,
    });
    setNotice("");
    setError("");
  }

  function editProject(project: PortfolioProject) {
    setEditingId(project.id);
    setProjectDraft({
      name: project.name,
      url: project.url,
      description: project.description,
      imageUrl: project.imageUrl,
      sortOrder: project.sortOrder,
      category: project.category === "own" ? "own" : "client",
    });
    setNotice("");
    setError("");
    document.getElementById("project-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function cancelProjectEdit() {
    setEditingId(null);
    setProjectDraft(emptyProject);
  }

  async function uploadFile(file: File): Promise<string> {
    const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
    if (!allowedTypes.has(file.type.toLowerCase())) {
      throw new Error("Please choose a JPG, PNG, WebP or GIF image. HEIC files need conversion first.");
    }
    if (file.size > 8 * 1024 * 1024) throw new Error("Image must be smaller than 8 MB.");
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100);
    const result = await upload(`hematitelabs/${Date.now()}-${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/upload",
    });
    if (!result.url || !result.url.startsWith("https://")) {
      throw new Error("The upload did not return a public HTTPS image URL.");
    }
    return result.url;
  }

  async function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setError("");
    setNotice("");
    try {
      const imageUrl = await uploadFile(file);
      setProjectDraft((current) => ({ ...current, imageUrl }));
      setNotice("Image uploaded. Save the project to publish it.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to upload the image. Check Blob storage settings.");
    } finally {
      event.target.value = "";
      setUploadingImage(false);
    }
  }

  function validateLogoUrl(value: string): string {
    const trimmed = value.trim();
    if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
    } catch {
      throw new Error("Enter a direct HTTPS image URL or upload a logo.");
    }
    if (parsed.protocol !== "https:") throw new Error("Logo URLs must use HTTPS.");
    if (parsed.hostname === "ibb.co" || parsed.hostname === "imgbb.com") {
      throw new Error("ImgBB sharing pages are not image URLs. Use a direct image link from i.ibb.co instead.");
    }
    if (parsed.hostname.endsWith(".private.blob.vercel-storage.com")) {
      throw new Error("This image is in a PRIVATE Blob store. Connect a PUBLIC Blob store for website logos.");
    }
    return trimmed;
  }

  async function publishLogo(value: string) {
    const logoUrl = validateLogoUrl(value);
    setSavingLogo(true);
    try {
      await responseJson(await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: { logoUrl } }),
      }));
      setDraft((current) => current ? { ...current, logoUrl } : current);
      setContent((current) => current ? { ...current, logoUrl } : current);
      setLogoPreviewFailed(false);
      router.refresh();
      return logoUrl;
    } finally {
      setSavingLogo(false);
    }
  }

  async function saveLogoUrl() {
    if (!draft) return;
    setError("");
    setNotice("");
    try {
      await publishLogo(draft.logoUrl);
      setNotice("Logo saved and published. The public website now uses this image.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the logo. Check the database connection.");
    }
  }

  async function handleLogoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    setError("");
    setNotice("");
    try {
      const logoUrl = await uploadFile(file);
      setDraft((current) => current ? { ...current, logoUrl } : current);
      setLogoPreviewFailed(false);
      await publishLogo(logoUrl);
      setNotice("Logo uploaded, saved and published automatically. No extra Save step is needed.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to upload or save the logo. Check the Blob store and database.");
    } finally {
      event.target.value = "";
      setUploadingLogo(false);
    }
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavingProject(true);
    setError("");
    setNotice("");
    try {
      const endpoint = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
      const method = editingId ? "PUT" : "POST";
      await responseJson(
        await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(projectDraft),
        }),
      );
      setNotice(editingId ? "Project updated." : "Project added.");
      setEditingId(null);
      setProjectDraft(emptyProject);
      const projectsResponse = await responseJson(
        await fetch("/api/admin/projects", { cache: "no-store" }),
      );
      setProjects(projectsResponse.projects);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save the project.");
    } finally {
      setSavingProject(false);
    }
  }

  async function deleteProject(project: PortfolioProject) {
    if (!window.confirm(`Delete "${project.name}" from the portfolio? This cannot be undone.`)) return;
    setError("");
    setNotice("");
    try {
      await responseJson(await fetch(`/api/admin/projects/${project.id}`, { method: "DELETE" }));
      setProjects((current) => current.filter((item) => item.id !== project.id));
      if (editingId === project.id) cancelProjectEdit();
      setNotice("Project deleted.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete the project.");
    }
  }

  async function handleSignOut() {
    await signOut({ redirectUrl: "/" });
  }

  return (
    <main className="min-h-screen bg-[#090b12] text-white">
      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="/" className="flex items-center gap-3 text-sm font-medium tracking-tight text-white">
            <img src={draft?.logoUrl || "/hematite-mark.svg"} alt="" className="h-9 w-9 rounded-full object-cover" />
            <span>
              HematiteLabs <span className="ml-1 font-normal text-white/40">/ Owner access</span>
            </span>
          </a>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="hidden items-center gap-1 text-xs text-white/55 transition hover:text-amber-200 sm:inline-flex"
            >
              View website <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:border-white/25 hover:text-white"
            >
              <LogOut size={14} aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="mb-9">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-amber-200/75">
            Studio dashboard
          </p>
          <h1 className="text-3xl font-medium tracking-[-0.055em] sm:text-4xl">Manage your website</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
            Edit public copy and keep your client work and studio projects up to date.
          </p>
        </div>

        {error && (
          <div
            className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-rose-300/20 bg-rose-300/[0.06] px-4 py-3 text-sm text-rose-100"
            role="alert"
          >
            <span>{error}</span>
            <button aria-label="Dismiss error" onClick={() => setError("")}>
              <X size={16} />
            </button>
          </div>
        )}

        {notice && (
          <p
            className="mb-6 rounded-xl border border-amber-200/20 bg-amber-200/[0.06] px-4 py-3 text-sm text-amber-100"
            role="status"
          >
            {notice}
          </p>
        )}

        {loading ? (
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-8 text-sm text-white/55">
            Loading your website data...
          </div>
        ) : (
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,.92fr)]">
            <section
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7"
              aria-labelledby="copy-heading"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-white/40">Site content</p>
                  <h2 id="copy-heading" className="text-xl font-medium tracking-tight">
                    Website copy
                  </h2>
                </div>
                <button
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-amber-200 px-4 text-xs font-semibold text-[#221a1d] transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45"
                  disabled={!hasContentChanges || savingContent || !draft}
                  onClick={saveContent}
                  type="button"
                >
                  <Save size={14} aria-hidden="true" /> {savingContent ? "Saving..." : "Save copy"}
                </button>
              </div>
              {draft && (
                <div className="space-y-4">
                  {CONTENT_FIELDS.filter((field) => field.key !== "logoUrl").map((field) => (
                    <label className="block" key={field.key}>
                      <span className="mb-1.5 block text-xs font-medium text-white/70">{field.label}</span>
                      {field.multiline ? (
                        <textarea
                          className="min-h-[90px] w-full resize-y rounded-lg border border-white/10 bg-black/25 px-3.5 py-3 text-sm leading-6 text-white outline-none transition focus:border-amber-200/40"
                          maxLength={10_000}
                          onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                          value={draft[field.key]}
                        />
                      ) : (
                        <input
                          className="h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm text-white outline-none transition focus:border-amber-200/40"
                          maxLength={10_000}
                          onChange={(event) => setDraft({ ...draft, [field.key]: event.target.value })}
                          type={field.key === "contactEmail" ? "email" : field.key.startsWith("social") && field.key !== "socialHeading" && field.key !== "socialDescription" ? "url" : "text"}
                          value={draft[field.key]}
                        />
                      )}
                    </label>
                  ))}
                  <div className="rounded-xl border border-amber-200/20 bg-amber-200/[0.035] p-4" aria-label="Brand logo settings">
                    <div className="flex items-center gap-4">
                      <img
                        key={draft.logoUrl}
                        src={draft.logoUrl || "/hematite-mark.svg"}
                        alt="Current logo preview"
                        className="h-20 w-20 flex-none rounded-xl border border-white/10 bg-black/25 object-contain p-1"
                        onError={(event) => {
                          setLogoPreviewFailed(true);
                          if (!event.currentTarget.src.endsWith("/hematite-mark.svg")) event.currentTarget.src = "/hematite-mark.svg";
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">Brand logo</p>
                        <p className="mt-1 text-xs leading-5 text-white/55">Upload a JPG, PNG, WebP or GIF. The logo is saved automatically after upload.</p>
                      </div>
                    </div>
                    {logoPreviewFailed && (
                      <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-300/5 p-2 text-xs text-rose-200" role="alert">
                        This URL is not displaying as an image. Use a direct image URL, not a sharing-page link.
                      </p>
                    )}
                    <label className="mt-4 block text-xs font-medium text-white/70" htmlFor="logo-url-input">Direct logo image URL</label>
                    <input
                      id="logo-url-input"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm text-white outline-none focus:border-amber-200/40"
                      type="text"
                      spellCheck={false}
                      value={draft.logoUrl}
                      onChange={(event) => {
                        setLogoPreviewFailed(false);
                        setDraft((current) => current ? { ...current, logoUrl: event.target.value } : current);
                      }}
                      placeholder="https://.../logo.png"
                    />
                    <button
                      className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-amber-200 px-4 text-xs font-semibold text-[#221a1d] transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45"
                      disabled={savingLogo || uploadingLogo || !draft.logoUrl.trim()}
                      onClick={() => void saveLogoUrl()}
                      type="button"
                    >
                      <Save size={14} aria-hidden="true" /> {savingLogo ? "Saving logo..." : "Save logo URL"}
                    </button>
                    <label className="mt-4 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 p-3 text-xs text-white/70 hover:border-[#d5af91]/60">
                      <ImagePlus size={16} aria-hidden="true" />
                      {uploadingLogo || savingLogo ? "Uploading and publishing logo..." : "Upload logo to Vercel Blob"}
                      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleLogoUpload} disabled={uploadingLogo || savingLogo} className="sr-only" />
                    </label>
                    <p className="mt-2 text-[11px] leading-5 text-white/40">Images must be smaller than 8 MB. Connect a PUBLIC Vercel Blob store to the same Vercel project.</p>
                  </div>
                </div>
              )}
            </section>

            <div className="space-y-7">
              <section
                id="project-editor"
                className="scroll-mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7"
                aria-labelledby="project-heading"
              >
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-white/40">Portfolio</p>
                    <h2 id="project-heading" className="text-xl font-medium tracking-tight">
                      {editingId ? "Edit entry" : "Add an entry"}
                    </h2>
                  </div>
                  {editingId && (
                    <button
                      onClick={cancelProjectEdit}
                      type="button"
                      className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white"
                    >
                      <X size={14} aria-hidden="true" /> Cancel
                    </button>
                  )}
                </div>

                <form className="space-y-4" onSubmit={saveProject}>
                  <div className="block">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">Type</span>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setProjectDraft({ ...projectDraft, category: "client" })}
                        className={`h-11 rounded-lg border text-xs font-semibold transition ${
                          projectDraft.category === "client"
                            ? "border-amber-200/50 bg-amber-200/15 text-amber-100"
                            : "border-white/10 bg-black/25 text-white/55 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        Client Work
                      </button>
                      <button
                        type="button"
                        onClick={() => setProjectDraft({ ...projectDraft, category: "own" })}
                        className={`h-11 rounded-lg border text-xs font-semibold transition ${
                          projectDraft.category === "own"
                            ? "border-amber-200/50 bg-amber-200/15 text-amber-100"
                            : "border-white/10 bg-black/25 text-white/55 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        Personal Project
                      </button>
                    </div>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">Name</span>
                    <input
                      className="h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm outline-none focus:border-amber-200/40"
                      maxLength={140}
                      onChange={(event) => setProjectDraft({ ...projectDraft, name: event.target.value })}
                      required
                      value={projectDraft.name}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">URL</span>
                    <input
                      className="h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm outline-none focus:border-amber-200/40"
                      onChange={(event) => setProjectDraft({ ...projectDraft, url: event.target.value })}
                      placeholder="https://example.com"
                      required
                      type="url"
                      value={projectDraft.url}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">Description</span>
                    <textarea
                      className="min-h-[90px] w-full resize-y rounded-lg border border-white/10 bg-black/25 px-3.5 py-3 text-sm leading-6 outline-none focus:border-amber-200/40"
                      maxLength={6_000}
                      onChange={(event) =>
                        setProjectDraft({ ...projectDraft, description: event.target.value })
                      }
                      required
                      value={projectDraft.description}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">Image URL</span>
                    <input
                      className="h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm outline-none focus:border-amber-200/40"
                      onChange={(event) =>
                        setProjectDraft({ ...projectDraft, imageUrl: event.target.value })
                      }
                      placeholder={
                        projectDraft.imageUrl.startsWith("data:image/")
                          ? "Uploaded image selected — paste a URL to replace"
                          : "https://example.com/image.jpg"
                      }
                      value={projectDraft.imageUrl.startsWith("data:image/") ? "" : projectDraft.imageUrl}
                    />
                  </label>

                  <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-white/15 px-3.5 text-xs text-white/65 transition hover:border-amber-200/35 hover:text-amber-100">
                    <ImagePlus size={16} aria-hidden="true" />
                    {uploadingImage ? "Uploading image…" : "Upload image to Blob (JPG, PNG, WebP — max 8 MB)"}
                    <input
                      accept="image/png,image/jpeg,image/gif,image/webp"
                      className="sr-only"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      type="file"
                    />
                  </label>

                  {projectDraft.imageUrl && (
                    <div className="overflow-hidden rounded-lg border border-white/10">
                      <img
                        alt="Selected project preview"
                        className="h-36 w-full object-cover"
                        src={projectDraft.imageUrl}
                      />
                    </div>
                  )}

                  <label className="block max-w-40">
                    <span className="mb-1.5 block text-xs font-medium text-white/70">Display order</span>
                    <input
                      className="h-11 w-full rounded-lg border border-white/10 bg-black/25 px-3.5 text-sm outline-none focus:border-amber-200/40"
                      min={0}
                      onChange={(event) =>
                        setProjectDraft({ ...projectDraft, sortOrder: Number(event.target.value) })
                      }
                      type="number"
                      value={projectDraft.sortOrder}
                    />
                  </label>

                  <button
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-amber-200 px-4 text-sm font-semibold text-[#221a1d] transition hover:bg-amber-100 disabled:cursor-wait disabled:opacity-60"
                    disabled={savingProject}
                    type="submit"
                  >
                    {editingId ? <Save size={15} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                    {savingProject ? "Saving..." : editingId ? "Save changes" : "Add to portfolio"}
                  </button>
                </form>
              </section>

              <section
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7"
                aria-labelledby="projects-heading"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Published work
                    </p>
                    <h2 id="projects-heading" className="text-xl font-medium tracking-tight">
                      Entries <span className="ml-1 text-sm font-normal text-white/40">({projects.length})</span>
                    </h2>
                  </div>
                  <button
                    onClick={startNewProject}
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70 transition hover:border-amber-200/30 hover:text-amber-100"
                  >
                    <Plus size={14} aria-hidden="true" /> New
                  </button>
                </div>

                {projects.length ? (
                  <ul className="space-y-3">
                    {projects.map((project) => (
                      <li
                        key={project.id}
                        className="flex gap-3 rounded-xl border border-white/[0.07] bg-black/20 p-3"
                      >
                        <img
                          alt=""
                          className="h-[58px] w-[72px] flex-none rounded-lg object-cover"
                          src={project.imageUrl}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium">{project.name}</p>
                            <span
                              className={`flex-none rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                                project.category === "own"
                                  ? "border-white/15 bg-white/5 text-white/75"
                                  : "border-amber-200/30 bg-amber-200/10 text-amber-200"
                              }`}
                            >
                              {project.category === "own" ? "Project" : "Client Work"}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs text-white/40">{project.url}</p>
                          <div className="mt-2 flex gap-3">
                            <button
                              onClick={() => editProject(project)}
                              type="button"
                              className="text-xs text-amber-100/80 transition hover:text-amber-100"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => void deleteProject(project)}
                              type="button"
                              className="inline-flex items-center gap-1 text-xs text-rose-200/70 transition hover:text-rose-100"
                            >
                              <Trash2 size={12} aria-hidden="true" /> Delete
                            </button>
                            <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-white/35">
                              <ArrowDown size={12} aria-hidden="true" /> {project.sortOrder}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-sm leading-6 text-white/45">
                    No entries yet. Add your first client work or personal project above.
                  </p>
                )}
              </section>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
