/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/preserve-manual-memoization */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, Button, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/authStore";
import { curriculumApi } from "@/lib/curriculumApi";

interface Notificacao {
  _id?: string;
  notificacaoId?: string;
  titulo?: string;
  mensagem?: string;
  descricao?: string;
  tipo?: string;
  categoria?: string;
  lida?: boolean;
  isRead?: boolean;
  createdAt?: string;
  data?: string;
  destinatario?: string;
}

interface DadosNotificacoes {
  total?: number;
  notificacoesNaoLidas?: number;
  list?: Notificacao[];
  limit?: number;
  offset?: number;
}

const formatarData = (valor?: string) => {
  if (!valor) return "Data não disponível";

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) return "Data inválida";

  return new Intl.DateTimeFormat("pt-MZ", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(data);
};

const obterTipo = (tipo?: string) => {
  const valor = (tipo || "geral").toLowerCase();

  if (valor.includes("pagamento")) return "Pagamento";
  if (valor.includes("utilizador")) return "Utilizador";
  if (valor.includes("sistema")) return "Sistema";
  if (valor.includes("plano")) return "Plano";

  return valor.charAt(0).toUpperCase() + valor.slice(1);
};

export default function AdminNotificacoes() {
  const { user } = useAuthStore();

  const [data, setData] = useState<DadosNotificacoes | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const carregarNotificacoes = useCallback(async () => {
    if (!user?.userId) {
      setLoading(false);
      return;
    }

    try {
      setRefreshing(true);
      setError("");

      const response = await curriculumApi.getNotifications({
        userId: user.userId,
        limit: 50,
        offset: 0,
      });

      const resultado = response.data.data as DadosNotificacoes;
      setData(resultado);
    } catch (err) {
      console.error("Erro ao carregar notificações:", err);
      setError("Não foi possível carregar as notificações.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userId]);

  useEffect(() => {
    void carregarNotificacoes();
  }, [carregarNotificacoes]);

  const notificacoes = data?.list || [];
  const total = data?.total ?? notificacoes.length;
  const naoLidas = data?.notificacoesNaoLidas ?? 0;
  const lidas = Math.max(total - naoLidas, 0);

  return (
    <div className="space-y-7 pb-10">
      {/* Cabeçalho */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">
            Sistema
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Notificações
          </h1>

          <p className="mt-2 text-sm text-default-500">
            Consulte e acompanhe as notificações do sistema.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            void carregarNotificacoes();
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

      {/* Indicadores */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="rounded-2xl border border-default-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-default-500">
                Total de notificações
              </p>
              <h2 className="mt-2 text-3xl font-black">
                {loading ? "—" : total}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <Icon icon="solar:bell-bold" className="text-2xl" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-default-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-default-500">
                Não lidas
              </p>
              <h2 className="mt-2 text-3xl font-black">
                {loading ? "—" : naoLidas}
              </h2>
            </div>

            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <Icon icon="solar:bell-unread-bold" className="text-2xl" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-default-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-default-500">
                Lidas
              </p>
              <h2 className="mt-2 text-3xl font-black">
                {loading ? "—" : lidas}
              </h2>
            </div>

            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <Icon icon="solar:check-read-bold" className="text-2xl" />
            </div>
          </div>
        </Card>
      </div>

      {/* Lista de notificações */}
      <Card className="overflow-hidden rounded-3xl border border-default-200 shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-default-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">Lista de notificações</h2>
            <p className="text-sm text-default-500">
              Notificações mais recentes do sistema.
            </p>
          </div>

          <span className="text-sm text-default-500">
            {notificacoes.length} registo(s)
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-52 flex-col items-center justify-center gap-3">
            <Spinner color="accent" />
            <p className="text-sm text-default-500">
              A carregar notificações...
            </p>
          </div>
        ) : error ? (
          <div className="flex min-h-52 flex-col items-center justify-center gap-3 p-6 text-center">
            <Icon
              icon="solar:danger-circle-linear"
              className="text-4xl text-danger"
            />
            <p className="font-semibold">{error}</p>
            <Button
              variant="secondary"
              onClick={() => void carregarNotificacoes()}
            >
              Tentar novamente
            </Button>
          </div>
        ) : notificacoes.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="rounded-full bg-default-100 p-5">
              <Icon
                icon="solar:bell-off-linear"
                className="text-4xl text-default-400"
              />
            </div>

            <h3 className="text-lg font-bold">
              Nenhuma notificação encontrada
            </h3>

            <p className="max-w-md text-sm text-default-500">
              Ainda não existem notificações disponíveis para apresentar.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-default-200">
            {notificacoes.map((notificacao, index) => {
              const identificador =
                notificacao.notificacaoId ||
                notificacao._id ||
                String(index);

              const lida =
                notificacao.lida === true ||
                notificacao.isRead === true;

              return (
                <div
                  key={identificador}
                  className="flex gap-4 p-5 transition-colors hover:bg-default-50"
                >
                  <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Icon
                      icon="solar:bell-linear"
                      className="text-xl"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold">
                        {notificacao.titulo || "Notificação"}
                      </h3>

                      <span className="rounded-full bg-default-100 px-2.5 py-1 text-xs font-semibold text-default-600">
                        {obterTipo(
                          notificacao.tipo || notificacao.categoria
                        )}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          lida
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {lida ? "Lida" : "Não lida"}
                      </span>
                    </div>

                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-default-600">
                      {notificacao.mensagem ||
                        notificacao.descricao ||
                        "Sem descrição disponível."}
                    </p>

                    <p className="mt-3 text-xs text-default-400">
                      {formatarData(
                        notificacao.createdAt || notificacao.data
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
