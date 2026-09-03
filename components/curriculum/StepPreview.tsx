/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { Button, Card, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useCurriculumStore } from '@/store/curriculumStore'
import toast from 'react-hot-toast'

interface StepPreviewProps {
  formData: any
  onPrev: () => void
}

interface SectionTitleProps {
  icon: string
  title: string
  color: string
}

function SectionTitle({
  icon,
  title,
  color,
}: SectionTitleProps) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: `${color}15`,
        }}
      >
        <Icon
          icon={icon}
          className="text-lg"
          style={{
            color,
          }}
        />
      </div>

      <h3
        className="text-base font-bold"
        style={{
          color,
        }}
      >
        {title}
      </h3>
    </div>
  )
}

function EmptySection({
  text,
}: {
  text: string
}) {
  return (
    <div className="rounded-xl border border-dashed border-gray-200 px-4 py-5 text-center dark:border-gray-700">
      <Icon
        icon="mdi:information-outline"
        className="mx-auto text-xl text-gray-400"
      />

      <p className="mt-2 text-xs text-gray-400">
        {text}
      </p>
    </div>
  )
}

function formatDate(
  value: any,
  fallback = ''
) {
  if (!value) return fallback

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return fallback
  }

  return date.toLocaleDateString('pt-PT', {
    month: 'short',
    year: 'numeric',
  })
}

export default function StepPreview({
  formData,
  onPrev,
}: StepPreviewProps) {
  const {
    registerDownload,
    isLoading,
  } = useCurriculumStore()

  const dados =
    formData.dadosPessoais || {}

  const educations =
    formData.formacaoAcademica || []

  const experiences =
    formData.experienciaProfissional || []

  const skills =
    formData.competencias || {}

  const objective =
    formData.objetivoProfissional?.texto ||
    ''

  const perfil =
    formData.perfilProfissional?.texto ||
    ''

  const certificates =
    formData.certificados || []

  const design =
    formData.design || {}

  /* ==========================================
     CORES DO DESIGN
     ========================================== */

  const primaryColor =
    design.corPrincipal || '#155bb8'

  const secondaryColor =
    design.corSecundaria || '#3498db'

  const accentColor =
    design.corDestaque || '#e74c3c'

  const backgroundColor =
    design.corFundo || '#ffffff'

  const textColor =
    design.corTexto || '#333333'

  /* ==========================================
     FOTOGRAFIA
     ========================================== */

  const photoUrl =
    dados.fotografia?.url ||
    dados.fotografia?.originalUrl ||
    ''

  /* ==========================================
     COMPLETUDE
     ========================================== */

  const completude = [
    dados.nomeCompleto ? 10 : 0,
    dados.email ? 10 : 0,
    dados.telefone ? 10 : 0,
    educations.length > 0 ? 15 : 0,
    experiences.length > 0 ? 20 : 0,
    skills.tecnicas?.length > 0 ? 10 : 0,
    objective ? 10 : 0,
    perfil ? 10 : 0,
    certificates.length > 0 ? 5 : 0,
  ].reduce(
    (
      total: number,
      value: number
    ) => total + value,
    0
  )

  const getCompletionMessage = () => {
    if (completude >= 90) {
      return 'Excelente! O seu currículo está muito completo.'
    }

    if (completude >= 80) {
      return 'Ótimo! O seu currículo está quase completo.'
    }

    if (completude >= 50) {
      return 'Bom progresso! Continue a preencher as secções.'
    }

    return 'O seu currículo ainda precisa de mais informações.'
  }

  const getCompletionColor = () => {
    if (completude >= 80) {
      return '#16a34a'
    }

    if (completude >= 50) {
      return '#eab308'
    }

    return '#ef4444'
  }

  /* ==========================================
     CONTAGEM DE CONTEÚDO
     ========================================== */

  const totalSkills =
    (skills.tecnicas?.length || 0) +
    (skills.pessoais?.length || 0) +
    (skills.programasInformaticos?.length || 0)

  const totalLanguages =
    skills.idiomas?.length || 0

  /* ==========================================
     DOWNLOAD
     ========================================== */

  const handleDownload = async () => {
    try {
      const curriculoId =
        formData.curriculoId

      if (!curriculoId) {
        toast.error(
          'Guarde o currículo primeiro para registrar o download.'
        )

        return
      }

      const result =
        await registerDownload(
          curriculoId
        )

      toast.success(
        `Download registrado. Restam ${
          result?.downloadRestantes ?? '—'
        } downloads.`
      )
    } catch (error: any) {
      toast.error(
        error?.message ||
          'Erro ao realizar download.'
      )
    }
  }

  return (
    <div className="space-y-6">
      {/* ========================================
          CABEÇALHO
          ======================================== */}

      <div className="overflow-hidden rounded-2xl border border-[#155bb8]/10 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0c3f83] via-[#155bb8] to-[#2878d4] px-5 py-6 sm:px-7">
          <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-white/5" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Icon
                  icon="mdi:file-account-outline"
                  className="text-3xl text-white"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    Etapa Final
                  </span>

                  <span className="text-xs text-blue-100">
                    Revisão do currículo
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Pré-visualização
                </h2>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-blue-100">
                  Reveja todas as informações antes
                  de finalizar o seu currículo.
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] uppercase tracking-wider text-blue-100">
                Completude
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="text-2xl font-bold text-white">
                  {completude}%
                </span>

                <Icon
                  icon={
                    completude >= 80
                      ? 'mdi:check-decagram'
                      : 'mdi:progress-check'
                  }
                  className="text-xl text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-2 divide-x dark:divide-gray-800 md:grid-cols-4">
          <div className="px-4 py-4">
            <p className="text-xs text-gray-400">
              Experiências
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {experiences.length}
            </p>
          </div>

          <div className="px-4 py-4">
            <p className="text-xs text-gray-400">
              Formação
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {educations.length}
            </p>
          </div>

          <div className="px-4 py-4">
            <p className="text-xs text-gray-400">
              Competências
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {totalSkills}
            </p>
          </div>

          <div className="px-4 py-4">
            <p className="text-xs text-gray-400">
              Certificados
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {certificates.length}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          COMPLETUDE
          ======================================== */}

      <Card className="overflow-hidden border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: `${getCompletionColor()}15`,
                }}
              >
                <Icon
                  icon="mdi:chart-donut"
                  className="text-xl"
                  style={{
                    color:
                      getCompletionColor(),
                  }}
                />
              </div>

              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Completude do currículo
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {getCompletionMessage()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-3 w-36 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${completude}%`,
                    backgroundColor:
                      getCompletionColor(),
                  }}
                />
              </div>

              <span
                className="text-lg font-bold"
                style={{
                  color:
                    getCompletionColor(),
                }}
              >
                {completude}%
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* ========================================
          CURRÍCULO
          ======================================== */}

      <Card
        className="overflow-hidden border shadow-lg"
        style={{
          borderColor: `${primaryColor}25`,
          backgroundColor,
          color: textColor,
        }}
      >
        {/* ======================================
            CABEÇALHO DO CURRÍCULO
            ====================================== */}

        <div
          className="relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
          }}
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />

          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-white/5" />

          <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            {design.mostrarFotografia !== false && (
              <div className="shrink-0">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={
                      dados.nomeCompleto ||
                      'Fotografia'
                    }
                    className="h-28 w-28 rounded-full border-4 border-white/80 object-cover shadow-xl"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/30 bg-white/15">
                    <Icon
                      icon="mdi:account"
                      className="text-5xl text-white/80"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {dados.nomeCompleto ||
                  'Seu Nome'}
              </h1>

              {dados.nomeSocial && (
                <p className="mt-1 text-sm text-blue-100">
                  {dados.nomeSocial}
                </p>
              )}

              {objective && (
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/90">
                  {objective}
                </p>
              )}

              <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-blue-50 sm:justify-start">
                {dados.email && (
                  <span className="flex items-center gap-1.5">
                    <Icon icon="mdi:email-outline" />
                    {dados.email}
                  </span>
                )}

                {dados.telefone && (
                  <span className="flex items-center gap-1.5">
                    <Icon icon="mdi:phone-outline" />
                    {dados.telefone}
                  </span>
                )}

                {dados.cidade && (
                  <span className="flex items-center gap-1.5">
                    <Icon icon="mdi:map-marker-outline" />
                    {dados.cidade}
                    {dados.bairro
                      ? `, ${dados.bairro}`
                      : ''}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ======================================
            CONTEÚDO
            ====================================== */}

        <div className="space-y-8 px-6 py-7 sm:px-10 sm:py-9">
          {/* ====================================
              PERFIL PROFISSIONAL
              ==================================== */}

          {perfil && (
            <section>
              <SectionTitle
                icon="mdi:account-tie-outline"
                title="Perfil Profissional"
                color={primaryColor}
              />

              <div
                className="rounded-xl border-l-4 px-4 py-4"
                style={{
                  borderLeftColor:
                    primaryColor,
                  backgroundColor: `${primaryColor}08`,
                }}
              >
                <p className="text-sm leading-7">
                  {perfil}
                </p>
              </div>
            </section>
          )}

          {/* ====================================
              OBJETIVO
              ==================================== */}

          {objective && (
            <section>
              <SectionTitle
                icon="mdi:target"
                title="Objetivo Profissional"
                color={primaryColor}
              />

              <p className="text-sm leading-7">
                {objective}
              </p>
            </section>
          )}

          {/* ====================================
              EXPERIÊNCIA
              ==================================== */}

          {experiences.length > 0 && (
            <section>
              <SectionTitle
                icon="mdi:briefcase-outline"
                title="Experiência Profissional"
                color={primaryColor}
              />

              <div className="space-y-5">
                {experiences.map(
                  (exp: any) => (
                    <div
                      key={
                        exp.experienceId
                      }
                      className="relative border-l-2 pl-5"
                      style={{
                        borderColor: `${primaryColor}40`,
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-white dark:border-gray-900"
                        style={{
                          backgroundColor:
                            primaryColor,
                        }}
                      />

                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div className="min-w-0">
                          <h4 className="font-bold">
                            {exp.cargo ||
                              'Cargo'}
                          </h4>

                          <p
                            className="mt-0.5 font-medium"
                            style={{
                              color:
                                secondaryColor,
                            }}
                          >
                            {exp.empresa ||
                              'Empresa'}
                          </p>

                          {exp.setor && (
                            <p className="mt-1 text-xs text-gray-500">
                              {exp.setor}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {formatDate(
                              exp.dataInicio
                            )}

                            {exp.empregoAtual
                              ? ' - Atual'
                              : exp.dataFim
                                ? ` - ${formatDate(
                                    exp.dataFim
                                  )}`
                                : ''}
                          </Chip>
                        </div>
                      </div>

                      {exp.descricao && (
                        <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                          {exp.descricao}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.tipoExperiencia && (
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {exp.tipoExperiencia}
                          </Chip>
                        )}

                        {exp.regime && (
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {exp.regime.replace(
                              /_/g,
                              ' '
                            )}
                          </Chip>
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* ====================================
              FORMAÇÃO
              ==================================== */}

          {educations.length > 0 && (
            <section>
              <SectionTitle
                icon="mdi:school-outline"
                title="Formação Académica"
                color={primaryColor}
              />

              <div className="space-y-5">
                {educations.map(
                  (edu: any) => (
                    <div
                      key={
                        edu.educationId
                      }
                      className="relative border-l-2 pl-5"
                      style={{
                        borderColor: `${secondaryColor}45`,
                      }}
                    >
                      <div
                        className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-white dark:border-gray-900"
                        style={{
                          backgroundColor:
                            secondaryColor,
                        }}
                      />

                      <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h4 className="font-bold">
                            {edu.curso ||
                              'Curso'}
                          </h4>

                          <p
                            className="mt-0.5 font-medium"
                            style={{
                              color:
                                secondaryColor,
                            }}
                          >
                            {edu.instituicao ||
                              'Instituição'}
                          </p>

                          {edu.nivel && (
                            <p className="mt-1 text-xs capitalize text-gray-500">
                              {edu.nivel.replace(
                                /_/g,
                                ' '
                              )}
                            </p>
                          )}
                        </div>

                        {edu.anoConclusao && (
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {edu.anoConclusao}
                          </Chip>
                        )}
                      </div>

                      {edu.descricao && (
                        <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                          {edu.descricao}
                        </p>
                      )}
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* ====================================
              COMPETÊNCIAS
              ==================================== */}

          {totalSkills > 0 && (
            <section>
              <SectionTitle
                icon="mdi:star-four-points-outline"
                title="Competências"
                color={primaryColor}
              />

              <div className="space-y-4">
                {skills.tecnicas?.length >
                  0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Competências Técnicas
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skills.tecnicas.map(
                        (skill: any) => (
                          <Chip
                            key={
                              skill.nome
                            }
                            size="sm"
                            variant="soft"
                          >
                            {skill.nome}
                          </Chip>
                        )
                      )}
                    </div>
                  </div>
                )}

                {skills.pessoais?.length >
                  0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Competências Pessoais
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skills.pessoais.map(
                        (skill: any) => (
                          <Chip
                            key={
                              skill.nome
                            }
                            size="sm"
                            variant="soft"
                          >
                            {skill.nome}
                          </Chip>
                        )
                      )}
                    </div>
                  </div>
                )}

                {skills.programasInformaticos
                  ?.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Informática
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skills.programasInformaticos.map(
                        (skill: any) => (
                          <Chip
                            key={
                              skill.nome
                            }
                            size="sm"
                            variant="soft"
                          >
                            {skill.nome}
                          </Chip>
                        )
                      )}
                    </div>
                  </div>
                )}

                {totalLanguages > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Idiomas
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {skills.idiomas.map(
                        (idioma: any) => (
                          <Chip
                            key={
                              idioma.nome
                            }
                            size="sm"
                            variant="soft"
                          >
                            {idioma.nome}
                            {idioma.nivel
                              ? ` • ${idioma.nivel}`
                              : ''}
                          </Chip>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ====================================
              CERTIFICADOS
              ==================================== */}

          {certificates.length > 0 && (
            <section>
              <SectionTitle
                icon="mdi:certificate-outline"
                title="Certificados"
                color={primaryColor}
              />

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {certificates.map(
                  (cert: any) => (
                    <div
                      key={
                        cert.certificadoId
                      }
                      className="rounded-xl border border-gray-200 p-4 dark:border-gray-700"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: `${accentColor}12`,
                          }}
                        >
                          <Icon
                            icon="mdi:certificate-outline"
                            className="text-lg"
                            style={{
                              color:
                                accentColor,
                            }}
                          />
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold">
                            {cert.titulo}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500">
                            {cert.instituicao}
                          </p>

                          {cert.dataEmissao && (
                            <p className="mt-2 text-xs text-gray-400">
                              Emitido em{' '}
                              {formatDate(
                                cert.dataEmissao
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* ====================================
              ESTADO VAZIO
              ==================================== */}

          {!perfil &&
            !objective &&
            experiences.length === 0 &&
            educations.length === 0 &&
            totalSkills === 0 &&
            certificates.length === 0 && (
              <EmptySection
                text="Adicione informações ao seu currículo para visualizar a prévia."
              />
            )}
        </div>

        {/* ======================================
            RODAPÉ DO CURRÍCULO
            ====================================== */}

        <div
          className="border-t px-6 py-4 sm:px-10"
          style={{
            borderColor: `${primaryColor}20`,
            backgroundColor: `${primaryColor}05`,
          }}
        >
          <div className="flex flex-col gap-2 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Currículo profissional
            </span>

            <span>
              {dados.nomeCompleto ||
                'Meu Currículo'}
            </span>
          </div>
        </div>
      </Card>

      {/* ========================================
          AVISO FINAL
          ======================================== */}

      <div className="rounded-xl border border-success-200 bg-success-50 p-4 dark:border-success-900/40 dark:bg-success-900/20 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-success-900/30">
            <Icon
              icon="mdi:check-decagram-outline"
              className="text-lg text-success-600 dark:text-success-400"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-success-800 dark:text-success-300">
              Revise antes de finalizar
            </p>

            <p className="mt-1 text-xs leading-5 text-success-700/80 dark:text-success-400">
              Confirme se os seus dados de contacto,
              experiência, formação e competências
              estão corretos antes de prosseguir.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          AÇÕES
          ======================================== */}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="secondary"
          onPress={onPrev}
          isDisabled={isLoading}
          className="w-full sm:w-auto"
        >
          <Icon icon="mdi:arrow-left" />

          Voltar
        </Button>

        <Button
          variant="primary"
          onPress={handleDownload}
          isDisabled={
            isLoading ||
            !formData.curriculoId
          }
          className="w-full bg-gradient-to-r from-[#0c3f83] to-[#155bb8] font-semibold text-white shadow-md sm:w-auto"
        >
          <Icon
            icon={
              isLoading
                ? 'mdi:loading'
                : 'mdi:download'
            }
            className={
              isLoading
                ? 'animate-spin'
                : ''
            }
          />

          {isLoading
            ? 'A processar...'
            : 'Descarregar PDF'}
        </Button>
      </div>

      {!formData.curriculoId && (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center text-xs text-amber-700 dark:border-amber-900/40 dark:bg-amber-900/20 dark:text-amber-300">
          <Icon
            icon="mdi:information-outline"
            className="shrink-0 text-base"
          />

          <span>
            Guarde o currículo antes de utilizar
            o download.
          </span>
        </div>
      )}
    </div>
  )
}