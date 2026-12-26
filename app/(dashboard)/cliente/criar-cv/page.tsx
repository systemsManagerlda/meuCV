'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useCurriculumStore } from '@/store/curriculumStore'
import StepWizard from '@/components/curriculum/StepWizard'
import ExpertMode from '@/components/curriculum/ExpertMode'

type CreateMode = 'simplificado' | 'expert'

export default function CriarCVPage() {
  const searchParams = useSearchParams()

  const editId = searchParams.get('edit')


  const { getCurriculumDetail } = useCurriculumStore()

  const [mode, setMode] = useState<CreateMode | null>(
    editId ? 'simplificado' : null
  )

  useEffect(() => {
    if (editId) {
      getCurriculumDetail(editId)
    }
  }, [editId, getCurriculumDetail])

  const handleModeSelect = (
    selectedMode: CreateMode
  ) => {
    setMode(selectedMode)
  }

  /**
   * ==========================================
   * SELEÇÃO DO MODO DE CRIAÇÃO
   * ==========================================
   */
  if (!mode) {
    return (
      <div className="mx-auto max-w-7xl p-4 md:p-8">

        {/* Cabeçalho */}
        <div className="mb-8 text-center">

          <h1 className="text-2xl font-bold md:text-3xl">
            {editId
              ? 'Editar Currículo'
              : 'Criar Novo Currículo'}
          </h1>

          <p className="mt-2 text-gray-500">
            Escolha o modo de criação que melhor se
            adequa a você
          </p>

        </div>

        {/* Modos */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">

          {/* ====================================
              MODO SIMPLIFICADO
              ==================================== */}
          <Card
            className="cursor-pointer border-2 border-transparent p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-500 hover:shadow-xl"
            onClick={() =>
              handleModeSelect('simplificado')
            }
          >

            <div className="text-center">

              {/* Ícone */}
              <div className="mx-auto mb-4 inline-block rounded-2xl bg-primary-100 p-4 dark:bg-primary-900/30">

                <Icon
                  icon="mdi:wand-outline"
                  className="text-4xl text-primary-600"
                />

              </div>

              {/* Título */}
              <h3 className="text-xl font-semibold">
                Modo Simplificado
              </h3>

              {/* Descrição */}
              <p className="mt-2 text-sm text-gray-500">
                Guia passo a passo com assistente.
                Perfeito para iniciantes.
              </p>

              {/* Benefícios */}
              <ul className="mt-4 space-y-1 text-left text-sm">

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>9 etapas intuitivas</span>
                </li>

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>IA em todas as etapas</span>
                </li>

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>
                    Pré-visualização em tempo real
                  </span>
                </li>

              </ul>

              {/* Botão */}
              <Button
                className="mt-4 w-full bg-primary-500 text-white"
                onClick={(event) => {
                  event.stopPropagation()
                  handleModeSelect('simplificado')
                }}
              >
                Escolher Modo Simplificado
              </Button>

            </div>

          </Card>

          {/* ====================================
              MODO EXPERT
              ==================================== */}
          <Card
            className="cursor-pointer border-2 border-transparent p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary-500 hover:shadow-xl"
            onClick={() =>
              handleModeSelect('expert')
            }
          >

            <div className="text-center">

              {/* Ícone */}
              <div className="mx-auto mb-4 inline-block rounded-2xl bg-secondary-100 p-4 dark:bg-secondary-900/30">

                <Icon
                  icon="mdi:code-braces"
                  className="text-4xl text-secondary-600"
                />

              </div>

              {/* Título */}
              <h3 className="text-xl font-semibold">
                Modo Expert
              </h3>

              {/* Descrição */}
              <p className="mt-2 text-sm text-gray-500">
                Controle total. Todas as seções em
                uma única página.
              </p>

              {/* Benefícios */}
              <ul className="mt-4 space-y-1 text-left text-sm">

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>
                    Edição livre de todos os campos
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>
                    Arraste e reorganize seções
                  </span>
                </li>

                <li className="flex items-center gap-2">
                  <span>✅</span>
                  <span>
                    IA em qualquer campo de texto
                  </span>
                </li>

              </ul>

              {/* Botão */}
              <Button
                className="mt-4 w-full bg-secondary-500 text-white"
                onClick={(event) => {
                  event.stopPropagation()
                  handleModeSelect('expert')
                }}
              >
                Escolher Modo Expert
              </Button>

            </div>

          </Card>

        </div>

      </div>
    )
  }

  /**
   * ==========================================
   * EDITOR DO CURRÍCULO
   * ==========================================
   */
  return (
    <div className="mx-auto max-w-7xl p-4 md:p-8">

      {/* Cabeçalho */}
      <div className="mb-6 flex items-center justify-between">

        <div>

          <h1 className="text-2xl font-bold">
            {editId
              ? 'Editar Currículo'
              : 'Criar Currículo'}
          </h1>

          <p className="text-sm text-gray-500">
            Modo{' '}
            {mode === 'simplificado'
              ? 'Simplificado'
              : 'Expert'}
          </p>

        </div>

        {/* Voltar */}
        <Button
          className="bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          onClick={() => setMode(null)}
        >
          <Icon icon="mdi:arrow-left" />

          Voltar
        </Button>

      </div>

      {/* Conteúdo */}
      {mode === 'simplificado' ? (
        <StepWizard
          editId={editId || undefined}
        />
      ) : (
        <ExpertMode
          editId={editId || undefined}
        />
      )}

    </div>
  )
}