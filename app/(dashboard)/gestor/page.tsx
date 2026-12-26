/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/preserve-manual-memoization */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Card, Chip, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/authStore";
import { curriculumApi } from "@/lib/curriculumApi";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface DistribuicaoPlano {
  _id?: string;
  total?: number;
}

interface ModeloUtilizado {
  _id?: string;
  nome?: string;
  total?: number;
}

interface DashboardData {
  usuarios?: {
    total?: number;
    totalUsuarios?: number;
    ativos?: number;
  };
  curriculos?: {
    total?: number;
  };
  downloads?: {
    total?: number;
  };
  planDistribution?: DistribuicaoPlano[];
  modelosMaisUsados?: ModeloUtilizado[];
}

export default function GestorDashboard() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // FORMATADORES
  // ==========================================

  const formatarNumero = (valor: number) =>
    new Intl.NumberFormat("pt-MZ").format(valor);

  const obterPrimeiroNome = () => {
    return user?.nomeCompleto?.trim().split(/\s+/)[0] || "Gestor";
  };

  // ==========================================
  // CARREGAR DASHBOARD
  // ==========================================

  const carregarDashboard = useCallback(async () => {
    if (!user?.userId) return;

    try {
      setRefreshing(true);
      setError("");

      const response = await curriculumApi.getManagerDashboard({
        userId: user.userId,
      });

      setData(response.data.data as DashboardData);
    } catch (err: unknown) {
      console.error("Erro ao carregar dashboard:", err);

      const mensagem =
        (err as {
          response?: {
            data?: {
              returnMsg?: string;
            };
          };
        })?.response?.data?.returnMsg ||
        "Não foi possível carregar os dados do dashboard.";

      setError(mensagem);
      toast.error(mensagem);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userId]);

  // ==========================================
  // VALIDAR ACESSO E INICIALIZAR
  // ==========================================

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (
      user?.tipoUsuario !== "gestor" &&
      user?.tipoUsuario !== "administrador"
    ) {
      router.replace("/cliente");
      return;
    }

    if (user?.userId) {
      void carregarDashboard();
    }
  }, [
    isAuthenticated,
    user?.tipoUsuario,
    user?.userId,
    router,
    carregarDashboard,
  ]);

  // ==========================================
  // ESTADOS
  // ==========================================

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner color="accent" />
      </div>
    );
  }

  if (
    user?.tipoUsuario !== "gestor" &&
    user?.tipoUsuario !== "administrador"
  ) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner color="accent" />
      </div>
    );
  }

  const usuarios = data?.usuarios || {};

  const totalUsuarios =
    usuarios.total ?? usuarios.totalUsuarios ?? 0;

  const totalAtivos = usuarios.ativos ?? 0;
  const totalCurriculos = data?.curriculos?.total ?? 0;
  const totalDownloads = data?.downloads?.total ?? 0;

  const planos = data?.planDistribution || [];
  const modelos = data?.modelosMaisUsados || [];

  const totalPlanos = planos.reduce(
    (total, plano) => total + (plano.total || 0),
    0
  );

  const maiorUtilizacao = Math.max(
    ...modelos.map((modelo) => modelo.total || 0),
    1
  );

  const cards = [
    {
      label: "Total de utilizadores",
      valor: totalUsuarios,
      icon: "solar:users-group-rounded-bold",
      descricao: "Utilizadores registados",
      iconBg: "bg-blue-100 dark:bg-blue-500/15",
      iconColor: "text-blue-700 dark:text-blue-400",
    },
    {
      label: "Utilizadores activos",
      valor: totalAtivos,
      icon: "solar:user-check-rounded-bold",
      descricao: "Contas activas",
      iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
      iconColor: "text-emerald-700 dark:text-emerald-400",
    },
    {
      label: "Currículos criados",
      valor: totalCurriculos,
      icon: "solar:documents-bold",
      descricao: "Documentos na plataforma",
      iconBg: "bg-violet-100 dark:bg-violet-500/15",
      iconColor: "text-violet-700 dark:text-violet-400",
    },
    {
      label: "Downloads",
      valor: totalDownloads,
      icon: "solar:download-square-bold",
      descricao: "Downloads registados",
      iconBg: "bg-amber-100 dark:bg-amber-500/15",
      iconColor: "text-amber-700 dark:text-amber-400",
    },
  ];

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="space-y-8 pb-10">

      {/* ======================================
          CABEÇALHO DE BOAS-VINDAS
      ====================================== */}

      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#103e82] via-[#155bb8] to-[#347fd5] p-6 text-white shadow-xl shadow-blue-900/10 sm:p-8 lg:p-10">

        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[35px] border-white/[0.06]" />

        <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-white/[0.05] blur-2xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90">
                Painel de Gestão
              </span>

              <span className="flex items-center gap-1.5 text-xs text-white/75">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Área de gestão
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
              Bem-vindo, {obterPrimeiroNome()}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Acompanhe o desempenho da plataforma MeuCV, consulte
              os indicadores e faça a gestão dos principais recursos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              isDisabled={refreshing}
              onPress={() => {
                void carregarDashboard();
              }}
              className="border border-white/20 bg-white text-[#155bb8] shadow-lg"
            >
              <Icon
                icon="solar:refresh-linear"
                className={`text-lg ${
                  refreshing ? "animate-spin" : ""
                }`}
              />
              {refreshing ? "A actualizar..." : "Actualizar dados"}
            </Button>
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-blue-100">
          <span className="flex items-center gap-2">
            <Icon icon="solar:user-circle-linear" className="text-base" />
            {user?.nomeCompleto || "Gestor"}
          </span>

          <span className="flex items-center gap-2">
            <Icon icon="solar:shield-check-linear" className="text-base" />
            {user?.tipoUsuario === "administrador"
              ? "Administrador"
              : "Gestor"}
          </span>
        </div>
      </section>

      {/* ======================================
          CARREGAMENTO
      ====================================== */}

      {loading ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3">
          <Spinner color="accent" />
          <p className="text-sm text-default-500">
            A carregar indicadores da plataforma...
          </p>
        </div>
      ) : error && !data ? (
        <Card className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-3xl border border-default-200 p-8 text-center">
          <div className="rounded-full bg-danger-50 p-5 text-danger">
            <Icon
              icon="solar:danger-circle-linear"
              className="text-4xl"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold">
              Não foi possível carregar o dashboard
            </h2>
            <p className="mt-2 text-sm text-default-500">
              {error}
            </p>
          </div>

          <Button
            variant="secondary"
            onPress={() => {
              void carregarDashboard();
            }}
          >
            <Icon icon="solar:refresh-linear" />
            Tentar novamente
          </Button>
        </Card>
      ) : (
        <>
          {/* ==================================
              INDICADORES PRINCIPAIS
          ================================== */}

          <section>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155bb8]">
                  Indicadores
                </p>

                <h2 className="mt-1 text-xl font-black tracking-tight">
                  Resumo da plataforma
                </h2>

                <p className="mt-1 text-sm text-default-500">
                  Visão geral dos principais indicadores.
                </p>
              </div>

              {refreshing && (
                <span className="flex items-center gap-2 text-xs text-default-400">
                  <Spinner size="sm" color="accent" />
                  A actualizar
                </span>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => (
                <Card
                  key={card.label}
                  className="group rounded-2xl border border-default-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:bg-[#111a2b]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-default-500">
                        {card.label}
                      </p>

                      <p className="mt-3 text-3xl font-black tracking-tight tabular-nums">
                        {formatarNumero(card.valor)}
                      </p>

                      <p className="mt-2 text-xs text-default-400">
                        {card.descricao}
                      </p>
                    </div>

                    <div
                      className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${card.iconBg} ${card.iconColor} transition-transform group-hover:scale-110`}
                    >
                      <Icon icon={card.icon} className="text-2xl" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* ==================================
              DISTRIBUIÇÃO E MODELOS
          ================================== */}

          <section className="grid gap-6 xl:grid-cols-2">

            {/* PLANOS */}

            <Card className="rounded-3xl border border-default-200 bg-white p-5 shadow-sm sm:p-6 dark:bg-[#111a2b]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">
                    Distribuição por planos
                  </h2>

                  <p className="mt-1 text-xs text-default-500">
                    Utilizadores agrupados por plano.
                  </p>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                  <Icon
                    icon="solar:chart-2-bold"
                    className="text-xl"
                  />
                </div>
              </div>

              <div className="mt-6">
                {planos.length === 0 ? (
                  <div className="flex min-h-36 flex-col items-center justify-center text-center">
                    <Icon
                      icon="solar:chart-square-linear"
                      className="text-4xl text-default-300"
                    />

                    <p className="mt-3 text-sm text-default-500">
                      Sem dados de distribuição disponíveis.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {planos.map((plano, index) => {
                      const percentual =
                        totalPlanos > 0
                          ? ((plano.total || 0) / totalPlanos) * 100
                          : 0;

                      const cores = [
                        "bg-blue-600",
                        "bg-violet-500",
                        "bg-emerald-500",
                        "bg-amber-500",
                        "bg-rose-500",
                      ];

                      return (
                        <div key={plano._id || index}>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold">
                              {plano._id || "Não especificado"}
                            </span>

                            <div className="flex items-center gap-2">
                              <span className="text-xs text-default-400">
                                {percentual.toFixed(1)}%
                              </span>

                              <span className="text-sm font-black tabular-nums">
                                {formatarNumero(plano.total || 0)}
                              </span>
                            </div>
                          </div>

                          <div className="h-2.5 overflow-hidden rounded-full bg-default-100">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${cores[index % cores.length]}`}
                              style={{
                                width: `${Math.min(percentual, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-default-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-default-500">
                    Total contabilizado na distribuição
                  </span>

                  <span className="font-black tabular-nums">
                    {formatarNumero(totalPlanos)}
                  </span>
                </div>
              </div>
            </Card>

            {/* MODELOS MAIS UTILIZADOS */}

            <Card className="rounded-3xl border border-default-200 bg-white p-5 shadow-sm sm:p-6 dark:bg-[#111a2b]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">
                    Modelos mais utilizados
                  </h2>

                  <p className="mt-1 text-xs text-default-500">
                    Os modelos com maior utilização.
                  </p>
                </div>

                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
                  <Icon
                    icon="solar:layers-bold"
                    className="text-xl"
                  />
                </div>
              </div>

              <div className="mt-6">
                {modelos.length === 0 ? (
                  <div className="flex min-h-36 flex-col items-center justify-center text-center">
                    <Icon
                      icon="solar:documents-linear"
                      className="text-4xl text-default-300"
                    />

                    <p className="mt-3 text-sm text-default-500">
                      Ainda não existem dados de utilização.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {modelos.slice(0, 5).map((modelo, index) => {
                      const percentual =
                        ((modelo.total || 0) / maiorUtilizacao) * 100;

                      return (
                        <div key={modelo._id || index}>
                          <div className="mb-2 flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-default-100 text-xs font-black text-default-500">
                                {index + 1}
                              </div>

                              <span className="truncate text-sm font-semibold">
                                {modelo.nome || modelo._id || "Modelo"}
                              </span>
                            </div>

                            <span className="shrink-0 text-sm font-black text-[#155bb8] dark:text-blue-400">
                              {formatarNumero(modelo.total || 0)}
                            </span>
                          </div>

                          <div className="ml-11 h-2 overflow-hidden rounded-full bg-default-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#155bb8] to-[#5798e8] transition-all duration-500"
                              style={{
                                width: `${Math.min(percentual, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-default-200 pt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onPress={() => router.push("/gestor/modelos")}
                >
                  Gerir modelos
                  <Icon icon="solar:arrow-right-linear" />
                </Button>
              </div>
            </Card>
          </section>

          {/* ==================================
              ACESSOS RÁPIDOS
          ================================== */}

          <section>
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#155bb8]">
                Navegação
              </p>

              <h2 className="mt-1 text-xl font-black tracking-tight">
                Acessos rápidos
              </h2>

              <p className="mt-1 text-sm text-default-500">
                Aceda directamente às principais funcionalidades.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  titulo: "Utilizadores",
                  descricao: "Consultar e gerir contas.",
                  icon: "solar:users-group-rounded-linear",
                  cor: "blue",
                  rota: "/gestor/usuarios",
                },
                {
                  titulo: "Modelos",
                  descricao: "Gerir modelos de currículo.",
                  icon: "solar:layers-linear",
                  cor: "violet",
                  rota: "/gestor/modelos",
                },
                {
                  titulo: "Atendimento",
                  descricao: "Acompanhar pedidos de suporte.",
                  icon: "solar:chat-round-dots-linear",
                  cor: "emerald",
                  rota: "/gestor/atendimento",
                },
                {
                  titulo: "Relatórios",
                  descricao: "Consultar indicadores e dados.",
                  icon: "solar:chart-square-linear",
                  cor: "amber",
                  rota: "/gestor/relatorios",
                },
              ].map((item) => (
                <button
                  key={item.rota}
                  type="button"
                  onClick={() => router.push(item.rota)}
                  className="group flex items-center gap-4 rounded-2xl border border-default-200 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg dark:bg-[#111a2b] dark:hover:border-blue-500/40"
                >
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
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

                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{item.titulo}</p>

                    <p className="mt-1 text-xs leading-5 text-default-500">
                      {item.descricao}
                    </p>
                  </div>

                  <Icon
                    icon="solar:alt-arrow-right-linear"
                    className="shrink-0 text-lg text-default-400 transition-transform group-hover:translate-x-1 group-hover:text-[#155bb8]"
                  />
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ======================================
          NOTA DE ACTUALIZAÇÃO
      ====================================== */}

      {data && !loading && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-default-200 bg-white/70 px-4 py-3 dark:bg-[#111a2b]/70">
          <div className="flex items-center gap-2">
            <Icon
              icon="solar:info-circle-linear"
              className="text-lg text-default-400"
            />

            <p className="text-xs text-default-500">
              Os indicadores são apresentados de acordo com os dados
              disponibilizados pelo servidor.
            </p>
          </div>

          <Chip size="sm" color="success" variant="primary">
            Dados carregados
          </Chip>
        </div>
      )}
    </div>
  );
}
