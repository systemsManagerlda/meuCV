/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import {
  TextArea,
  Button,
  Card,
} from '@heroui/react'
import { Icon } from '@iconify/react'
import { useIA } from '@/hooks/useIA'

interface StepObjectiveProps {
  formData: any
  updateFormData: (data: any) => void
}

interface SectionHeaderProps {
  icon: string
  title: string
  description: string
  color?: string
}

function SectionHeader({
  icon,
  title,
  description,
  color = 'text-[#155bb8]',
}: SectionHeaderProps) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf2ff]">
        <Icon
          icon={icon}
          className={`text-xl ${color}`}
        />
      </div>

      <div className="min-w-0">
        <h3 className="text-base font-semibold text-[#111111] dark:text-white">
          {title}
        </h3>

        <p className="mt-0.5 text-sm leading-5 text-gray-500 dark:text-gray-400">
          {description}
        </p>
      </div>
    </div>
  )
}

interface AIStatusProps {
  improved?: boolean
  date?: Date | string
}

function AIStatus({
  improved,
  date,
}: AIStatusProps) {
  if (!improved) return null

  return (
    <div className="mt-3 flex items-center gap-2 rounded-lg border border-success-200 bg-success-50 px-3 py-2 text-xs text-success-700 dark:border-success-900/40 dark:bg-success-900/20 dark:text-success-300">
      <Icon
        icon="mdi:check-circle"
        className="shrink-0 text-base"
      />

      <span>
        Texto melhorado por IA
        {date && (
          <>
            {' '}
            em{' '}
            {new Date(date).toLocaleDateString(
              'pt-PT'
            )}
          </>
        )}
      </span>
    </div>
  )
}

export default function StepObjective({
  formData,
  updateFormData,
}: StepObjectiveProps) {
  const {
    improveText,
    isLoading,
  } = useIA()

  const [isImproving, setIsImproving] =
    useState(false)

  const objective =
    formData.objetivoProfissional?.texto || ''

  const perfil =
    formData.perfilProfissional?.texto || ''

  const aiIsBusy =
    isImproving || isLoading

  const objectiveImproved =
    formData.objetivoProfissional
      ?.melhoradoPorIA

  const perfilImproved =
    formData.perfilProfissional
      ?.melhoradoPorIA

  const objectiveLength =
    objective.trim().length

  const perfilLength =
    perfil.trim().length

  /**
   * ==========================================
   * ALTERAR OBJETIVO
   * ==========================================
   */
  const handleObjectiveChange = (
    value: string
  ) => {
    updateFormData({
      objetivoProfissional: {
        ...formData.objetivoProfissional,
        texto: value,
        textoOriginal:
          formData.objetivoProfissional
            ?.textoOriginal || value,
        melhoradoPorIA: false,
      },
    })
  }

  /**
   * ==========================================
   * ALTERAR PERFIL
   * ==========================================
   */
  const handlePerfilChange = (
    value: string
  ) => {
    updateFormData({
      perfilProfissional: {
        ...formData.perfilProfissional,
        texto: value,
        textoOriginal:
          formData.perfilProfissional
            ?.textoOriginal || value,
        melhoradoPorIA: false,
      },
    })
  }

  /**
   * ==========================================
   * MELHORAR OBJETIVO COM IA
   * ==========================================
   */
  const handleImproveObjective =
    async () => {
      if (
        !objective.trim() ||
        !formData.curriculoId ||
        aiIsBusy
      ) {
        return
      }

      try {
        setIsImproving(true)

        const improved =
          await improveText(
            formData.curriculoId,
            'objetivo',
            objective
          )

        updateFormData({
          objetivoProfissional: {
            ...formData.objetivoProfissional,
            texto: improved,
            textoOriginal:
              formData.objetivoProfissional
                ?.textoOriginal ||
              objective,
            melhoradoPorIA: true,
            dataMelhoriaIA: new Date(),
          },
        })
      } catch (error) {
        console.error(
          'Erro ao melhorar objetivo:',
          error
        )
      } finally {
        setIsImproving(false)
      }
    }

  /**
   * ==========================================
   * MELHORAR PERFIL COM IA
   * ==========================================
   */
  const handleImprovePerfil =
    async () => {
      if (
        !perfil.trim() ||
        !formData.curriculoId ||
        aiIsBusy
      ) {
        return
      }

      try {
        setIsImproving(true)

        const improved =
          await improveText(
            formData.curriculoId,
            'perfil_profissional',
            perfil
          )

        updateFormData({
          perfilProfissional: {
            ...formData.perfilProfissional,
            texto: improved,
            textoOriginal:
              formData.perfilProfissional
                ?.textoOriginal ||
              perfil,
            melhoradoPorIA: true,
            dataMelhoriaIA: new Date(),
          },
        })
      } catch (error) {
        console.error(
          'Erro ao melhorar perfil:',
          error
        )
      } finally {
        setIsImproving(false)
      }
    }

  return (
    <div className="space-y-6">
      {/* ========================================
          CABEÇALHO
          ======================================== */}
      <div className="overflow-hidden rounded-2xl border border-[#155bb8]/10 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#0c3f83] via-[#155bb8] to-[#2878d4] px-5 py-6 sm:px-7">
          <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Icon
                  icon="mdi:target-account"
                  className="text-3xl text-white"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    Etapa 07
                  </span>

                  <span className="text-xs text-blue-100">
                    Perfil profissional
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Objetivo e Perfil
                </h2>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-blue-100">
                  Apresente os seus objetivos,
                  experiência e principais
                  competências de forma clara e
                  profissional.
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Icon
                  icon="mdi:sparkles"
                  className="text-lg text-white"
                />

                <span className="text-sm font-medium text-white">
                  Assistente IA
                </span>
              </div>

              <p className="mt-1 text-xs text-blue-100">
                Melhore os seus textos
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x dark:divide-gray-800">
          <div className="px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Objetivo
            </p>

            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-bold text-[#155bb8]">
                {objectiveLength}
              </span>

              <span className="text-xs text-gray-500">
                caracteres
              </span>

              {objectiveImproved && (
                <Icon
                  icon="mdi:check-circle"
                  className="text-success-500"
                />
              )}
            </div>
          </div>

          <div className="px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Perfil
            </p>

            <div className="mt-1 flex items-center gap-2">
              <span className="text-lg font-bold text-[#155bb8]">
                {perfilLength}
              </span>

              <span className="text-xs text-gray-500">
                caracteres
              </span>

              {perfilImproved && (
                <Icon
                  icon="mdi:check-circle"
                  className="text-success-500"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          INTRODUÇÃO
          ======================================== */}
      <div className="rounded-xl border border-[#155bb8]/10 bg-[#eaf2ff]/60 px-4 py-3 dark:border-blue-900/40 dark:bg-blue-950/20">
        <div className="flex items-start gap-3">
          <Icon
            icon="mdi:information-outline"
            className="mt-0.5 shrink-0 text-xl text-[#155bb8]"
          />

          <div>
            <p className="text-sm font-semibold text-[#0c3f83] dark:text-blue-300">
              Destaque o seu valor profissional
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
              Um bom objetivo mostra onde pretende
              chegar. O perfil profissional mostra
              quem é, o que sabe fazer e o valor que
              pode acrescentar a uma organização.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          OBJETIVO PROFISSIONAL
          ======================================== */}
      <Card className="overflow-hidden border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-gray-800 dark:bg-gray-900/70 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeader
              icon="mdi:target"
              title="Objetivo Profissional"
              description="Defina a posição ou área profissional que procura."
            />

            <Button
              size="sm"
              variant="primary"
              onPress={handleImproveObjective}
              isDisabled={
                !objective.trim() ||
                !formData.curriculoId ||
                aiIsBusy
              }
              className="w-full shrink-0 bg-gradient-to-r from-[#0c3f83] to-[#155bb8] font-semibold text-white shadow-sm lg:w-auto"
            >
              <Icon
                icon={
                  aiIsBusy
                    ? 'mdi:loading'
                    : 'mdi:robot-outline'
                }
                className={
                  aiIsBusy
                    ? 'animate-spin'
                    : ''
                }
              />

              {aiIsBusy
                ? 'A melhorar...'
                : 'Melhorar com IA'}
            </Button>
          </div>
        </div>

        <div className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="objetivo-profissional"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200"
            >
              Escreva o seu objetivo
            </label>

            <span className="text-xs text-gray-400">
              {objectiveLength} caracteres
            </span>
          </div>

          <TextArea
            id="objetivo-profissional"
            placeholder="Ex.: Busco uma posição como desenvolvedor full-stack onde possa aplicar os meus conhecimentos em tecnologias modernas, contribuir para projetos inovadores e continuar a desenvolver as minhas competências."
            value={objective}
            onChange={(
              e: React.ChangeEvent<HTMLTextAreaElement>
            ) =>
              handleObjectiveChange(
                e.target.value
              )
            }
            rows={6}
            className="w-full"
          />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-400">
              Recomendado: 2 a 3 frases objetivas.
            </p>

            {objectiveImproved && (
              <AIStatus
                improved
                date={
                  formData.objetivoProfissional
                    ?.dataMelhoriaIA
                }
              />
            )}
          </div>

          {!formData.curriculoId && (
            <div className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-900/20 dark:text-amber-300">
              <Icon
                icon="mdi:information-outline"
                className="shrink-0 text-base"
              />

              <span>
                A melhoria com IA ficará disponível
                depois que o currículo tiver um ID
                válido.
              </span>
            </div>
          )}
        </div>
      </Card>

      {/* ========================================
          PERFIL PROFISSIONAL
          ======================================== */}
      <Card className="overflow-hidden border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-gray-800 dark:bg-gray-900/70 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeader
              icon="mdi:account-tie-outline"
              title="Perfil Profissional"
              description="Apresente a sua experiência, competências e diferenciais."
            />

            <Button
              size="sm"
              variant="primary"
              onPress={handleImprovePerfil}
              isDisabled={
                !perfil.trim() ||
                !formData.curriculoId ||
                aiIsBusy
              }
              className="w-full shrink-0 bg-gradient-to-r from-[#0c3f83] to-[#155bb8] font-semibold text-white shadow-sm lg:w-auto"
            >
              <Icon
                icon={
                  aiIsBusy
                    ? 'mdi:loading'
                    : 'mdi:robot-outline'
                }
                className={
                  aiIsBusy
                    ? 'animate-spin'
                    : ''
                }
              />

              {aiIsBusy
                ? 'A melhorar...'
                : 'Melhorar com IA'}
            </Button>
          </div>
        </div>

        <div className="space-y-3 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="perfil-profissional"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200"
            >
              Descreva o seu perfil
            </label>

            <span className="text-xs text-gray-400">
              {perfilLength} caracteres
            </span>
          </div>

          <TextArea
            id="perfil-profissional"
            placeholder="Ex.: Profissional com 5 anos de experiência em desenvolvimento de software, especializado em aplicações web e mobile. Possuo experiência com trabalho em equipa, resolução de problemas e desenvolvimento de soluções escaláveis."
            value={perfil}
            onChange={(
              e: React.ChangeEvent<HTMLTextAreaElement>
            ) =>
              handlePerfilChange(
                e.target.value
              )
            }
            rows={7}
            className="w-full"
          />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-400">
              Destaque experiência, competências e
              resultados relevantes.
            </p>

            {perfilImproved && (
              <AIStatus
                improved
                date={
                  formData.perfilProfissional
                    ?.dataMelhoriaIA
                }
              />
            )}
          </div>
        </div>
      </Card>

      {/* ========================================
          DICAS
          ======================================== */}
      <Card className="overflow-hidden border border-[#155bb8]/10 shadow-sm dark:border-blue-900/40">
        <div className="border-b border-[#155bb8]/10 bg-gradient-to-r from-[#eaf2ff] to-white px-5 py-4 dark:border-blue-900/30 dark:from-blue-950/30 dark:to-gray-900">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#155bb8] shadow-sm">
              <Icon
                icon="mdi:lightbulb-on-outline"
                className="text-xl text-white"
              />
            </div>

            <div>
              <h3 className="font-semibold text-[#0c3f83] dark:text-blue-300">
                Como criar um bom objetivo?
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                Algumas recomendações para tornar o
                seu currículo mais forte.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:target"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Seja específico
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Indique a posição ou área em que
                pretende trabalhar.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:star-outline"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Destaque competências
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Mostre as habilidades que melhor
                representam o seu perfil.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:briefcase-outline"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Mostre o seu valor
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Explique brevemente como pode
                contribuir para a organização.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:text-short"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Seja conciso
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Evite textos muito longos ou
                informações desnecessárias.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:account-check-outline"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Linguagem profissional
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Utilize uma linguagem clara,
                confiante e profissional.
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-gray-800/40">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eaf2ff]">
              <Icon
                icon="mdi:sparkles"
                className="text-[#155bb8]"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Use a IA como apoio
              </p>

              <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                Melhore a clareza do texto sem perder
                a sua identidade profissional.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* ========================================
          DICA FINAL
          ======================================== */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success-50 dark:bg-success-900/20">
            <Icon
              icon="mdi:check-decagram-outline"
              className="text-lg text-success-600 dark:text-success-400"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              Dica profissional
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
              Personalize o objetivo para cada vaga
              sempre que possível. Um objetivo
              alinhado à posição pretendida torna o
              currículo mais relevante para o
              recrutador.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}