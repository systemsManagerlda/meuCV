/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, Button, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { curriculumApi } from "@/lib/curriculumApi";
import toast from "react-hot-toast";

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
  status?: string;
  estado?: string;
  createdAt?: string;
  data?: string;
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

const formatarValor = (valor?: number) => {
  return new Intl.NumberFormat("pt-MZ", {
    style: "currency",
    currency: "MZN",
    maximumFractionDigits: 2,
  }).format(Number(valor) || 0);
};

const formatarNumero = (valor?: number) => {
  return new Intl.NumberFormat("pt-MZ").format(Number(valor) || 0);
};

const formatarLabel = (valor: string) => {
  return valor
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (letra) => letra.toUpperCase());
};

const formatarData = (valor?: string) => {
  if (!valor) return "Não disponível";

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) return "Data inválida";

  return new Intl.DateTimeFormat("pt-MZ", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(data);
};

export default function GestorRelatorios() {
  const [data, setData] = useState<RelatorioFinanceiro | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // CARREGAR RELATÓRIO
  // ==========================================

  const carregarRelatorio = useCallback(async () => {
    try {
      setRefreshing(true);
      setError("");

      const response = await curriculumApi.getFinancialReport({});

      const relatorio = response.data.data as RelatorioFinanceiro;

      setData(relatorio);
    } catch (err: unknown) {
      console.error("Erro ao carregar relatório:", err);

      const mensagem =
        (err as {
          response?: {
            data?: {
              returnMsg?: string;
            };
          };
        })?.response?.data?.returnMsg ||
        "Não foi possível carregar o relatório financeiro.";

      setError(mensagem);
      toast.error(mensagem);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void carregarRelatorio();
  }, [carregarRelatorio]);

  // ==========================================
  // DADOS DO RELATÓRIO
  // ==========================================

  const resumo = data?.resumo || {};
  const porPlano = data?.porPlano || {};
  const porForma = data?.porForma || {};
  const transacoes = data?.transacoes || [];

  const totalArrecadado = data?.totalArrecadado || 0;
  const totalTransacoes = data?.totalTransacoes || 0;
  const mediaPorTransacao = data?.mediaPorTransacao || 0;

  const totalUsuarios = resumo.totalUsuarios || 0;
  const usuariosAtivos = resumo.usuariosComPlanoAtivo || 0;
  const usuariosInadimplentes = resumo.usuariosInadimplentes || 0;

  const taxaAdimplencia = Number(resumo.taxaAdimplencia) || 0;

  const receitasPorPlano = Object.entries(porPlano);
  const receitasPorForma = Object.entries(porForma);

  const maiorPlano = Math.max(
    ...receitasPorPlano.map(([, valor]) => Number(valor) || 0),
    1
  );

  const maiorForma = Math.max(
    ...receitasPorForma.map(([, valor]) => Number(valor) || 0),
    1
  );

  // ==========================================
  // ESTADO DE CARREGAMENTO
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <Spinner color="accent" />
        <p className="text-sm text-default-500">
          A carregar relatório financeiro...
        </p>
      </div>
    );
  }

  // ==========================================
  // ERRO
  // ==========================================

  if (error && !data) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <div className="rounded-full bg-danger-50 p-5 text-danger">
          <Icon
            icon="solar:danger-circle-linear"
            className="text-4xl"
          />
        </div>

        <div>
          <h2 className="text-xl font-black">
            Erro ao carregar relatório
          </h2>

          <p className="mt-2 text-sm text-default-500">
            {error}
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => void carregarRelatorio()}
        >
          <Icon icon="solar:refresh-linear" />
          Tentar novamente
        </Button>
      </div>
    );
  }

  // ==========================================
  // INDICADORES
  // ==========================================

  const indicadores = [
    {
      titulo: "Total arrecadado",
      valor: formatarValor(totalArrecadado),
      descricao: "Receita acumulada",
      icon: "solar:wallet-money-bold",
      cor: "blue",
    },
    {
      titulo: "Transacções",
      valor: formatarNumero(totalTransacoes),
      descricao: "Total de transacções",
      icon: "solar:card-transfer-bold",
      cor: "violet",
    },
    {
      titulo: "Média por transacção",
      valor: formatarValor(mediaPorTransacao),
      descricao: "Valor médio recebido",
      icon: "solar:chart-square-bold",
      cor: "emerald",
    },
    {
      titulo: "Utilizadores",
      valor: formatarNumero(totalUsuarios),
      descricao: "Utilizadores registados",
      icon: "solar:users-group-rounded-bold",
      cor: "amber",
    },
  ];

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="space-y-8 pb-10">

      {/* ======================================
          CABEÇALHO
      ====================================== */}

      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#155bb8]">
            Relatórios
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Visão financeira
          </h1>

          <p className="mt-2 text-sm text-default-500">
            Acompanhe as receitas, transacções e indicadores financeiros.
          </p>

          {data?.periodo && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              <Icon icon="solar:calendar-linear" className="text-base" />
              Período: {data.periodo}
            </div>
          )}
        </div>

        <Button
          variant="secondary"
          onClick={() => void carregarRelatorio()}
          isDisabled={refreshing}
        >
          <Icon
            icon="solar:refresh-linear"
            className={`text-lg ${refreshing ? "animate-spin" : ""}`}
          />
          {refreshing ? "A actualizar..." : "Actualizar"}
        </Button>
      </section>

      {/* ======================================
          INDICADORES FINANCEIROS
      ====================================== */}

      <section>
        <div className="mb-5">
          <h2 className="text-lg font-black">
            Indicadores financeiros
          </h2>

          <p className="mt-1 text-sm text-default-500">
            Resumo dos resultados financeiros da plataforma.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {indicadores.map((item) => (
            <Card
              key={item.titulo}
              className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-[#111a2b]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-default-500">
                    {item.titulo}
                  </p>

                  <h3 className="mt-3 break-words text-2xl font-black tracking-tight">
                    {item.valor}
                  </h3>

                  <p className="mt-2 text-xs text-default-400">
                    {item.descricao}
                  </p>
                </div>

                <div
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${
                    item.cor === "blue"
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                      : item.cor === "violet"
                        ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                        : item.cor === "emerald"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400"
                  }`}
                >
                  <Icon icon={item.icon} className="text-2xl" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* ======================================
          SITUAÇÃO DOS UTILIZADORES
      ====================================== */}

      <section>
        <div className="mb-5">
          <h2 className="text-lg font-black">
            Situação dos utilizadores
          </h2>

          <p className="mt-1 text-sm text-default-500">
            Indicadores de adesão e situação dos planos.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

          <Card className="rounded-2xl border border-default-200 p-5 shadow-sm dark:bg-[#111a2b]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <Icon icon="solar:user-check-bold" className="text-xl" />
              </div>

              <div>
                <p className="text-sm text-default-500">
                  Planos activos
                </p>

                <p className="text-2xl font-black">
                  {formatarNumero(usuariosAtivos)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="rounded-2xl border border-default-200 p-5 shadow-sm dark:bg-[#111a2b]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-rose-100 text-rose-700">
                <Icon icon="solar:danger-triangle-bold" className="text-xl" />
              </div>

              <div>
                <p className="text-sm text-default-500">
                  Inadimplentes
                </p>

                <p className="text-2xl font-black">
                  {formatarNumero(usuariosInadimplentes)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="rounded-2xl border border-default-200 p-5 shadow-sm dark:bg-[#111a2b]">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-100 text-blue-700">
                <Icon icon="solar:chart-2-bold" className="text-xl" />
              </div>

              <div>
                <p className="text-sm text-default-500">
                  Taxa de adimplência
                </p>

                <p className="text-2xl font-black">
                  {taxaAdimplencia.toFixed(1)}%
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ======================================
          DISTRIBUIÇÃO DE RECEITAS
      ====================================== */}

      <section className="grid gap-6 xl:grid-cols-2">

        {/* RECEITAS POR PLANO */}

        <Card className="rounded-3xl border border-default-200 bg-white p-5 shadow-sm sm:p-6 dark:bg-[#111a2b]">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
              <Icon icon="solar:chart-2-bold" className="text-xl" />
            </div>

            <div>
              <h2 className="font-black">
                Receitas por plano
              </h2>

              <p className="text-xs text-default-500">
                Distribuição dos valores arrecadados.
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {receitasPorPlano.length === 0 ? (
              <div className="py-10 text-center">
                <Icon
                  icon="solar:chart-square-linear"
                  className="mx-auto text-4xl text-default-300"
                />

                <p className="mt-3 text-sm text-default-500">
                  Não existem receitas por plano para apresentar.
                </p>
              </div>
            ) : (
              receitasPorPlano.map(([plano, valor], index) => {
                const numero = Number(valor) || 0;
                const percentual =
                  (numero / maiorPlano) * 100;

                return (
                  <div key={plano}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">
                        {formatarLabel(plano)}
                      </span>

                      <span className="text-sm font-black">
                        {formatarValor(numero)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-default-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          index % 2 === 0
                            ? "bg-blue-600"
                            : "bg-violet-500"
                        }`}
                        style={{
                          width: `${percentual}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* RECEITAS POR FORMA DE PAGAMENTO */}

        <Card className="rounded-3xl border border-default-200 bg-white p-5 shadow-sm sm:p-6 dark:bg-[#111a2b]">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Icon icon="solar:card-bold" className="text-xl" />
            </div>

            <div>
              <h2 className="font-black">
                Formas de pagamento
              </h2>

              <p className="text-xs text-default-500">
                Receitas agrupadas por método de pagamento.
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            {receitasPorForma.length === 0 ? (
              <div className="py-10 text-center">
                <Icon
                  icon="solar:wallet-linear"
                  className="mx-auto text-4xl text-default-300"
                />

                <p className="mt-3 text-sm text-default-500">
                  Não existem dados de pagamentos para apresentar.
                </p>
              </div>
            ) : (
              receitasPorForma.map(([forma, valor], index) => {
                const numero = Number(valor) || 0;
                const percentual =
                  (numero / maiorForma) * 100;

                return (
                  <div key={forma}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">
                        {formatarLabel(forma)}
                      </span>

                      <span className="text-sm font-black">
                        {formatarValor(numero)}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-default-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          index % 2 === 0
                            ? "bg-emerald-500"
                            : "bg-blue-500"
                        }`}
                        style={{
                          width: `${percentual}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>
      </section>

      {/* ======================================
          TRANSACÇÕES
      ====================================== */}

      <Card className="overflow-hidden rounded-3xl border border-default-200 bg-white shadow-sm dark:bg-[#111a2b]">
        <div className="flex flex-col justify-between gap-3 border-b border-default-200 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-lg font-black">
              Histórico de transacções
            </h2>

            <p className="mt-1 text-sm text-default-500">
              Registos de pagamentos devolvidos pelo servidor.
            </p>
          </div>

          <div className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
            {transacoes.length} registo(s)
          </div>
        </div>

        {transacoes.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center p-6 text-center">
            <div className="rounded-full bg-default-100 p-5">
              <Icon
                icon="solar:wallet-money-linear"
                className="text-4xl text-default-400"
              />
            </div>

            <h3 className="mt-4 font-bold">
              Nenhuma transacção encontrada
            </h3>

            <p className="mt-2 max-w-md text-sm text-default-500">
              Ainda não existem transacções disponíveis para apresentar neste relatório.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-default-50 text-xs uppercase tracking-wide text-default-500">
                <tr>
                  <th className="px-5 py-4 font-bold">Cliente</th>
                  <th className="px-5 py-4 font-bold">Referência</th>
                  <th className="px-5 py-4 font-bold">Plano</th>
                  <th className="px-5 py-4 font-bold">Pagamento</th>
                  <th className="px-5 py-4 font-bold">Data</th>
                  <th className="px-5 py-4 text-right font-bold">Valor</th>
                  <th className="px-5 py-4 font-bold">Estado</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-default-200">
                {transacoes.map((transacao, index) => {
                  const valor = Number(
                    transacao.valor ??
                    transacao.montante ??
                    transacao.total ??
                    0
                  );

                  return (
                    <tr
                      key={
                        transacao.transacaoId ||
                        transacao._id ||
                        index
                      }
                      className="transition-colors hover:bg-default-50"
                    >
                      <td className="px-5 py-4">
                        <p className="font-semibold">
                          {transacao.nomeCompleto ||
                            transacao.nome ||
                            "Não identificado"}
                        </p>

                        <p className="mt-1 text-xs text-default-500">
                          {transacao.email || "Sem email"}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-mono text-xs">
                        {transacao.referencia ||
                          transacao.transacaoId ||
                          transacao._id ||
                          "—"}
                      </td>

                      <td className="px-5 py-4">
                        {transacao.plano ||
                          transacao.tipoPlano ||
                          "—"}
                      </td>

                      <td className="px-5 py-4">
                        {transacao.formaPagamento ||
                          transacao.metodoPagamento ||
                          "—"}
                      </td>

                      <td className="px-5 py-4 text-default-500">
                        {formatarData(
                          transacao.createdAt || transacao.data
                        )}
                      </td>

                      <td className="px-5 py-4 text-right font-bold tabular-nums">
                        {formatarValor(valor)}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-default-100 px-3 py-1.5 text-xs font-semibold">
                          {transacao.status ||
                            transacao.estado ||
                            "Não especificado"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* ======================================
          RODAPÉ INFORMATIVO
      ====================================== */}

      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-900/40 dark:bg-blue-950/20">
        <Icon
          icon="solar:info-circle-linear"
          className="mt-0.5 shrink-0 text-xl text-blue-600"
        />

        <p className="text-xs leading-5 text-blue-800 dark:text-blue-300">
          Os indicadores e valores apresentados correspondem aos dados
          devolvidos pelo serviço financeiro da plataforma. A ausência
          de transacções na tabela significa que o servidor devolveu
          uma lista vazia para o período consultado.
        </p>
      </div>
    </div>
  );
}
