/* eslint-disable react-hooks/preserve-manual-memoization */

"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, Button, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/authStore";
import { curriculumApi } from "@/lib/curriculumApi";
import toast from "react-hot-toast";

interface Pagamento {
  _id?: string;
  transacaoId?: string;
  referencia?: string;
  nomeCompleto?: string;
  nome?: string;
  email?: string;
  telefone?: string;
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
  dataPagamento?: string;
}

type DadosPagamento = Pagamento[] | {
  list?: Pagamento[];
  pagamentos?: Pagamento[];
  total?: number;
  totalPendente?: number;
  totalValor?: number;
};

const formatarValor = (valor: number) =>
  new Intl.NumberFormat("pt-MZ", {
    style: "currency",
    currency: "MZN",
    maximumFractionDigits: 2,
  }).format(valor);

const formatarData = (valor?: string) => {
  if (!valor) return "Data não disponível";

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) return "Data inválida";

  return new Intl.DateTimeFormat("pt-MZ", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(data);
};

const obterValor = (pagamento: Pagamento) =>
  Number(
    pagamento.valor ??
    pagamento.montante ??
    pagamento.total ??
    0
  );

const obterNome = (pagamento: Pagamento) =>
  pagamento.nomeCompleto ||
  pagamento.nome ||
  "Cliente não identificado";

const obterReferencia = (pagamento: Pagamento) =>
  pagamento.referencia ||
  pagamento.transacaoId ||
  pagamento._id ||
  "Sem referência";

export default function AdminPagamentos() {
  const { user } = useAuthStore();

  const [data, setData] = useState<DadosPagamento | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const carregarPagamentos = useCallback(async () => {
    if (!user?.userId) {
      setLoading(false);
      return;
    }

    try {
      setRefreshing(true);

      const response = await curriculumApi.getPendingPayments({
        userId: user.userId,
      });

      setData(response.data.data as DadosPagamento);
    } catch (error: unknown) {
      console.error("Erro ao carregar pagamentos:", error);

      const mensagem =
        (error as {
          response?: {
            data?: {
              returnMsg?: string;
            };
          };
        })?.response?.data?.returnMsg ||
        "Erro ao carregar pagamentos.";

      toast.error(mensagem);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void carregarPagamentos();
  }, [carregarPagamentos]);

  const pagamentos: Pagamento[] = Array.isArray(data)
    ? data
    : data?.list || data?.pagamentos || [];

  const totalPagamentos =
    !Array.isArray(data) && data?.total !== undefined
      ? data.total
      : pagamentos.length;

  const valorPendente = pagamentos.reduce(
    (total, pagamento) => total + obterValor(pagamento),
    0
  );

  const valorMedio =
    pagamentos.length > 0
      ? valorPendente / pagamentos.length
      : 0;

  return (
    <div className="space-y-7 pb-10">
      {/* Cabeçalho */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">
            Financeiro
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Pagamentos pendentes
          </h1>

          <p className="mt-2 text-sm text-default-500">
            Gestão e acompanhamento dos pagamentos por confirmar.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => {
            void carregarPagamentos();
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
                Pagamentos pendentes
              </p>
              <h2 className="mt-2 text-3xl font-black">
                {loading ? "—" : totalPagamentos}
              </h2>
            </div>

            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <Icon icon="solar:wallet-money-bold" className="text-2xl" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-default-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-default-500">
                Valor total pendente
              </p>
              <h2 className="mt-2 text-2xl font-black">
                {loading ? "—" : formatarValor(valorPendente)}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <Icon icon="solar:hand-money-bold" className="text-2xl" />
            </div>
          </div>
        </Card>

        <Card className="rounded-2xl border border-default-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-default-500">
                Média por pagamento
              </p>
              <h2 className="mt-2 text-2xl font-black">
                {loading ? "—" : formatarValor(valorMedio)}
              </h2>
            </div>

            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              <Icon icon="solar:chart-square-bold" className="text-2xl" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabela */}
      <Card className="overflow-hidden rounded-3xl border border-default-200 shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-default-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">
              Fila de pagamentos
            </h2>
            <p className="text-sm text-default-500">
              Pagamentos aguardando confirmação.
            </p>
          </div>

          <span className="text-sm text-default-500">
            {pagamentos.length} registo(s)
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-52 flex-col items-center justify-center gap-3">
            <Spinner color="accent" />
            <p className="text-sm text-default-500">
              A carregar pagamentos...
            </p>
          </div>
        ) : pagamentos.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="rounded-full bg-default-100 p-5">
              <Icon
                icon="solar:wallet-check-linear"
                className="text-4xl text-default-400"
              />
            </div>

            <h3 className="text-lg font-bold">
              Nenhum pagamento pendente
            </h3>

            <p className="max-w-md text-sm text-default-500">
              Não existem pagamentos aguardando confirmação neste momento.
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
                {pagamentos.map((pagamento, index) => (
                  <tr
                    key={
                      pagamento.transacaoId ||
                      pagamento._id ||
                      index
                    }
                    className="transition-colors hover:bg-default-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold">
                        {obterNome(pagamento)}
                      </p>
                      <p className="mt-1 text-xs text-default-500">
                        {pagamento.email || "Sem email"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-mono text-xs">
                        {obterReferencia(pagamento)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {pagamento.plano ||
                        pagamento.tipoPlano ||
                        "Não especificado"}
                    </td>

                    <td className="px-5 py-4">
                      {pagamento.formaPagamento ||
                        pagamento.metodoPagamento ||
                        "Não especificado"}
                    </td>

                    <td className="px-5 py-4 text-default-500">
                      {formatarData(
                        pagamento.createdAt ||
                        pagamento.dataPagamento ||
                        pagamento.data
                      )}
                    </td>

                    <td className="px-5 py-4 text-right font-bold tabular-nums">
                      {formatarValor(obterValor(pagamento))}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
                        <Icon
                          icon="solar:clock-circle-bold"
                          className="text-sm"
                        />
                        {pagamento.status ||
                          pagamento.estado ||
                          "Pendente"}
                      </span>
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
