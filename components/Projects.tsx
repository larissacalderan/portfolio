
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  RefreshCw,
  Code2,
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

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));
  };

  return (
    <section id="projetos" className="scroll-mt-24">
      {/* CABEÇALHO */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-cyan-400">
              Meu trabalho
            </span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Projetos<span className="text-cyan-400">.</span>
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
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-all hover:border-cyan-400/30 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-medium text-gray-400 transition-colors hover:text-cyan-400"
          >
            <Github size={16} />
            GitHub
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* CARREGAMENTO */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse rounded-xl border border-white/10 bg-white/[0.02]"
            />
          ))}
        </div>
      )}

      {/* ERRO */}
      {!loading && error && repositories.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center">
          <Github className="mx-auto mb-3 text-gray-500" size={28} />

          <p className="text-sm font-medium text-white">
            Não foi possível carregar os projetos.
          </p>

          <p className="mt-2 text-xs text-gray-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() => void fetchRepositories()}
            className="mt-5 text-sm font-medium text-cyan-400 hover:text-cyan-300"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* PROJETOS */}
      {!loading && repositories.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {repositories.map((repo) => (
            <article
              key={repo.id}
              className="hover-card hover-card-interactive group relative flex min-h-[190px] flex-col overflow-hidden rounded-xl p-5"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/[0.04] blur-3xl transition-opacity group-hover:opacity-100" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-cyan-400">
                  <Code2 size={19} />
                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${repo.name} no GitHub`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-all hover:bg-cyan-400/10 hover:text-cyan-400"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="relative mt-5">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-base font-semibold text-white transition-colors hover:text-cyan-400"
                >
                  {repo.name}
                </a>

                <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-gray-500">
                  {repo.description || "Projeto sem descrição cadastrada."}
                </p>
              </div>

              {repo.topics.length > 0 && (
                <div className="relative mt-3 flex flex-wrap gap-2">
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-cyan-400/10 bg-cyan-400/[0.05] px-2 py-1 text-[10px] text-cyan-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4">
                {repo.language && (
                  <span className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Code2 size={13} className="text-cyan-400" />
                    {repo.language}
                  </span>
                )}

                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Star size={13} />
                  {repo.stargazers_count}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <GitFork size={13} />
                  {repo.forks_count}
                </span>

                <span className="ml-auto text-[10px] text-gray-500">
                  {formatDate(repo.updated_at)}
                </span>
              </div>

              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                >
                  Ver demonstração
                  <ExternalLink size={12} />
                </a>
              )}
            </article>
          ))}
        </div>
      )}

      {/* NENHUM PROJETO */}
      {!loading && !error && repositories.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center">
          <Code2 className="mx-auto mb-3 text-gray-500" size={28} />

          <p className="text-sm text-gray-400">
            Seus projetos públicos aparecerão aqui.
          </p>
        </div>
      )}

      {/* RODAPÉ DA SEÇÃO */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] text-gray-500">
          Dados fornecidos pela API pública do GitHub.
        </p>

        {lastUpdated && (
          <p className="text-[10px] text-gray-500">
            Sincronizado às{" "}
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
