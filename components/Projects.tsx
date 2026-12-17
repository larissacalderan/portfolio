"use client";

import {
  ArrowUpRight,
  FolderCode,
  GitFork,
  RefreshCw,
  Star,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { GITHUB_USERNAME, useGitHubRepos } from "@/hooks/useGitHubRepos";
import { useLanguage } from "./LanguageProvider";

const MAX_PROJECTS = 6;

export default function Projects() {
  const { language } = useLanguage();
  const isPT = language === "PT";
  const { repos, error, loading, refresh } = useGitHubRepos();

  const projects = (repos ?? []).slice(0, MAX_PROJECTS);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat(isPT ? "pt-BR" : "en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] text-neutral-500">
          {isPT
            ? "Sincronizado com o GitHub · mais recentes primeiro"
            : "Synced with GitHub · most recent first"}
        </p>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          aria-label={isPT ? "Atualizar projetos" : "Refresh projects"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-colors hover:border-white/25 hover:text-white disabled:opacity-40"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {loading && projects.length === 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-52 animate-pulse rounded-xl border border-white/[0.07] bg-white/[0.02]"
            />
          ))}
        </div>
      )}

      {!loading && error && projects.length === 0 && (
        <div className="rounded-xl border border-white/10 p-10 text-center">
          <FaGithub className="mx-auto mb-4 text-neutral-500" size={22} />
          <p className="text-sm text-white">
            {isPT
              ? "Não foi possível carregar os projetos agora."
              : "Couldn't load the projects right now."}
          </p>
          <p className="mt-2 font-mono text-[11px] text-neutral-500">
            {error}
          </p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-5 text-xs text-white underline underline-offset-4"
          >
            {isPT ? "Tentar novamente" : "Try again"}
          </button>
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="rounded-xl border border-white/[0.07] p-10 text-center text-sm text-neutral-400">
          {isPT
            ? "Seus projetos públicos aparecerão aqui."
            : "Public projects will appear here."}
        </p>
      )}

      {projects.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {projects.map((repo, index) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-52 flex-col rounded-xl border border-white/[0.08] bg-white/[0.015] p-5 transition-colors hover:border-white/30 hover:bg-white/[0.03] sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <FolderCode
                    size={19}
                    strokeWidth={1.7}
                    className="text-neutral-400"
                  />
                  <span className="font-mono text-[11px] text-neutral-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 break-words font-mono text-[17px] font-medium text-white">
                  {repo.name}
                </h3>

                <p className="mt-2 text-[13px] leading-relaxed text-neutral-400">
                  {repo.description ||
                    (isPT ? "Projeto sem descrição." : "No description yet.")}
                </p>

                {(repo.language || repo.topics.length > 0) && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {repo.language && (
                      <span className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-neutral-300">
                        {repo.language}
                      </span>
                    )}
                    {repo.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-white/[0.07] px-2 py-0.5 font-mono text-[10.5px] text-neutral-500"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between pt-5 text-[11px] text-neutral-500">
                  <span className="flex items-center gap-3.5">
                    <span className="flex items-center gap-1">
                      <Star size={11} />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={11} />
                      {repo.forks_count}
                    </span>
                    <span>{formatDate(repo.updated_at)}</span>
                  </span>

                  <span className="flex items-center gap-1 font-mono uppercase tracking-wider text-neutral-400 transition-colors group-hover:text-white">
                    {isPT ? "ver código" : "view code"}
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}

      <a
        href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-[13px] text-neutral-300 transition-colors hover:border-white/35 hover:text-white"
      >
        <FaGithub size={14} />
        {isPT ? "Ver todos no GitHub" : "See all on GitHub"}
        <ArrowUpRight
          size={13}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    </div>
  );
}
