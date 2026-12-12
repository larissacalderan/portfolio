
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  RefreshCw,
} from "lucide-react";

type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics: string[];
};

const GITHUB_USERNAME = "larissacalderan";

const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&direction=desc&per_page=100`;

const PROJECT_COLORS = [
  "#3794FF",
  "#E879F9",
  "#FACC15",
  "#FB923C",
  "#2DD4BF",
  "#F472B6",
];

const CODE_FONT = {
  fontFamily: 'Consolas, "Cascadia Code", "Courier New", monospace',
};

export default function Projects() {
  const [repositories, setRepositories] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchRepositories = useCallback(async () => {
    setRefreshing(true);

    try {
      const response = await fetch(GITHUB_API, {
        headers: {
          Accept: "application/vnd.github+json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.message || "Não foi possível carregar os projetos."
        );
      }

      const data: GitHubRepo[] = await response.json();

      const projects = data
        .filter((repo) => !repo.fork && !repo.archived)
        .slice(0, 6);

      setRepositories(projects);
      setError("");
      setLastUpdated(new Date());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocorreu um erro ao conectar com o GitHub."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchRepositories();

    const interval = window.setInterval(() => {
      void fetchRepositories();
    }, 10 * 60 * 1000);

    return () => window.clearInterval(interval);
  }, [fetchRepositories]);

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  return (
    <section id="projetos" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Projetos<span className="text-[#C586C0]">.</span>
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Algumas coisas que venho construindo.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void fetchRepositories()}
            disabled={refreshing}
            aria-label="Atualizar projetos"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#3794FF]/50 bg-[#18181B] text-[#3794FF] transition-colors hover:border-[#3794FF] hover:bg-[#1D2938] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-medium text-gray-400 transition-colors hover:text-[#3794FF]"
          >
            <Github size={15} />
            GitHub
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {loading && (
        <div className="grid gap-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-40 animate-pulse rounded-xl border border-[#303038] bg-[#111113]"
            />
          ))}
        </div>
      )}

      {!loading && error && repositories.length === 0 && (
        <div className="rounded-xl border border-[#303038] bg-[#111113] p-6 text-center">
          <Github className="mx-auto mb-3 text-[#FB923C]" size={24} />
          <p className="text-sm font-medium text-white">
            Não foi possível carregar os projetos.
          </p>
          <p className="mt-2 text-xs text-gray-500">{error}</p>
          <button
            type="button"
            onClick={() => void fetchRepositories()}
            className="mt-4 text-xs font-semibold text-[#3794FF] hover:text-[#9CDCFE]"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && repositories.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {repositories.map((repo, index) => {
            const accent = PROJECT_COLORS[index % PROJECT_COLORS.length];

            return (
              <article
                key={repo.id}
                className="group relative flex min-h-[160px] flex-col overflow-hidden rounded-xl border border-[#303038] bg-[#111113] p-4 transition-all duration-200 hover:border-[#55555F] hover:bg-[#151518]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold transition-colors hover:brightness-125"
                    style={{
                      ...CODE_FONT,
                      color: accent,
                    }}
                  >
                    {repo.name}
                  </a>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${repo.name} no GitHub`}
                    className="text-gray-500 transition-colors hover:text-[#3794FF]"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>

                <p className="line-clamp-2 min-h-9 text-xs leading-relaxed text-gray-400">
                  {repo.description ||
                    "Projeto sem descrição cadastrada."}
                </p>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                    {repo.topics.slice(0, 3).map((topic, topicIndex) => (
                      <span
                        key={topic}
                        className="text-[10px] font-medium"
                        style={{
                          ...CODE_FONT,
                          color:
                            PROJECT_COLORS[
                              (index + topicIndex + 1) %
                                PROJECT_COLORS.length
                            ],
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#303038] pt-3">
                  {repo.language && (
                    <span className="flex items-center gap-1.5 text-[10px] text-gray-300">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      {repo.language}
                    </span>
                  )}

                  <span className="flex items-center gap-1 text-[10px] text-gray-400">
                    <Star size={11} className="text-[#FACC15]" />
                    {repo.stargazers_count}
                  </span>

                  <span className="flex items-center gap-1 text-[10px] text-gray-400">
                    <GitFork size={11} className="text-[#E879F9]" />
                    {repo.forks_count}
                  </span>

                  <span className="ml-auto text-[9px] text-gray-500">
                    {formatDate(repo.updated_at)}
                  </span>
                </div>

                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex w-fit items-center gap-1 text-[10px] font-semibold"
                    style={{ color: accent }}
                  >
                    Ver demonstração
                    <ExternalLink size={10} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      )}

      {!loading && !error && repositories.length === 0 && (
        <div className="rounded-xl border border-[#303038] bg-[#111113] p-6 text-center">
          <p className="text-xs text-gray-400">
            Seus projetos públicos aparecerão aqui.
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[9px] text-gray-500">
          Dados fornecidos pela API pública do GitHub.
        </p>

        {lastUpdated && (
          <p className="text-[9px] text-gray-500">
            Atualizado às{" "}
            {lastUpdated.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}
      </div>
    </section>
  );
}
