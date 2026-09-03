/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import { Card, Chip, Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { curriculumApi } from '@/lib/curriculumApi'

interface AdminStats {
  resumo: {
    totalUsuarios: number
    totalClientes: number
    totalGestores: number
    totalCVs: number
    totalDownloads: number
    totalVisualizacoes: number
    planosExpirados: number
    receitaTotal: number
    receitaMes: number
    usoIA: {
      melhoriasTexto: number
      melhoriasFoto: number
      analises: number
      recomendacoes: number
    }
  }

  planosAtivos: Array<{
    _id: string
    total: number
  }>

  modelosMaisUsados: Array<{
    _id: string
    nome: string
    total: number
  }>

  topUsuarios: Array<{
    nomeCompleto: string
    matricula: string
    gamificacao: {
      pontos: number
      nivel: number
    }
  }>

  evolucaoMensal: Array<{
    mes: string
    ano: string
    novosUsuarios: number
  }>
}

export default function AdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuthStore()

  const [stats, setStats] = useState<AdminStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  /**
   * Carregar dados do dashboard
   *
   * Esta função não usa useCallback.
   * Isso evita conflito com o React Compiler.
   */
  const fetchDashboardData = async () => {
    try {
      setIsLoading(true)

      if (!user?.userId) return

      const response = await curriculumApi.getAdminDashboard({
        userId: user.userId,
      })

      setStats(response.data.data as AdminStats)
    } catch (error: any) {
      console.error(
        'Erro ao carregar dashboard:',
        error
      )

      toast.error(
        error?.response?.data?.returnMsg ||
          'Erro ao carregar dados do dashboard'
      )
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Verificar autenticação
   */
  useEffect(() => {
    if (
      !isAuthenticated ||
      user?.tipoUsuario !== 'administrador'
    ) {
      router.push('/login')
    }
  }, [
    isAuthenticated,
    user?.tipoUsuario,
    router
  ])

  /**
   * Carregar dados quando o utilizador estiver autenticado
   *
   * Usamos setTimeout para evitar o aviso
   * do React Compiler sobre atualização
   * síncrona de estado dentro do effect.
   */
  useEffect(() => {
    if (
      !isAuthenticated ||
      user?.tipoUsuario !== 'administrador' ||
      !user?.userId
    ) {
      return
    }

    const timer = setTimeout(() => {
      fetchDashboardData()
    }, 0)

    return () => {
      clearTimeout(timer)
    }

    // A função usa user.userId, mas não precisa
    // ser adicionada como dependência.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isAuthenticated,
    user?.tipoUsuario,
    user?.userId
  ])

  /**
   * Loading
   */
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="w-full max-w-md px-4">
          <div className="mb-3 text-center text-sm text-gray-500">
            Carregando dashboard...
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-primary-500" />
          </div>
        </div>
      </div>
    )
  }

  /**
   * Sem dados
   */
  if (!stats) {
    return (
      <div className="py-12 text-center">
        <Icon
          icon="mdi:alert-circle"
          className="mx-auto text-6xl text-gray-300"
        />

        <p className="mt-4 text-gray-500">
          Nenhum dado disponível
        </p>

        <Button
          onClick={fetchDashboardData}
          className="mt-4 bg-primary-500 text-white"
        >
          Tentar novamente
        </Button>
      </div>
    )
  }

  /**
   * Cards de resumo
   */
  const resumoCards = [
    {
      label: 'Total Usuários',
      value: stats.resumo.totalUsuarios,
      icon: 'mdi:account-group',
      color: 'primary'
    },
    {
      label: 'Total CVs',
      value: stats.resumo.totalCVs,
      icon: 'mdi:file-document-outline',
      color: 'secondary'
    },
    {
      label: 'Downloads',
      value: stats.resumo.totalDownloads,
      icon: 'mdi:download-outline',
      color: 'success'
    },
    {
      label: 'Receita Total',
      value: `${stats.resumo.receitaTotal} MZN`,
      icon: 'mdi:currency-usd',
      color: 'warning'
    },
    {
      label: 'Receita do Mês',
      value: `${stats.resumo.receitaMes} MZN`,
      icon: 'mdi:calendar-month',
      color: 'danger'
    },
    {
      label: 'Planos Expirados',
      value: stats.resumo.planosExpirados,
      icon: 'mdi:alert-outline',
      color: 'danger'
    }
  ]

  /**
   * Maior valor da evolução mensal
   */
  const maiorEvolucao =
    stats.evolucaoMensal.length > 0
      ? Math.max(
          ...stats.evolucaoMensal.map(
            (item) => item.novosUsuarios
          )
        )
      : 1

  return (
    <div className="mx-auto max-w-7xl p-4 md:p-8">

      {/* =====================================
          CABEÇALHO
          ===================================== */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">

        <div>
          <h1 className="text-2xl font-bold md:text-3xl">
            Dashboard Administrativo
          </h1>

          <p className="text-gray-500">
            Visão geral completa do sistema
          </p>
        </div>

        <Button
          onClick={fetchDashboardData}
          className="bg-primary-500 text-white"
        >
          <Icon icon="mdi:refresh" />

          Atualizar
        </Button>
      </div>

      {/* =====================================
          RESUMO
          ===================================== */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">

        {resumoCards.map((card) => (

          <Card
            key={card.label}
            className="border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80"
          >

            <div className="p-4 text-center">

              <div
                className={`mx-auto mb-2 inline-flex rounded-xl p-2 ${
                  card.color === 'primary'
                    ? 'bg-primary-100 dark:bg-primary-900/30'
                    : card.color === 'secondary'
                      ? 'bg-secondary-100 dark:bg-secondary-900/30'
                      : card.color === 'success'
                        ? 'bg-success-100 dark:bg-success-900/30'
                        : card.color === 'warning'
                          ? 'bg-warning-100 dark:bg-warning-900/30'
                          : 'bg-danger-100 dark:bg-danger-900/30'
                }`}
              >

                <Icon
                  icon={card.icon}
                  className={`text-2xl ${
                    card.color === 'primary'
                      ? 'text-primary-600'
                      : card.color === 'secondary'
                        ? 'text-secondary-600'
                        : card.color === 'success'
                          ? 'text-success-600'
                          : card.color === 'warning'
                            ? 'text-warning-600'
                            : 'text-danger-600'
                  }`}
                />

              </div>

              <p className="text-xl font-bold">
                {card.value}
              </p>

              <p className="text-xs text-gray-500">
                {card.label}
              </p>

            </div>

          </Card>

        ))}

      </div>

      {/* =====================================
          USO DE IA
          ===================================== */}
      <Card className="mb-8 border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">

        <Card.Header>
          <h2 className="flex items-center gap-2 text-lg font-semibold">

            <Icon
              icon="mdi:brain"
              className="text-primary-500"
            />

            Uso da Inteligência Artificial

          </h2>
        </Card.Header>

        <div className="p-4">

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            <div className="rounded-xl bg-primary-50 p-4 text-center dark:bg-primary-900/20">

              <p className="text-2xl font-bold text-primary-600">
                {stats.resumo.usoIA.melhoriasTexto}
              </p>

              <p className="text-sm text-gray-500">
                Melhorias de Texto
              </p>

            </div>

            <div className="rounded-xl bg-secondary-50 p-4 text-center dark:bg-secondary-900/20">

              <p className="text-2xl font-bold text-secondary-600">
                {stats.resumo.usoIA.melhoriasFoto}
              </p>

              <p className="text-sm text-gray-500">
                Melhorias de Foto
              </p>

            </div>

            <div className="rounded-xl bg-success-50 p-4 text-center dark:bg-success-900/20">

              <p className="text-2xl font-bold text-success-600">
                {stats.resumo.usoIA.analises}
              </p>

              <p className="text-sm text-gray-500">
                Análises Realizadas
              </p>

            </div>

            <div className="rounded-xl bg-warning-50 p-4 text-center dark:bg-warning-900/20">

              <p className="text-2xl font-bold text-warning-600">
                {stats.resumo.usoIA.recomendacoes}
              </p>

              <p className="text-sm text-gray-500">
                Recomendações
              </p>

            </div>

          </div>

        </div>

      </Card>

      {/* =====================================
          QUADROS
          ===================================== */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

        {/* =====================================
            PLANOS
            ===================================== */}
        <Card className="border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">

          <Card.Header>
            <h3 className="text-lg font-semibold">
              Distribuição de Planos
            </h3>
          </Card.Header>

          <div className="p-4">

            <div className="space-y-4">

              {stats.planosAtivos.length === 0 ? (

                <p className="text-sm text-gray-500">
                  Nenhum plano encontrado.
                </p>

              ) : (

                stats.planosAtivos.map((plano) => {

                  const percentual =
                    (
                      plano.total /
                      Math.max(
                        stats.resumo.totalUsuarios,
                        1
                      )
                    ) * 100

                  return (

                    <div
                      key={plano._id}
                      className="flex items-center justify-between gap-4"
                    >

                      <span className="capitalize">
                        {plano._id}
                      </span>

                      <div className="flex items-center gap-4">

                        <div className="h-2 w-[120px] overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700 sm:w-[200px]">

                          <div
                            className={`h-full rounded-full ${
                              plano._id === 'premium'
                                ? 'bg-secondary-500'
                                : 'bg-primary-500'
                            }`}
                            style={{
                              width: `${Math.min(
                                percentual,
                                100
                              )}%`
                            }}
                          />

                        </div>

                        <span className="min-w-[30px] text-right text-sm font-semibold">
                          {plano.total}
                        </span>

                      </div>

                    </div>

                  )
                })

              )}

            </div>

          </div>

        </Card>

        {/* =====================================
            MODELOS MAIS USADOS
            ===================================== */}
        <Card className="border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">

          <Card.Header>
            <h3 className="text-lg font-semibold">
              Modelos Mais Usados
            </h3>
          </Card.Header>

          <div className="p-4">

            <div className="space-y-3">

              {stats.modelosMaisUsados.length === 0 ? (

                <p className="text-sm text-gray-500">
                  Nenhum modelo encontrado.
                </p>

              ) : (

                stats.modelosMaisUsados
                  .slice(0, 5)
                  .map((modelo) => (

                    <div
                      key={modelo._id}
                      className="flex items-center justify-between gap-4"
                    >

                      <span>
                        {modelo.nome || modelo._id}
                      </span>

                      <Chip
                        size="sm"
                        variant="soft"
                      >
                        {modelo.total} usos
                      </Chip>

                    </div>

                  ))

              )}

            </div>

          </div>

        </Card>

        {/* =====================================
            TOP USUÁRIOS
            ===================================== */}
        <Card className="border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">

          <Card.Header>
            <h3 className="text-lg font-semibold">
              Top Usuários
            </h3>
          </Card.Header>

          <div className="p-4">

            <div className="space-y-3">

              {stats.topUsuarios.length === 0 ? (

                <p className="text-sm text-gray-500">
                  Nenhum usuário encontrado.
                </p>

              ) : (

                stats.topUsuarios.map(
                  (usuario, index) => (

                    <div
                      key={usuario.matricula}
                      className="flex items-center justify-between gap-4"
                    >

                      <div className="flex min-w-0 items-center gap-2">

                        <span className="text-sm font-bold text-gray-400">
                          #{index + 1}
                        </span>

                        <span className="truncate">
                          {usuario.nomeCompleto}
                        </span>

                        <Chip
                          size="sm"
                          variant="soft"
                        >
                          Nv. {usuario.gamificacao.nivel}
                        </Chip>

                      </div>

                      <span className="whitespace-nowrap font-semibold">
                        {usuario.gamificacao.pontos} pts
                      </span>

                    </div>

                  )
                )

              )}

            </div>

          </div>

        </Card>

        {/* =====================================
            EVOLUÇÃO MENSAL
            ===================================== */}
        <Card className="border border-gray-200/50 bg-white/80 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">

          <Card.Header>
            <h3 className="text-lg font-semibold">
              Evolução de Usuários
            </h3>
          </Card.Header>

          <div className="p-4">

            {stats.evolucaoMensal.length === 0 ? (

              <div className="flex h-[200px] items-center justify-center">

                <p className="text-sm text-gray-500">
                  Nenhum dado de evolução disponível.
                </p>

              </div>

            ) : (

              <div className="flex h-[200px] items-end gap-2 overflow-x-auto">

                {stats.evolucaoMensal.map(
                  (item) => {

                    const altura =
                      (
                        item.novosUsuarios /
                        Math.max(
                          maiorEvolucao,
                          1
                        )
                      ) * 180

                    return (

                      <div
                        key={`${item.mes}-${item.ano}`}
                        className="flex min-w-[40px] flex-1 flex-col items-center gap-1"
                      >

                        <div
                          className="w-full min-w-[20px] rounded-t bg-primary-500 transition-all duration-500 hover:bg-primary-600"
                          style={{
                            height: `${Math.max(
                              altura || 10,
                              10
                            )}px`
                          }}
                          title={`${item.novosUsuarios} novos usuários`}
                        />

                        <span className="text-xs text-gray-500">
                          {item.mes}/
                          {item.ano.slice(-2)}
                        </span>

                        <span className="text-xs font-semibold">
                          {item.novosUsuarios}
                        </span>

                      </div>

                    )
                  }
                )}

              </div>

            )}

          </div>

        </Card>

      </div>

    </div>
  )
}