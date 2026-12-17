"use client";

import { useCallback, useEffect, useState } from "react";

export type GitHubRepo = {
  id: number;
  name: string;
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

export const GITHUB_USERNAME = "larissacalderan";

const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&direction=desc&per_page=100`;

const CACHE_TTL = 10 * 60 * 1000;

// Cache compartilhado: a intro e o painel de projetos fazem uma única chamada.
let cache: { repos: GitHubRepo[]; at: number } | null = null;
let inflight: Promise<GitHubRepo[]> | null = null;

function loadRepos(force = false): Promise<GitHubRepo[]> {
  if (!force && cache && Date.now() - cache.at < CACHE_TTL) {
    return Promise.resolve(cache.repos);
  }

  if (inflight) return inflight;

  inflight = fetch(GITHUB_API, {
    headers: { Accept: "application/vnd.github+json" },
  })
    .then(async (response) => {
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.message || `HTTP ${response.status}`);
      }

      return (await response.json()) as GitHubRepo[];
    })
    .then((data) => {
      const repos = data.filter((repo) => !repo.fork && !repo.archived);
      cache = { repos, at: Date.now() };
      return repos;
    })
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

function toMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[] | null>(
    cache?.repos ?? null
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    let alive = true;

    loadRepos()
      .then((data) => {
        if (!alive) return;
        setRepos(data);
        setError(null);
      })
      .catch((err) => {
        if (alive) setError(toMessage(err));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      setRepos(await loadRepos(true));
      setError(null);
    } catch (err) {
      setError(toMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  return { repos, error, loading, refresh };
}
