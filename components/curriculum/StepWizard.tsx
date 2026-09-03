/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, Button } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useCurriculumStore } from '@/store/curriculumStore'
import toast from 'react-hot-toast'

import StepPersonalData from './StepPersonalData'
import StepEducation from './StepEducation'
import StepExperience from './StepExperience'
import StepSkills from './StepSkills'
import StepCertificates from './StepCertificates'
import StepPhoto from './StepPhoto'
import StepObjective from './StepObjective'
import StepTemplate from './StepTemplate'
import StepPreview from './StepPreview'

interface StepWizardProps {
  initialStep?: number
  editId?: string
}

const STEPS = [
  {
    id: 'dados-pessoais',
    label: 'Dados Pessoais',
    icon: 'mdi:account-outline',
  },
  {
    id: 'formacao',
    label: 'Formação Acadêmica',
    icon: 'mdi:school-outline',
  },
  {
    id: 'experiencia',
    label: 'Experiência Profissional',
    icon: 'mdi:briefcase-outline',
  },
  {
    id: 'competencias',
    label: 'Competências',
    icon: 'mdi:star-outline',
  },
  {
    id: 'certificados',
    label: 'Certificados',
    icon: 'mdi:certificate-outline',
  },
  {
    id: 'fotografia',
    label: 'Fotografia',
    icon: 'mdi:camera-outline',
  },
  {
    id: 'objetivo',
    label: 'Objetivo Profissional',
    icon: 'mdi:target-outline',
  },
  {
    id: 'modelo',
    label: 'Escolha do Modelo',
    icon: 'mdi:palette-outline',
  },
  {
    id: 'preview',
    label: 'Pré-visualização',
    icon: 'mdi:eye-outline',
  },
]

export default function StepWizard({
  initialStep = 1,
  editId,
}: StepWizardProps) {
  const router = useRouter()

  const {
    currentCurriculum,
    getCurriculumDetail,
    createCurriculum,
    updateCurriculum,
    isLoading,
  } = useCurriculumStore()

  const [currentStep, setCurrentStep] = useState(initialStep)

  const [formData, setFormData] = useState<any>(() => {
    if (editId && currentCurriculum) {
      return currentCurriculum
    }

    return {}
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  /*
   * Carregar currículo quando estiver editando
   */
  useEffect(() => {
    if (editId && !currentCurriculum) {
      getCurriculumDetail(editId)
    }
  }, [editId, currentCurriculum, getCurriculumDetail])

  /*
   * Atualizar os dados quando o currículo for carregado.
   *
   * O setTimeout evita a atualização síncrona diretamente
   * no corpo do effect.
   */
  useEffect(() => {
    if (!editId || !currentCurriculum) {
      return
    }

    const timer = setTimeout(() => {
      setFormData(currentCurriculum)
    }, 0)

    return () => clearTimeout(timer)
  }, [editId, currentCurriculum])

  const totalSteps = STEPS.length

  const progress =
    totalSteps > 1
      ? ((currentStep - 1) / (totalSteps - 1)) * 100
      : 0

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1)
    } else {
      handleSubmit()
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)

      const data = {
        ...formData,
        titulo: formData.titulo || 'Meu Currículo',
        modelo: formData.modelo || 'classico',
        modeloNome: formData.modeloNome || 'Clássico',
      }

      if (editId) {
        await updateCurriculum(editId, data)

        toast.success('Currículo atualizado com sucesso!')
      } else {
        await createCurriculum(data)

        toast.success('Currículo criado com sucesso!')
      }

      router.push('/cliente/meus-cvs')
    } catch (error: any) {
      toast.error(
        error?.message || 'Erro ao salvar currículo'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateFormData = (data: any) => {
    setFormData((prev: any) => ({
      ...prev,
      ...data,
    }))
  }

  const renderStep = () => {
    const props = {
      formData,
      updateFormData,
      onNext: handleNext,
      onPrev: handlePrev,
    }

    switch (currentStep) {
      case 1:
        return <StepPersonalData {...props} />

      case 2:
        return <StepEducation {...props} />

      case 3:
        return <StepExperience {...props} />

      case 4:
        return <StepSkills {...props} />

      case 5:
        return <StepCertificates {...props} />

      case 6:
        return <StepPhoto {...props} />

      case 7:
        return <StepObjective {...props} />

      case 8:
        return <StepTemplate {...props} />

      case 9:
        return (
          <StepPreview
            formData={formData}
            onPrev={handlePrev}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">

      {/* ========================= */}
      {/* BARRA DE PROGRESSO */}
      {/* ========================= */}

      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        <span className="text-sm font-medium text-gray-500 whitespace-nowrap">
          {currentStep} / {totalSteps}
        </span>
      </div>

      {/* ========================= */}
      {/* INDICADORES */}
      {/* ========================= */}

      <div className="flex justify-between items-center gap-2 overflow-x-auto py-2">
        {STEPS.map((step, index) => {
          const stepNumber = index + 1

          const isActive =
            stepNumber === currentStep

          const isCompleted =
            stepNumber < currentStep

          return (
            <div
              key={step.id}
              className="flex items-center gap-2 flex-shrink-0"
            >
              <button
                type="button"
                onClick={() =>
                  setCurrentStep(stepNumber)
                }
                className={`
                  flex items-center gap-2
                  px-3 py-2
                  rounded-lg
                  text-sm
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 font-semibold'
                      : ''
                  }

                  ${
                    isCompleted
                      ? 'text-success-600'
                      : 'text-gray-400'
                  }

                  hover:bg-gray-100
                  dark:hover:bg-gray-700/50
                `}
              >
                <span
                  className={`
                    flex
                    items-center
                    justify-center
                    w-6
                    h-6
                    rounded-full
                    text-xs
                    font-bold

                    ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : ''
                    }

                    ${
                      isCompleted
                        ? 'bg-success-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }
                  `}
                >
                  {isCompleted ? (
                    <Icon
                      icon="mdi:check"
                      className="text-sm"
                    />
                  ) : (
                    stepNumber
                  )}
                </span>

                <span className="hidden md:inline">
                  {step.label}
                </span>
              </button>

              {index < totalSteps - 1 && (
                <div
                  className={`
                    w-8
                    h-0.5

                    ${
                      index + 1 < currentStep
                        ? 'bg-success-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }
                  `}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* ========================= */}
      {/* CONTEÚDO */}
      {/* ========================= */}

      <Card
        className="
          bg-white/80
          dark:bg-gray-800/80
          backdrop-blur-sm
          border
          border-gray-200/50
          dark:border-gray-700/50
          p-6
        "
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">

            <div
              className="
                w-10
                h-10
                border-4
                border-primary-200
                border-t-primary-600
                rounded-full
                animate-spin
              "
            />

            <p className="text-sm text-gray-500">
              Carregando currículo...
            </p>

          </div>
        ) : (
          renderStep()
        )}
      </Card>

      {/* ========================= */}
      {/* NAVEGAÇÃO */}
      {/* ========================= */}

      <div className="flex justify-between items-center">

        <Button
          variant="primary"
          onPress={handlePrev}
          isDisabled={currentStep === 1 || isLoading || isSubmitting}
        >
          <Icon icon="mdi:arrow-left" />
          Anterior
        </Button>

        <div className="flex gap-2">

          <Button
            variant="primary"
            onPress={handleNext}
            isDisabled={isSubmitting || isLoading}
          >
            {isSubmitting ? (
              <>
                <Icon icon="mdi:loading" className="animate-spin" />
                A processar...
              </>
            ) : (
              <>
                {currentStep < totalSteps ? (
                  <>
                    Próxima Etapa
                    <Icon icon="mdi:arrow-right" />
                  </>
                ) : (
                  <>
                    Finalizar
                    <Icon icon="mdi:check" />
                  </>
                )}
              </>
            )}
          </Button>

        </div>
      </div>

    </div>
  )
}