"use client";

import { useEffect, useState } from "react";

export type ContributionDay = { date: string; count: number };

export type GithubActivity = {
  /** Contribuições no ano corrente. */
  total: number;
  /** Últimas 26 semanas, em ordem, começando num domingo. Vazio se a API não devolver os dias. */
  days: ContributionDay[];
};

// Um único fetch por carregamento de página, compartilhado pelo bloco do GitHub e pelo rodapé.
let request: Promise<GithubActivity | null> | null = null;

function loadActivity(): Promise<GithubActivity | null> {
  request ??= fetch("/api/github-stats")
    .then((res) =>
      res.ok
        ? (res.json() as Promise<{ contributionsThisYear?: number; recentDays?: ContributionDay[] }>)
        : null
    )
    // 0 = a API de contribuições falhou: melhor não exibir do que mostrar um número errado.
    .then((data) =>
      data?.contributionsThisYear
        ? { total: data.contributionsThisYear, days: data.recentDays ?? [] }
        : null
    )
    .catch(() => null);
  return request;
}

/** Atividade no GitHub: `undefined` carregando, `null` indisponível. */
export function useGithubActivity(): GithubActivity | null | undefined {
  const [activity, setActivity] = useState<GithubActivity | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    loadActivity().then((value) => {
      if (!cancelled) setActivity(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return activity;
}

/** Contribuições no GitHub no ano corrente: `undefined` carregando, `null` indisponível. */
export function useGithubContributions(): number | null | undefined {
  const activity = useGithubActivity();
  return activity ? activity.total : activity;
}
