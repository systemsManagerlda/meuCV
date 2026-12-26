"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, Button, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { curriculumApi } from "@/lib/curriculumApi";

interface Transacao {
  _id?: string;
  transacaoId?: string;
  referencia?: string;
  nomeCompleto?: string;
  nome?: string;
  email?: string;
  plano?: string;
  tipoPlano?: string;
  formaPagamento?: string;
  metodoPagamento?: string;
  valor?: number;
  montante?: number;
  total?: number;
}

interface RelatorioFinanceiro {
  periodo?: string;
  totalArrecadado?: number;
  totalTransacoes?: number;
  porPlano?: Record<string, number>;
  porForma?: Record<string, number>;
  mediaPorTransacao?: number;
  transacoes?: Transacao[];
  resumo?: {
    totalUsuarios?: number;
    usuariosComPlanoAtivo?: number;
    usuariosInadimplentes?: number;
    taxaAdimplencia?: string | number;
  };
}

const formatMoney = (value: number) =>
  new Intl.NumberFormat("pt-MZ", {
    style: "currency",
    currency: "MZN",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const formatNumber = (value: number) =>
  new Intl.NumberFormat("pt-MZ").format(Number(value) || 0);

const formatLabel = (value: string) =>
  value
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function AdminRelatorios() {
  const [data, setData] = useState<RelatorioFinanceiro | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // CARREGAR RELATÓRIO
  // ==========================================

  const carregarRelatorio = async () => {
    try {
      setRefreshing(true);
      setError("");

      const response = await curriculumApi.getFinancialReport({});

      const relatorio = response.data.data as RelatorioFinanceiro;

      setData(relatorio);
    } catch (err) {
      console.error("Erro ao carregar relatório financeiro:", err);

      setError("Não foi possível carregar o relatório financeiro.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ==========================================
  // CARREGAMENTO INICIAL
  // ==========================================

  useEffect(() => {
    let activo = true;

    const carregar = async () => {
      try {
        const response = await curriculumApi.getFinancialReport({});

        if (!activo) return;

        const relatorio = response.data.data as RelatorioFinanceiro;

        setData(relatorio);
        setError("");
      } catch (err) {
        if (!activo) return;

        console.error("Erro ao carregar relatório financeiro:", err);

        setError("Não foi possível carregar o relatório financeiro.");
      } finally {
        if (activo) {
          setLoading(false);
        }
      }
    };

    void carregar();

    return () => {
      activo = false;
    };
  }, []);

  // ==========================================
  // DADOS DOS GRÁFICOS
  // ==========================================

  const planos = useMemo(() => Object.entries(data?.porPlano || {}), [data]);

  const formas = useMemo(() => Object.entries(data?.porForma || {}), [data]);

  const maiorValorPlano = Math.max(
    1,
    ...planos.map(([, valor]) => Number(valor) || 0),
  );

  const maiorValorForma = Math.max(
    1,
    ...formas.map(([, valor]) => Number(valor) || 0),
  );

  const resumo = data?.resumo || {};

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Spinner size="lg" color="accent" />

          <p className="text-sm text-gray-500">
            A carregar relatório financeiro...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERRO
  // ==========================================

  if (error && !data) {
    return (
      <Card className="rounded-3xl border border-danger-200 p-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Icon
            icon="solar:danger-circle-linear"
            className="text-5xl text-danger"
          />

          <h2 className="text-xl font-bold">Erro ao carregar relatório</h2>

          <p className="text-sm text-gray-500">{error}</p>

          <Button variant="outline" onClick={() => void carregarRelatorio()}>
            <Icon icon="solar:refresh-linear" />
            Tentar novamente
          </Button>
        </div>
      </Card>
    );
  }

  // ==========================================
  // INDICADORES
  // ==========================================

  const indicadores = [
    {
      titulo: "Total arrecadado",
      valor: formatMoney(data?.totalArrecadado || 0),
      descricao: "Receita do período",
      icon: "solar:wallet-money-linear",
      cor: "text-success-600",
      fundo: "bg-success-50",
    },
    {
      titulo: "Transacções",
      valor: formatNumber(data?.totalTransacoes || 0),
      descricao: "Total de pagamentos",
      icon: "solar:card-transfer-linear",
      cor: "text-primary-600",
      fundo: "bg-primary-50",
    },
    {
      titulo: "Média por transacção",
      valor: formatMoney(data?.mediaPorTransacao || 0),
      descricao: "Valor médio recebido",
      icon: "solar:chart-2-linear",
      cor: "text-secondary-600",
      fundo: "bg-secondary-50",
    },
    {
      titulo: "Utilizadores",
      valor: formatNumber(resumo.totalUsuarios || 0),
      descricao: "Total de utilizadores",
      icon: "solar:users-group-rounded-linear",
      cor: "text-warning-600",
      fundo: "bg-warning-50",
    },
  ];

  // ==========================================
  // PÁGINA
  // ==========================================

  return (
    <div className="space-y-7 pb-10">
      {/* CABEÇALHO */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">
            Administração / Relatórios
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
            Relatório financeiro
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Acompanhamento das receitas e actividade financeira da plataforma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-900">
            <span className="text-gray-500">Período: </span>
            <strong>{data?.periodo || "Não definido"}</strong>
          </div>

          <Button
            variant="secondary"
            onClick={() => {
              void carregarRelatorio();
            }}
            isDisabled={refreshing}
          >
            <Icon
              icon="solar:refresh-linear"
              className={`text-lg ${refreshing ? "animate-spin" : ""}`}
            />

            {refreshing ? "A actualizar..." : "Actualizar"}
          </Button>
        </div>
      </div>

      {/* ERRO DE ACTUALIZAÇÃO */}

      {error && (
        <div className="rounded-xl border border-danger-200 bg-danger-50 p-4 text-sm text-danger-700">
          {error}
        </div>
      )}

      {/* INDICADORES PRINCIPAIS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {indicadores.map((item) => (
          <Card
            key={item.titulo}
            className="rounded-2xl border border-gray-100 p-5 shadow-sm dark:border-gray-800"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-500">
                  {item.titulo}
                </p>

                <h2 className="mt-3 break-words text-2xl font-black tracking-tight">
                  {item.valor}
                </h2>

                <p className="mt-2 text-xs text-gray-400">{item.descricao}</p>
              </div>

              <div className={`shrink-0 rounded-xl p-3 ${item.fundo}`}>
                <Icon icon={item.icon} className={`text-2xl ${item.cor}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* RECEITAS POR PLANO E FORMA DE PAGAMENTO */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* RECEITAS POR PLANO */}

        <Card className="rounded-2xl border border-gray-100 p-6 shadow-sm dark:border-gray-800">
          <div className="mb-6">
            <h2 className="text-lg font-bold">Receitas por plano</h2>

            <p className="mt-1 text-sm text-gray-500">
              Distribuição dos valores arrecadados por plano.
            </p>
          </div>

          {planos.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">
              Não existem receitas por plano para apresentar.
            </div>
          ) : (
            <div className="space-y-6">
              {planos.map(([nome, valor]) => (
                <div key={nome}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-semibold">{formatLabel(nome)}</span>

                    <span className="font-bold">
                      {formatMoney(Number(valor))}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all"
                      style={{
                        width: `${Math.max(
                          0,
                          Math.min(
                            100,
                            (Number(valor) / maiorValorPlano) * 100,
                          ),
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* FORMAS DE PAGAMENTO */}

        <Card className="rounded-2xl border border-gray-100 p-6 shadow-sm dark:border-gray-800">
          <div className="mb-6">
            <h2 className="text-lg font-bold">Formas de pagamento</h2>

            <p className="mt-1 text-sm text-gray-500">
              Valores recebidos por modalidade de pagamento.
            </p>
          </div>

          {formas.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">
              Não existem pagamentos para apresentar.
            </div>
          ) : (
            <div className="space-y-6">
              {formas.map(([nome, valor]) => (
                <div key={nome}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-semibold">{formatLabel(nome)}</span>

                    <span className="font-bold">
                      {formatMoney(Number(valor))}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      className="h-full rounded-full bg-success-500 transition-all"
                      style={{
                        width: `${Math.max(
                          0,
                          Math.min(
                            100,
                            (Number(valor) / maiorValorForma) * 100,
                          ),
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* SITUAÇÃO DOS UTILIZADORES */}

      <Card className="rounded-2xl border border-gray-100 p-6 shadow-sm dark:border-gray-800">
        <div className="mb-6">
          <h2 className="text-lg font-bold">Situação dos utilizadores</h2>

          <p className="mt-1 text-sm text-gray-500">
            Indicadores de adesão e regularidade dos planos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl bg-gray-50 p-5 dark:bg-gray-800">
            <p className="text-sm text-gray-500">Total de utilizadores</p>

            <h3 className="mt-2 text-2xl font-black">
              {formatNumber(resumo.totalUsuarios || 0)}
            </h3>
          </div>

          <div className="rounded-xl bg-success-50 p-5 dark:bg-success-950/30">
            <p className="text-sm text-success-700">Planos activos</p>

            <h3 className="mt-2 text-2xl font-black text-success-700">
              {formatNumber(resumo.usuariosComPlanoAtivo || 0)}
            </h3>
          </div>

          <div className="rounded-xl bg-danger-50 p-5 dark:bg-danger-950/30">
            <p className="text-sm text-danger-700">Inadimplentes</p>

            <h3 className="mt-2 text-2xl font-black text-danger-700">
              {formatNumber(resumo.usuariosInadimplentes || 0)}
            </h3>
          </div>

          <div className="rounded-xl bg-primary-50 p-5 dark:bg-primary-950/30">
            <p className="text-sm text-primary-700">Taxa de adimplência</p>

            <h3 className="mt-2 text-2xl font-black text-primary-700">
              {resumo.taxaAdimplencia ?? "0"}%
            </h3>
          </div>
        </div>
      </Card>

      {/* HISTÓRICO DE TRANSACÇÕES */}

      <Card className="rounded-2xl border border-gray-100 p-6 shadow-sm dark:border-gray-800">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">Histórico de transacções</h2>

            <p className="mt-1 text-sm text-gray-500">
              Registos financeiros do período seleccionado.
            </p>
          </div>

          <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold dark:bg-gray-800">
            {data?.transacoes?.length || 0} registos
          </span>
        </div>

        {!data?.transacoes?.length ? (
          <div className="flex flex-col items-center py-10 text-center">
            <Icon
              icon="solar:document-text-linear"
              className="text-5xl text-gray-300"
            />

            <p className="mt-3 font-semibold">Nenhuma transacção encontrada</p>

            <p className="mt-1 text-sm text-gray-400">
              Ainda não existem transacções registadas neste período.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-gray-700">
                  <th className="px-3 py-3 font-semibold">Transacção</th>

                  <th className="px-3 py-3 font-semibold">Utilizador</th>

                  <th className="px-3 py-3 font-semibold">Plano</th>

                  <th className="px-3 py-3 font-semibold">Pagamento</th>

                  <th className="px-3 py-3 text-right font-semibold">Valor</th>
                </tr>
              </thead>

              <tbody>
                {data.transacoes.map((transacao, index) => (
                  <tr
                    key={transacao._id || transacao.transacaoId || index}
                    className="border-b border-gray-100 last:border-0 dark:border-gray-800"
                  >
                    <td className="px-3 py-4 font-medium">
                      {transacao.transacaoId ||
                        transacao.referencia ||
                        transacao._id ||
                        `Transacção ${index + 1}`}
                    </td>

                    <td className="px-3 py-4">
                      {transacao.nomeCompleto ||
                        transacao.nome ||
                        transacao.email ||
                        "—"}
                    </td>

                    <td className="px-3 py-4">
                      {formatLabel(
                        String(transacao.plano || transacao.tipoPlano || "—"),
                      )}
                    </td>

                    <td className="px-3 py-4">
                      {formatLabel(
                        String(
                          transacao.formaPagamento ||
                            transacao.metodoPagamento ||
                            "—",
                        ),
                      )}
                    </td>

                    <td className="px-3 py-4 text-right font-bold">
                      {formatMoney(
                        Number(
                          transacao.valor ??
                            transacao.montante ??
                            transacao.total ??
                            0,
                        ),
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
