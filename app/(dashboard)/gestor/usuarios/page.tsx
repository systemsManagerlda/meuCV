
"use client";

import { useEffect, useState } from "react";
import { Card, Input, Button, Chip, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/authStore";
import { curriculumApi } from "@/lib/curriculumApi";
import toast from "react-hot-toast";

// ==========================================
// INTERFACES
// ==========================================

interface PlanoUtilizador {
  tipo?: string;
  valor?: number;
  moeda?: string;
  status?: string;
  dataInicio?: string;
  dataExpiracao?: string;
  downloadsPermitidos?: number;
  downloadsUtilizados?: number;
  downloadsRestantes?: number;
  curriculosPermitidos?: number;
  curriculosUtilizados?: number;
  periodoCobranca?: string;
  caracteristicasEspeciais?: string[];
  cuponsAplicados?: string[];
  renovacaoAutomatica?: boolean;
}

interface Utilizador {
  userId?: string;
  nomeCompleto?: string;
  matricula?: string;
  email?: string;
  contato?: {
    email?: string;
    telefone?: string;
    telemovel?: string;
  };
  ativo?: boolean;
  tipoUsuario?: string;
  createdAt?: string;
  plano?: PlanoUtilizador | string | null;
}

interface RespostaUtilizadores {
  list?: Utilizador[];
  total?: number;
  totalUsuarios?: number;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function GestorUsuarios() {
  const { user } = useAuthStore();

  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Utilizador[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  // ==========================================
  // FORMATAR NÚMEROS
  // ==========================================

  const formatarNumero = (valor?: number) => {
    return new Intl.NumberFormat("pt-MZ").format(
      Number(valor) || 0
    );
  };

  // ==========================================
  // FORMATAR INICIAIS
  // ==========================================

  const obterIniciais = (nome?: string) => {
    if (!nome) return "U";

    return nome
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((parte) => parte.charAt(0).toUpperCase())
      .join("");
  };

  // ==========================================
  // FORMATAR DATA
  // ==========================================

  const formatarData = (valor?: string) => {
    if (!valor) return "Não disponível";

    const data = new Date(valor);

    if (Number.isNaN(data.getTime())) {
      return "Não disponível";
    }

    return new Intl.DateTimeFormat("pt-MZ", {
      dateStyle: "medium",
    }).format(data);
  };

  // ==========================================
  // FORMATAR PLANO
  // ==========================================

  const formatarPlano = (
    plano?: PlanoUtilizador | string | null
  ) => {
    if (!plano) return "Sem plano";

    if (typeof plano === "string") {
      return plano.replace(/_/g, " ");
    }

    return plano.tipo
      ? plano.tipo.replace(/_/g, " ")
      : "Plano não identificado";
  };

  // ==========================================
  // FORMATAR ESTADO DO PLANO
  // ==========================================

  const formatarEstadoPlano = (
    status?: string
  ) => {
    if (!status) return "Não especificado";

    const estados: Record<string, string> = {
      ativo: "Activo",
      ativa: "Activa",
      active: "Activo",
      inativo: "Inactivo",
      inactive: "Inactivo",
      expirado: "Expirado",
      expired: "Expirado",
      pendente: "Pendente",
      pending: "Pendente",
      cancelado: "Cancelado",
      cancelled: "Cancelado",
    };

    return estados[status.toLowerCase()] || status;
  };

  // ==========================================
  // CARREGAR UTILIZADORES
  // ==========================================

  const carregarUtilizadores = async (
    pesquisa = q,
    actualizacao = false
  ) => {
    if (!user?.userId) return;

    try {
      if (actualizacao) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await curriculumApi.getUsers({
        tipoUsuario: "cliente",
        curPage: 1,
        pageSize: 100,
        nome: pesquisa.trim(),
      });

      const resultado =
        response.data.data as RespostaUtilizadores;

      const lista = resultado?.list || [];

      setRows(lista);

      setTotal(
        resultado?.total ??
        resultado?.totalUsuarios ??
        lista.length
      );
    } catch (err: unknown) {
      console.error(
        "Erro ao carregar utilizadores:",
        err
      );

      const mensagem =
        (err as {
          response?: {
            data?: {
              returnMsg?: string;
            };
          };
        })?.response?.data?.returnMsg ||
        "Não foi possível carregar os utilizadores.";

      setError(mensagem);
      toast.error(mensagem);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ==========================================
  // PESQUISA COM DEBOUNCE
  // ==========================================

  useEffect(() => {
    if (!user?.userId) return;

    let activo = true;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await curriculumApi.getUsers({
          tipoUsuario: "cliente",
          curPage: 1,
          pageSize: 100,
          nome: q.trim(),
        });

        if (!activo) return;

        const resultado =
          response.data.data as RespostaUtilizadores;

        const lista = resultado?.list || [];

        setRows(lista);

        setTotal(
          resultado?.total ??
          resultado?.totalUsuarios ??
          lista.length
        );
      } catch (err: unknown) {
        if (!activo) return;

        console.error(
          "Erro ao pesquisar utilizadores:",
          err
        );

        const mensagem =
          (err as {
            response?: {
              data?: {
                returnMsg?: string;
              };
            };
          })?.response?.data?.returnMsg ||
          "Erro ao carregar utilizadores.";

        setError(mensagem);
        toast.error(mensagem);
      } finally {
        if (activo) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      activo = false;
      clearTimeout(timer);
    };
  }, [user?.userId, q]);

  // ==========================================
  // CONSULTAR DETALHES
  // ==========================================

  const consultarDetalhes = async (
    utilizador: Utilizador
  ) => {
    if (!utilizador.userId) {
      toast.error(
        "Identificador do utilizador não encontrado."
      );
      return;
    }

    try {
      const response =
        await curriculumApi.getUserDetail({
          userId: utilizador.userId,
        });

      if (response.data?.data) {
        console.log(
          "Detalhes do utilizador:",
          response.data.data
        );

        toast.success(
          "Detalhes do utilizador consultados."
        );
      } else {
        toast.error(
          "Não foram encontrados detalhes."
        );
      }
    } catch (err: unknown) {
      console.error(
        "Erro ao consultar detalhes:",
        err
      );

      const mensagem =
        (err as {
          response?: {
            data?: {
              returnMsg?: string;
            };
          };
        })?.response?.data?.returnMsg ||
        "Erro ao consultar detalhes do utilizador.";

      toast.error(mensagem);
    }
  };

  // ==========================================
  // INDICADORES
  // ==========================================

  const ativos = rows.filter(
    (utilizador) => utilizador.ativo !== false
  ).length;

  const inativos = rows.filter(
    (utilizador) => utilizador.ativo === false
  ).length;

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
            Gestão
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Utilizadores
          </h1>

          <p className="mt-2 text-sm text-default-500">
            Consulte e acompanhe os utilizadores registados na plataforma.
          </p>
        </div>

        <Button
          variant="secondary"
          isDisabled={refreshing || loading}
          onPress={() => {
            void carregarUtilizadores(q, true);
          }}
        >
          <Icon
            icon="solar:refresh-linear"
            className={`text-lg ${
              refreshing ? "animate-spin" : ""
            }`}
          />

          {refreshing
            ? "A actualizar..."
            : "Actualizar"}
        </Button>
      </section>

      {/* ======================================
          INDICADORES
      ====================================== */}

      <section className="grid gap-4 sm:grid-cols-3">

        {/* TOTAL */}

        <Card className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm dark:bg-[#111a2b]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-default-500">
                Total de utilizadores
              </p>

              <p className="mt-3 text-3xl font-black">
                {formatarNumero(total)}
              </p>

              <p className="mt-1 text-xs text-default-400">
                Registos encontrados
              </p>
            </div>

            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
              <Icon
                icon="solar:users-group-rounded-bold"
                className="text-2xl"
              />
            </div>
          </div>
        </Card>

        {/* ACTIVOS */}

        <Card className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm dark:bg-[#111a2b]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-default-500">
                Contas activas
              </p>

              <p className="mt-3 text-3xl font-black">
                {formatarNumero(ativos)}
              </p>

              <p className="mt-1 text-xs text-default-400">
                Contas disponíveis
              </p>
            </div>

            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Icon
                icon="solar:user-check-rounded-bold"
                className="text-2xl"
              />
            </div>
          </div>
        </Card>

        {/* INACTIVOS */}

        <Card className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm dark:bg-[#111a2b]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-default-500">
                Contas inactivas
              </p>

              <p className="mt-3 text-3xl font-black">
                {formatarNumero(inativos)}
              </p>

              <p className="mt-1 text-xs text-default-400">
                Contas desactivadas
              </p>
            </div>

            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400">
              <Icon
                icon="solar:user-block-rounded-bold"
                className="text-2xl"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* ======================================
          LISTA DE UTILIZADORES
      ====================================== */}

      <Card className="overflow-hidden rounded-3xl border border-default-200 bg-white shadow-sm dark:bg-[#111a2b]">

        {/* CABEÇALHO */}

        <div className="flex flex-col gap-4 border-b border-default-200 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h2 className="text-lg font-black">
              Lista de utilizadores
            </h2>

            <p className="mt-1 text-sm text-default-500">
              Consulte os dados e o estado das contas.
            </p>
          </div>

          {/* PESQUISA */}

          <div className="relative w-full lg:max-w-sm">
            <Icon
              icon="solar:magnifer-linear"
              className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-xl text-default-400"
            />

            <Input
              aria-label="Pesquisar utilizadores"
              placeholder="Pesquisar por nome..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full"
            />

            {q && (
              <button
                type="button"
                aria-label="Limpar pesquisa"
                onClick={() => setQ("")}
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-default-400 transition-colors hover:text-default-700"
              >
                <Icon
                  icon="solar:close-circle-linear"
                  className="text-lg"
                />
              </button>
            )}
          </div>
        </div>

        {/* RESULTADOS */}

        <div className="p-4 sm:p-6">

          {loading ? (
            <div className="flex min-h-56 flex-col items-center justify-center gap-3">
              <Spinner color="accent" />

              <p className="text-sm text-default-500">
                A carregar utilizadores...
              </p>
            </div>
          ) : error && rows.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center gap-4 text-center">
              <div className="rounded-full bg-danger-50 p-5 text-danger">
                <Icon
                  icon="solar:danger-circle-linear"
                  className="text-4xl"
                />
              </div>

              <div>
                <h3 className="font-bold">
                  Não foi possível carregar os utilizadores
                </h3>

                <p className="mt-2 text-sm text-default-500">
                  {error}
                </p>
              </div>

              <Button
                variant="secondary"
                onPress={() => {
                  void carregarUtilizadores(q);
                }}
              >
                <Icon icon="solar:refresh-linear" />
                Tentar novamente
              </Button>
            </div>
          ) : rows.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <div className="rounded-full bg-default-100 p-5">
                <Icon
                  icon="solar:users-group-rounded-linear"
                  className="text-4xl text-default-400"
                />
              </div>

              <h3 className="mt-4 font-bold">
                Nenhum utilizador encontrado
              </h3>

              <p className="mt-2 text-sm text-default-500">
                {q
                  ? "Não existem resultados para esta pesquisa."
                  : "Ainda não existem utilizadores registados."}
              </p>

              {q && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-3"
                  onPress={() => setQ("")}
                >
                  Limpar pesquisa
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3">

              {/* CONTAGEM */}

              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-default-500">
                  A apresentar{" "}
                  <strong className="text-default-700 dark:text-default-300">
                    {rows.length}
                  </strong>{" "}
                  utilizador(es) nesta página.
                </p>

                {q && (
                  <Chip size="sm" color="accent" variant="primary">
                    Pesquisa: {q}
                  </Chip>
                )}
              </div>

              {/* LISTA */}

              {rows.map((utilizador, index) => {
                const nome =
                  utilizador.nomeCompleto || "Sem nome";

                const email =
                  utilizador.contato?.email ||
                  utilizador.email ||
                  "Sem email";

                const telefone =
                  utilizador.contato?.telefone ||
                  utilizador.contato?.telemovel;

                const activo =
                  utilizador.ativo !== false;

                const plano =
                  utilizador.plano &&
                  typeof utilizador.plano === "object"
                    ? utilizador.plano
                    : null;

                return (
                  <div
                    key={utilizador.userId || index}
                    className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 text-gray-900 transition-all duration-200 hover:border-blue-200 hover:shadow-md hover:shadow-blue-900/5 sm:flex-row sm:items-center dark:border-gray-700 dark:bg-[#172438] dark:text-white dark:hover:border-blue-500/40"
                  >

                    {/* AVATAR */}

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 text-sm font-black text-blue-700 dark:from-blue-500/20 dark:to-blue-500/5 dark:text-blue-400">
                        {obterIniciais(nome)}
                      </div>

                      <div className="min-w-0 sm:hidden">
                        <p className="truncate font-bold text-blue-900 ">
                          {nome}
                        </p>

                        <p className="truncate text-xs text-default-500">
                          {email}
                        </p>
                      </div>
                    </div>

                    {/* INFORMAÇÕES */}

                    <div className="min-w-0 flex-1">
                      <p className="hidden truncate font-bold text-blue-900 sm:block">
                        {nome}
                      </p>

                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300">
                        <span className="flex items-center gap-1.5">
                          <Icon
                            icon="solar:letter-linear"
                            className="text-base"
                          />

                          <span className="truncate">
                            {email}
                          </span>
                        </span>

                        {telefone && (
                          <span className="flex items-center gap-1.5">
                            <Icon
                              icon="solar:phone-linear"
                              className="text-base"
                            />

                            {telefone}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-2">

                        {utilizador.matricula && (
                          <span className="rounded-md bg-default-100 px-2 py-1 text-[10px] font-semibold text-emerald-700">
                            {utilizador.matricula}
                          </span>
                        )}

                        {utilizador.plano && (
                          <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                            {formatarPlano(utilizador.plano)}
                          </span>
                        )}

                        {plano?.status && (
                          <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                            {formatarEstadoPlano(plano.status)}
                          </span>
                        )}

                        {plano &&
                          typeof plano.downloadsRestantes === "number" && (
                            <span className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-400">
                              {formatarNumero(
                                plano.downloadsRestantes
                              )}{" "}
                              downloads restantes
                            </span>
                          )}

                        {utilizador.createdAt && (
                          <span className="text-[10px] text-default-400">
                            Registado em{" "}
                            {formatarData(utilizador.createdAt)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* ESTADO E DETALHES */}

                    <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                      <Chip
                        size="sm"
                        color={activo ? "success" : "danger"}
                        variant="primary"
                      >
                        {activo ? "Activo" : "Inactivo"}
                      </Chip>

                      <Button
                        size="sm"
                        variant="secondary"
                        onPress={() => {
                          void consultarDetalhes(utilizador);
                        }}
                      >
                        <Icon
                          icon="solar:eye-linear"
                          className="text-lg"
                        />

                        Detalhes
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* RODAPÉ */}

        {!loading && rows.length > 0 && (
          <div className="flex flex-col justify-between gap-2 border-t border-default-200 px-5 py-4 text-xs text-default-500 sm:flex-row sm:items-center sm:px-6">
            <span>
              Total de utilizadores encontrados:{" "}
              <strong className="text-default-700 dark:text-default-300">
                {formatarNumero(total)}
              </strong>
            </span>

            <span>
              A mostrar até 100 utilizadores.
            </span>
          </div>
        )}
      </Card>
    </div>
  );
}
