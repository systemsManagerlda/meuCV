/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Card,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Chip,
} from '@heroui/react'
import { Icon } from '@iconify/react'
import { useCurriculumStore } from '@/store/curriculumStore'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'
import { curriculumApi } from '@/lib/curriculumApi'

export default function MeusCVsPage() {
  const router = useRouter()

  const { user } = useAuthStore()

  const {
    curriculos,
    fetchCurriculos,
    registerDownload,
    isLoading,
  } = useCurriculumStore()

  const [searchTerm, setSearchTerm] = useState('')

  // ==========================================
  // CARREGAR CURRÍCULOS
  // ==========================================

  useEffect(() => {
    fetchCurriculos()
  }, [fetchCurriculos])

  // ==========================================
  // FILTRAR CURRÍCULOS
  // ==========================================

  const filteredCVs = curriculos.filter((cv: any) => {
    const titulo = cv.titulo || ''
    const modeloNome = cv.modeloNome || ''

    return (
      titulo
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      modeloNome
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  })

  // ==========================================
  // DOWNLOAD
  // ==========================================

  const handleDownload = async (
    curriculoId: string
  ) => {
    try {
      const result =
        await registerDownload(curriculoId)

      toast.success(
        `Download registrado! Restam ${result?.downloadRestantes ?? '—'} downloads`
      )

    } catch (error: any) {
      toast.error(
        error?.message ||
          'Erro ao realizar download'
      )
    }
  }

  // ==========================================
  // STATUS
  // ==========================================

  const getStatusClass = (
    status: string
  ) => {
    switch (status) {
      case 'completo':
        return 'bg-success-100 text-success-700'

      case 'revisao':
        return 'bg-warning-100 text-warning-700'

      case 'publicado':
        return 'bg-primary-100 text-primary-700'

      case 'arquivado':
        return 'bg-danger-100 text-danger-700'

      case 'rascunho':
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusText = (
    status: string
  ) => {
    const texts: Record<
      string,
      string
    > = {
      rascunho: 'Rascunho',
      completo: 'Completo',
      revisao: 'Em Revisão',
      publicado: 'Publicado',
      arquivado: 'Arquivado',
    }

    return texts[status] || status
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl p-4 md:p-8">

        <div className="mb-6">
          <h1 className="text-2xl font-bold md:text-3xl">
            Meus Currículos
          </h1>

          <p className="text-gray-500">
            Gerencie todos os seus currículos
            em um só lugar
          </p>
        </div>

        <Card className="p-12">
          <div className="flex flex-col items-center justify-center">

            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-500" />

            <p className="text-sm text-gray-500">
              Carregando currículos...
            </p>

          </div>
        </Card>

      </div>
    )
  }

  // ==========================================
  // PÁGINA
  // ==========================================

  return (
    <div className="mx-auto max-w-7xl p-4 md:p-8">

      {/* ======================================
          CABEÇALHO
          ====================================== */}

      <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">

        <div>

          <h1 className="text-2xl font-bold md:text-3xl">
            Meus Currículos
          </h1>

          <p className="text-gray-500">
            Gerencie todos os seus currículos
            em um só lugar
          </p>

        </div>

        <Button
          className="bg-primary-500 text-white shadow-lg shadow-primary-200"
          onClick={() =>
            router.push(
              '/cliente/criar-cv'
            )
          }
        >
          <Icon icon="mdi:plus" />

          Novo Currículo
        </Button>

      </div>

      {/* ======================================
          PESQUISA
          ====================================== */}

      <div className="mb-6">

        <div className="relative max-w-md">

          <Icon
            icon="mdi:search"
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-gray-400"
          />

          <Input
            placeholder="Buscar currículo..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            className="pl-8"
          />

        </div>

      </div>

      {/* ======================================
          NENHUM CURRÍCULO
          ====================================== */}

      {filteredCVs.length === 0 ? (

        <Card className="bg-white/80 p-12 text-center backdrop-blur-sm dark:bg-gray-800/80">

          <div className="flex flex-col items-center">

            <Icon
              icon="mdi:file-document-outline"
              className="text-6xl text-gray-300"
            />

            <h3 className="mt-4 text-lg font-semibold">
              {searchTerm
                ? 'Nenhum resultado encontrado'
                : 'Nenhum currículo criado ainda'}
            </h3>

            <p className="text-sm text-gray-500">
              {searchTerm
                ? 'Tente buscar com outros termos'
                : 'Comece criando seu primeiro currículo profissional'}
            </p>

            {!searchTerm && (
              <Button
                className="mt-4 bg-primary-500 text-white"
                onClick={() =>
                  router.push(
                    '/cliente/criar-cv'
                  )
                }
              >
                Criar Currículo
              </Button>
            )}

          </div>

        </Card>

      ) : (

        /* ====================================
           LISTA DE CURRÍCULOS
           ==================================== */

        <div className="grid grid-cols-1 gap-4">

          {filteredCVs.map(
            (cv: any) => (

              <Card
                key={cv.curriculoId}
                className="border border-gray-200/50 bg-white/80 backdrop-blur-sm transition-shadow hover:shadow-lg dark:border-gray-700/50 dark:bg-gray-800/80"
              >

                <div className="p-5">

                  <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">

                    {/* ==================================
                        INFORMAÇÕES
                        ================================== */}

                    <div className="min-w-0 flex-1">

                      {/* Título e status */}

                      <div className="flex flex-wrap items-center gap-3">

                        <h3 className="text-lg font-semibold">
                          {cv.titulo}
                        </h3>

                        <Chip
                          size="sm"
                          variant="soft"
                          className={getStatusClass(
                            cv.status
                          )}
                        >
                          {getStatusText(
                            cv.status
                          )}
                        </Chip>

                        {cv.isPremium && (
                          <Chip
                            size="sm"
                            variant="soft"
                            className="bg-secondary-100 text-secondary-700"
                          >
                            <span className="flex items-center gap-1">
                              <Icon
                                icon="mdi:crown"
                                className="text-xs"
                              />

                              Premium
                            </span>
                          </Chip>
                        )}

                      </div>

                      {/* ==================================
                          METADADOS
                          ================================== */}

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">

                        {/* Modelo */}

                        <span className="flex items-center gap-1">
                          <Icon icon="mdi:palette" />

                          {cv.modeloNome}
                        </span>

                        {/* Data */}

                        <span className="flex items-center gap-1">
                          <Icon icon="mdi:calendar-outline" />

                          {cv.dataAtualizacao
                            ? new Date(
                                cv.dataAtualizacao
                              ).toLocaleDateString()
                            : '-'}
                        </span>

                        {/* Visualizações */}

                        <span className="flex items-center gap-1">
                          <Icon icon="mdi:eye-outline" />

                          {cv.totalVisualizacoes ||
                            0}{' '}
                          visualizações
                        </span>

                        {/* Downloads */}

                        <span className="flex items-center gap-1">
                          <Icon icon="mdi:download-outline" />

                          {cv.totalDownloads ||
                            0}{' '}
                          downloads
                        </span>

                      </div>

                      {/* ==================================
                          COMPLETUDE
                          ================================== */}

                      <div className="mt-4 flex items-center gap-3">

                        <span className="text-sm text-gray-500">
                          Completude
                        </span>

                        <div className="h-2 w-32 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">

                          <div
                            className={`h-full rounded-full ${
                              cv.completude >= 80
                                ? 'bg-success-500'
                                : cv.completude >= 50
                                  ? 'bg-warning-500'
                                  : 'bg-danger-500'
                            }`}
                            style={{
                              width: `${Math.min(
                                Math.max(
                                  Number(
                                    cv.completude ||
                                      0
                                  ),
                                  0
                                ),
                                100
                              )}%`,
                            }}
                          />

                        </div>

                        <span className="text-sm font-semibold">
                          {cv.completude || 0}%
                        </span>

                      </div>

                    </div>

                    {/* ==================================
                        AÇÕES
                        ================================== */}

                    <div className="flex w-full flex-wrap gap-2 lg:w-auto">

                      {/* Editar */}

                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          router.push(
                            `/cliente/criar-cv?edit=${cv.curriculoId}`
                          )
                        }
                      >
                        <Icon icon="mdi:pencil" />

                        Editar
                      </Button>

                      {/* Ver */}

                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-primary-100 text-primary-700"
                        onClick={() =>
                          router.push(
                            `/cliente/curriculo/${cv.curriculoId}`
                          )
                        }
                      >
                        <Icon icon="mdi:eye" />

                        Ver
                      </Button>

                      {/* Download */}

                      <Button
                        size="sm"
                        className="bg-primary-500 text-white"
                        onClick={() =>
                          handleDownload(
                            cv.curriculoId
                          )
                        }
                        isDisabled={user?.downloadsRestantes === 0}
                      >
                        <Icon icon="mdi:download" />

                        Download
                      </Button>

                      {/* ==================================
                          MENU
                          ================================== */}

                      <Dropdown>

                        <DropdownTrigger>

                          <Button
                            size="sm"
                            variant="outline"
                            aria-label="Mais opções"
                            isIconOnly
                          >
                            <Icon icon="mdi:dots-vertical" />
                          </Button>

                        </DropdownTrigger>

                        <DropdownMenu aria-label="Ações do currículo">

                          {/* Duplicar */}

                          <DropdownItem
                            key="duplicate"
                            onClick={() => {
                              toast(
                                'Função de duplicar ainda não implementada'
                              )
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Icon icon="mdi:content-copy" />

                              <span>
                                Duplicar
                              </span>
                            </div>
                          </DropdownItem>

                          {/* Compartilhar */}

                          <DropdownItem
                            key="share"
                            onClick={() => {
                              toast(
                                'Função de compartilhar ainda não implementada'
                              )
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Icon icon="mdi:share" />

                              <span>
                                Compartilhar
                              </span>
                            </div>
                          </DropdownItem>

                          {/* Exportar */}

                          <DropdownItem
                            key="export"
                            onClick={async () => {
                              try {
                                const userId = user?.userId
                                if (!userId) throw new Error('Utilizador não autenticado.')
                                const response = await curriculumApi.exportUser({ userId })
                                const blob = new Blob(
                                  [JSON.stringify(response.data.data, null, 2)],
                                  { type: 'application/json' },
                                )
                                const url = URL.createObjectURL(blob)
                                const anchor = document.createElement('a')
                                anchor.href = url
                                anchor.download = 'meu-cv-export.json'
                                anchor.click()
                                URL.revokeObjectURL(url)
                                toast.success('Dados exportados com sucesso.')
                              } catch (error) {
                                toast.error(error instanceof Error ? error.message : 'Erro ao exportar dados')
                              }
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Icon icon="mdi:export" />

                              <span>
                                Exportar
                              </span>
                            </div>
                          </DropdownItem>



                        </DropdownMenu>

                      </Dropdown>

                    </div>

                  </div>

                </div>

              </Card>

            )
          )}

        </div>

      )}

      {/* ======================================
          MODAL DE CONFIRMAÇÃO
          ====================================== */}



    </div>
  )
}