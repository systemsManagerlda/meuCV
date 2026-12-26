/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState } from 'react'
import { Card, CardHeader, Button, Chip } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

import { useCurriculumStore } from '@/store/curriculumStore'
import { useAuthStore } from '@/store/authStore'
import { useIA } from '@/hooks/useIA'

import {
  NIVEL_ESCOLARIDADE,
  TIPOS_EXPERIENCIA,
  REGIMES_TRABALHO,
} from '@/lib/constants'

/* ============================================================
   TIPOS
   ============================================================ */

interface ExpertModeProps {
  editId?: string
}

interface ExpertFormProps {
  editId?: string
  initialData?: any
  isLoading: boolean
}

interface Skill {
  nome: string
  nivel: string
}

interface Idioma {
  idioma: string
  nivel: string
}

interface Education {
  educationId: string
  nivel: string
  curso: string
  instituicao: string
  anoConclusao: string
  estado: string
  descricao: string
}

interface Experience {
  experienceId: string
  empresa: string
  cargo: string
  setor: string
  dataInicio: string
  dataFim: string
  empregoAtual: boolean
  descricao: string
  tipoExperiencia: string
  regime: string
}

interface CurriculumFormData {
  titulo: string
  modelo: string
  modeloNome: string

  dadosPessoais: {
    nomeCompleto?: string
    email?: string
    telefone?: string
    cidade?: string
    bairro?: string
    nacionalidade?: string
    resumoPessoal?: string
  }

  formacaoAcademica: Education[]
  experienciaProfissional: Experience[]

  competencias: {
    tecnicas: Skill[]
    pessoais: Skill[]
    programasInformaticos: Skill[]
    idiomas: Idioma[]
  }

  objetivoProfissional: {
    texto?: string
  }

  perfilProfissional: {
    texto?: string
  }

  certificados: any[]
}

/* ============================================================
   DADOS INICIAIS
   ============================================================ */

const createEmptyFormData = (): CurriculumFormData => ({
  titulo: 'Meu Currículo',
  modelo: 'classico',
  modeloNome: 'Clássico',

  dadosPessoais: {
    nomeCompleto: '',
    email: '',
    telefone: '',
    cidade: '',
    bairro: '',
    nacionalidade: 'Moçambicana',
    resumoPessoal: '',
  },

  formacaoAcademica: [],

  experienciaProfissional: [],

  competencias: {
    tecnicas: [],
    pessoais: [],
    programasInformaticos: [],
    idiomas: [],
  },

  objetivoProfissional: {
    texto: '',
  },

  perfilProfissional: {
    texto: '',
  },

  certificados: [],
})

/* ============================================================
   COMPONENTE PRINCIPAL
   ============================================================ */

export default function ExpertMode({ editId }: ExpertModeProps) {
  const {
    currentCurriculum,
    getCurriculumDetail,
  } = useCurriculumStore()

  /*
   * IMPORTANTE:
   * O efeito agora apenas solicita dados externos.
   * Não existe setState dentro do useEffect.
   */
  useEffect(() => {
  if (!editId) return

  getCurriculumDetail(editId).catch((error) => {
    console.error('Erro ao carregar currículo para edição:', error)
  })
}, [editId, getCurriculumDetail])

  /*
   * Novo currículo
   */
  if (!editId) {
    return (
      <ExpertForm
        editId={undefined}
        initialData={undefined}
        isLoading={false}
      />
    )
  }

  /*
   * Editando currículo, mas os dados ainda não chegaram.
   */
  if (!currentCurriculum) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-full rounded-full bg-primary-500 transition-all duration-300"
              style={{ width: '75%' }}
            />
          </div>

          <p className="text-sm text-gray-500">
            Carregando currículo...
          </p>
        </div>
      </div>
    )
  }

  /*
   * O formulário é um componente separado.
   * Assim ele recebe os dados como initialData
   * e inicializa o estado apenas uma vez.
   */
  return (
    <ExpertForm
      editId={editId}
      initialData={currentCurriculum}
      isLoading={false}
    />
  )
}

/* ============================================================
   FORMULÁRIO
   ============================================================ */

function ExpertForm({
  editId,
  initialData,
  isLoading,
}: ExpertFormProps) {
  const router = useRouter()

  const { user } = useAuthStore()

  const {
    createCurriculum,
    updateCurriculum,
  } = useCurriculumStore()

  const {
    improveText,
    isLoading: isAIProcessing,
  } = useIA()

  const [formData, setFormData] = useState<CurriculumFormData>(() => {
    if (initialData) {
      return {
        ...createEmptyFormData(),
        ...initialData,

        dadosPessoais: {
          ...createEmptyFormData().dadosPessoais,
          ...(initialData.dadosPessoais || {}),
        },

        competencias: {
          ...createEmptyFormData().competencias,
          ...(initialData.competencias || {}),
        },

        objetivoProfissional: {
          ...createEmptyFormData().objetivoProfissional,
          ...(initialData.objetivoProfissional || {}),
        },

        perfilProfissional: {
          ...createEmptyFormData().perfilProfissional,
          ...(initialData.perfilProfissional || {}),
        },

        formacaoAcademica: initialData.formacaoAcademica || [],

        experienciaProfissional:
          initialData.experienciaProfissional || [],

        certificados: initialData.certificados || [],
      }
    }

    return createEmptyFormData()
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const [activeSection, setActiveSection] =
    useState('pessoais')

  /* ============================================================
     SEÇÕES
     ============================================================ */

  const sections = [
    {
      id: 'pessoais',
      label: 'Dados Pessoais',
      icon: 'mdi:account-outline',
    },
    {
      id: 'perfil',
      label: 'Perfil & Objetivo',
      icon: 'mdi:account-card-details',
    },
    {
      id: 'experiencia',
      label: 'Experiência',
      icon: 'mdi:briefcase-outline',
    },
    {
      id: 'educacao',
      label: 'Formação',
      icon: 'mdi:school-outline',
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
  ]

  /* ============================================================
     ATUALIZAR CAMPO
     ============================================================ */

  const updateField = (
    path: string,
    value: any
  ) => {
    setFormData((previous) => {
      const newData: any = {
        ...previous,
      }

      const keys = path.split('.')

      let current = newData

      for (
        let i = 0;
        i < keys.length - 1;
        i++
      ) {
        const key = keys[i]

        if (
          !current[key] ||
          typeof current[key] !== 'object'
        ) {
          current[key] = {}
        }

        current = current[key]
      }

      current[keys[keys.length - 1]] = value

      return newData
    })
  }

  /* ============================================================
     EDUCAÇÃO
     ============================================================ */

  const handleAddEducation = () => {
    const newEducation: Education = {
      educationId: `edu-${Date.now()}`,
      nivel: 'licenciatura',
      curso: '',
      instituicao: '',
      anoConclusao: '',
      estado: 'concluido',
      descricao: '',
    }

    setFormData((previous) => ({
      ...previous,

      formacaoAcademica: [
        ...(previous.formacaoAcademica || []),
        newEducation,
      ],
    }))
  }

  const handleUpdateEducation = (
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((previous) => {
      const educations = [
        ...(previous.formacaoAcademica || []),
      ]

      educations[index] = {
        ...educations[index],
        [field]: value,
      }

      return {
        ...previous,
        formacaoAcademica: educations,
      }
    })
  }

  const handleRemoveEducation = (
    index: number
  ) => {
    setFormData((previous) => {
      const educations = [
        ...(previous.formacaoAcademica || []),
      ]

      educations.splice(index, 1)

      return {
        ...previous,
        formacaoAcademica: educations,
      }
    })
  }

  /* ============================================================
     EXPERIÊNCIA
     ============================================================ */

  const handleAddExperience = () => {
    const newExperience: Experience = {
      experienceId: `exp-${Date.now()}`,
      empresa: '',
      cargo: '',
      setor: '',
      dataInicio: '',
      dataFim: '',
      empregoAtual: false,
      descricao: '',
      tipoExperiencia: 'profissional',
      regime: 'tempo_integral',
    }

    setFormData((previous) => ({
      ...previous,

      experienciaProfissional: [
        ...(previous.experienciaProfissional || []),
        newExperience,
      ],
    }))
  }

  const handleUpdateExperience = (
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((previous) => {
      const experiences = [
        ...(previous.experienciaProfissional || []),
      ]

      experiences[index] = {
        ...experiences[index],
        [field]: value,
      }

      return {
        ...previous,
        experienciaProfissional: experiences,
      }
    })
  }

  const handleRemoveExperience = (
    index: number
  ) => {
    setFormData((previous) => {
      const experiences = [
        ...(previous.experienciaProfissional || []),
      ]

      experiences.splice(index, 1)

      return {
        ...previous,
        experienciaProfissional: experiences,
      }
    })
  }

  /* ============================================================
     COMPETÊNCIAS
     ============================================================ */

  const handleAddSkill = (
    category: string
  ) => {
    const newSkill: Skill = {
      nome: '',
      nivel: 'intermediario',
    }

    setFormData((previous) => {
      const skills = [
        ...((previous.competencias as any)?.[
          category
        ] || []),
      ]

      skills.push(newSkill)

      return {
        ...previous,

        competencias: {
          ...previous.competencias,
          [category]: skills,
        },
      }
    })
  }

  const handleUpdateSkill = (
    category: string,
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((previous) => {
      const skills = [
        ...((previous.competencias as any)?.[
          category
        ] || []),
      ]

      skills[index] = {
        ...skills[index],
        [field]: value,
      }

      return {
        ...previous,

        competencias: {
          ...previous.competencias,
          [category]: skills,
        },
      }
    })
  }

  const handleRemoveSkill = (
    category: string,
    index: number
  ) => {
    setFormData((previous) => {
      const skills = [
        ...((previous.competencias as any)?.[
          category
        ] || []),
      ]

      skills.splice(index, 1)

      return {
        ...previous,

        competencias: {
          ...previous.competencias,
          [category]: skills,
        },
      }
    })
  }

  /* ============================================================
     IDIOMAS
     ============================================================ */

  const handleAddLanguage = () => {
    setFormData((previous) => ({
      ...previous,

      competencias: {
        ...previous.competencias,

        idiomas: [
          ...(previous.competencias?.idiomas || []),
          {
            idioma: '',
            nivel: 'intermediario',
          },
        ],
      },
    }))
  }

  const handleUpdateLanguage = (
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((previous) => {
      const idiomas = [
        ...(previous.competencias?.idiomas || []),
      ]

      idiomas[index] = {
        ...idiomas[index],
        [field]: value,
      }

      return {
        ...previous,

        competencias: {
          ...previous.competencias,
          idiomas,
        },
      }
    })
  }

  const handleRemoveLanguage = (
    index: number
  ) => {
    setFormData((previous) => {
      const idiomas = [
        ...(previous.competencias?.idiomas || []),
      ]

      idiomas.splice(index, 1)

      return {
        ...previous,

        competencias: {
          ...previous.competencias,
          idiomas,
        },
      }
    })
  }

  /* ============================================================
     CERTIFICADOS
     ============================================================ */

  const handleAddCertificate = () => {
    setFormData((previous) => ({
      ...previous,

      certificados: [
        ...(previous.certificados || []),

        {
          certificadoId: `cert-${Date.now()}`,
          titulo: '',
          instituicao: '',
          tipo: 'profissional',
          dataEmissao: '',
          descricao: '',
        },
      ],
    }))
  }

  const handleUpdateCertificate = (
    index: number,
    field: string,
    value: any
  ) => {
    setFormData((previous) => {
      const certificates = [
        ...(previous.certificados || []),
      ]

      certificates[index] = {
        ...certificates[index],
        [field]: value,
      }

      return {
        ...previous,
        certificados: certificates,
      }
    })
  }

  const handleRemoveCertificate = (
    index: number
  ) => {
    setFormData((previous) => {
      const certificates = [
        ...(previous.certificados || []),
      ]

      certificates.splice(index, 1)

      return {
        ...previous,
        certificados: certificates,
      }
    })
  }

  /* ============================================================
     IA
     ============================================================ */

  const handleImproveText = async (
    text: string,
    tipo: string
  ) => {
    if (!text?.trim()) {
      return text
    }

    try {
      const improved = await improveText(
        editId || 'temp',
        tipo,
        text
      )

      return improved
    } catch {
      toast.error(
        'Não foi possível melhorar o texto com IA.'
      )

      return text
    }
  }

  /* ============================================================
     SUBMIT
     ============================================================ */

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)

      if (editId) {
        await updateCurriculum(
          editId,
          formData
        )

        toast.success(
          'Currículo atualizado com sucesso!'
        )
      } else {
        await createCurriculum(formData)

        toast.success(
          'Currículo criado com sucesso!'
        )
      }

      router.push('/cliente/meus-cvs')
    } catch (error: any) {
      toast.error(
        error?.message ||
          'Erro ao salvar currículo.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  /* ============================================================
     CAMPO DE TEXTO
     ============================================================ */

  const Field = ({
    label,
    value,
    onChange,
    type = 'text',
    placeholder,
    className = '',
  }: {
    label: string
    value: string
    onChange: (
      e: React.ChangeEvent<HTMLInputElement>
    ) => void
    type?: string
    placeholder?: string
    className?: string
  }) => {
    return (
      <label
        className={`flex flex-col gap-1 ${className}`}
      >
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        />
      </label>
    )
  }

  /* ============================================================
     TEXTAREA
     ============================================================ */

  const TextAreaField = ({
    label,
    value,
    onChange,
    placeholder,
    rows = 4,
    className = '',
  }: {
    label?: string
    value: string
    onChange: (
      e: React.ChangeEvent<HTMLTextAreaElement>
    ) => void
    placeholder?: string
    rows?: number
    className?: string
  }) => {
    return (
      <label
        className={`flex flex-col gap-1 ${className}`}
      >
        {label && (
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
        )}

        <textarea
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          rows={rows}
          className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        />
      </label>
    )
  }

  /* ============================================================
     SELECT NATIVO
     ============================================================ */

  const SelectField = ({
    label,
    value,
    options,
    onChange,
    className = '',
  }: {
    label: string
    value: string
    options: Array<{
      value: string
      label: string
    }>
    onChange: (
      value: string
    ) => void
    className?: string
  }) => {
    return (
      <label
        className={`flex flex-col gap-1 ${className}`}
      >
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </span>

        <select
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>
    )
  }

  /* ============================================================
     BOTÃO IA
     ============================================================ */

  const AIButton = ({
    disabled,
    onPress,
    children = 'Melhorar com IA',
  }: {
    disabled?: boolean
    onPress: () => void | Promise<void>
    children?: React.ReactNode
  }) => {
    return (
      <Button
        size="sm"
        variant="secondary"
        isDisabled={
          disabled || isAIProcessing
        }
        onPress={onPress}
      >
        <Icon
          icon={
            isAIProcessing
              ? 'mdi:loading'
              : 'mdi:robot-outline'
          }
          className={
            isAIProcessing
              ? 'animate-spin'
              : ''
          }
        />

        {isAIProcessing
          ? 'A processar...'
          : children}
      </Button>
    )
  }

  /* ============================================================
     SEÇÃO: DADOS PESSOAIS
     ============================================================ */

  const renderPersonalSection = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field
          label="Nome Completo"
          value={
            formData.dadosPessoais
              ?.nomeCompleto || ''
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.nomeCompleto',
              e.target.value
            )
          }
        />

        <Field
          label="Email"
          type="email"
          value={
            formData.dadosPessoais?.email ||
            ''
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.email',
              e.target.value
            )
          }
        />

        <Field
          label="Telefone"
          value={
            formData.dadosPessoais
              ?.telefone || ''
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.telefone',
              e.target.value
            )
          }
        />

        <Field
          label="Cidade"
          value={
            formData.dadosPessoais?.cidade ||
            ''
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.cidade',
              e.target.value
            )
          }
        />

        <Field
          label="Bairro"
          value={
            formData.dadosPessoais?.bairro ||
            ''
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.bairro',
              e.target.value
            )
          }
        />

        <Field
          label="Nacionalidade"
          value={
            formData.dadosPessoais
              ?.nacionalidade ||
            'Moçambicana'
          }
          onChange={(e) =>
            updateField(
              'dadosPessoais.nacionalidade',
              e.target.value
            )
          }
        />
      </div>

      <TextAreaField
        label="Resumo Pessoal"
        value={
          formData.dadosPessoais
            ?.resumoPessoal || ''
        }
        onChange={(e) =>
          updateField(
            'dadosPessoais.resumoPessoal',
            e.target.value
          )
        }
        rows={4}
        placeholder="Escreva um breve resumo sobre si..."
      />
    </div>
  )

  /* ============================================================
     SEÇÃO: PERFIL
     ============================================================ */

  const renderProfileSection = () => (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label className="font-medium text-gray-800 dark:text-gray-200">
            Perfil Profissional
          </label>

          <AIButton
            disabled={
              !formData.perfilProfissional
                ?.texto
            }
            onPress={async () => {
              const improved =
                await handleImproveText(
                  formData
                    .perfilProfissional
                    ?.texto || '',
                  'perfil_profissional'
                )

              if (improved) {
                updateField(
                  'perfilProfissional.texto',
                  improved
                )
              }
            }}
          />
        </div>

        <TextAreaField
          value={
            formData.perfilProfissional
              ?.texto || ''
          }
          onChange={(e) =>
            updateField(
              'perfilProfissional.texto',
              e.target.value
            )
          }
          rows={5}
          placeholder="Descreva o seu perfil profissional..."
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label className="font-medium text-gray-800 dark:text-gray-200">
            Objetivo Profissional
          </label>

          <AIButton
            disabled={
              !formData.objetivoProfissional
                ?.texto
            }
            onPress={async () => {
              const improved =
                await handleImproveText(
                  formData
                    .objetivoProfissional
                    ?.texto || '',
                  'objetivo'
                )

              if (improved) {
                updateField(
                  'objetivoProfissional.texto',
                  improved
                )
              }
            }}
          />
        </div>

        <TextAreaField
          value={
            formData.objetivoProfissional
              ?.texto || ''
          }
          onChange={(e) =>
            updateField(
              'objetivoProfissional.texto',
              e.target.value
            )
          }
          rows={4}
          placeholder="Defina o seu objetivo profissional..."
        />
      </div>
    </div>
  )

  /* ============================================================
     SEÇÃO: EXPERIÊNCIA
     ============================================================ */

  const renderExperienceSection = () => (
    <div className="space-y-4">
      {(
        formData.experienciaProfissional || []
      ).map((exp, index) => (
        <Card
          key={exp.experienceId}
          className="border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50"
        >
          <Card.Content className="p-4">
            <div className="mb-4 flex items-start justify-between">
              <h4 className="font-semibold">
                Experiência #{index + 1}
              </h4>

              <Button
                isIconOnly
                size="sm"
                variant="danger"
                onPress={() =>
                  handleRemoveExperience(
                    index
                  )
                }
                aria-label="Remover experiência"
              >
                <Icon icon="mdi:close" />
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Field
                label="Empresa"
                value={exp.empresa || ''}
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'empresa',
                    e.target.value
                  )
                }
              />

              <Field
                label="Cargo"
                value={exp.cargo || ''}
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'cargo',
                    e.target.value
                  )
                }
              />

              <Field
                label="Setor"
                value={exp.setor || ''}
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'setor',
                    e.target.value
                  )
                }
              />

              <SelectField
                label="Tipo"
                value={
                  exp.tipoExperiencia ||
                  'profissional'
                }
                options={TIPOS_EXPERIENCIA.map(
                  (tipo) => ({
                    value: tipo,
                    label: tipo,
                  })
                )}
                onChange={(value) =>
                  handleUpdateExperience(
                    index,
                    'tipoExperiencia',
                    value
                  )
                }
              />

              <SelectField
                label="Regime"
                value={
                  exp.regime ||
                  'tempo_integral'
                }
                options={REGIMES_TRABALHO.map(
                  (regime) => ({
                    value: regime,
                    label: regime,
                  })
                )}
                onChange={(value) =>
                  handleUpdateExperience(
                    index,
                    'regime',
                    value
                  )
                }
              />

              <Field
                label="Data Início"
                type="date"
                value={exp.dataInicio || ''}
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'dataInicio',
                    e.target.value
                  )
                }
              />

              {!exp.empregoAtual && (
                <Field
                  label="Data Fim"
                  type="date"
                  value={exp.dataFim || ''}
                  onChange={(e) =>
                    handleUpdateExperience(
                      index,
                      'dataFim',
                      e.target.value
                    )
                  }
                />
              )}
            </div>

            <label className="mt-4 flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={
                  Boolean(exp.empregoAtual)
                }
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'empregoAtual',
                    e.target.checked
                  )
                }
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />

              <span className="text-sm font-medium">
                Emprego Atual
              </span>
            </label>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-sm font-medium">
                  Descrição
                </label>

                <AIButton
                  disabled={!exp.descricao}
                  onPress={async () => {
                    const improved =
                      await handleImproveText(
                        exp.descricao,
                        'descricao_experiencia'
                      )

                    if (improved) {
                      handleUpdateExperience(
                        index,
                        'descricao',
                        improved
                      )
                    }
                  }}
                >
                  IA
                </AIButton>
              </div>

              <TextAreaField
                value={exp.descricao || ''}
                onChange={(e) =>
                  handleUpdateExperience(
                    index,
                    'descricao',
                    e.target.value
                  )
                }
                rows={4}
                placeholder="Descreva as suas atividades, responsabilidades e conquistas..."
              />
            </div>
          </Card.Content>
        </Card>
      ))}

      <Button
        variant="secondary"
        onPress={handleAddExperience}
      >
        <Icon icon="mdi:plus" />
        Adicionar Experiência
      </Button>
    </div>
  )

  /* ============================================================
     SEÇÃO: EDUCAÇÃO
     ============================================================ */

  const renderEducationSection = () => (
    <div className="space-y-4">
      {(
        formData.formacaoAcademica || []
      ).map((edu, index) => (
        <Card
          key={edu.educationId}
          className="border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50"
        >
          <Card.Content className="p-4">
            <div className="mb-4 flex items-start justify-between">
              <h4 className="font-semibold">
                Formação #{index + 1}
              </h4>

              <Button
                isIconOnly
                size="sm"
                variant="danger"
                onPress={() =>
                  handleRemoveEducation(
                    index
                  )
                }
                aria-label="Remover formação"
              >
                <Icon icon="mdi:close" />
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <SelectField
                label="Nível"
                value={
                  edu.nivel || 'licenciatura'
                }
                options={NIVEL_ESCOLARIDADE.map(
                  (nivel) => ({
                    value: nivel,
                    label: nivel,
                  })
                )}
                onChange={(value) =>
                  handleUpdateEducation(
                    index,
                    'nivel',
                    value
                  )
                }
              />

              <Field
                label="Curso"
                value={edu.curso || ''}
                onChange={(e) =>
                  handleUpdateEducation(
                    index,
                    'curso',
                    e.target.value
                  )
                }
              />

              <Field
                label="Instituição"
                value={
                  edu.instituicao || ''
                }
                onChange={(e) =>
                  handleUpdateEducation(
                    index,
                    'instituicao',
                    e.target.value
                  )
                }
              />

              <Field
                label="Ano Conclusão"
                type="number"
                value={
                  edu.anoConclusao || ''
                }
                onChange={(e) =>
                  handleUpdateEducation(
                    index,
                    'anoConclusao',
                    e.target.value
                  )
                }
              />

              <SelectField
                label="Estado"
                value={
                  edu.estado || 'concluido'
                }
                options={[
                  {
                    value: 'concluido',
                    label: 'Concluído',
                  },
                  {
                    value: 'em_curso',
                    label: 'Em curso',
                  },
                  {
                    value: 'trancado',
                    label: 'Trancado',
                  },
                  {
                    value: 'transferido',
                    label: 'Transferido',
                  },
                ]}
                onChange={(value) =>
                  handleUpdateEducation(
                    index,
                    'estado',
                    value
                  )
                }
              />
            </div>

            <TextAreaField
              label="Descrição"
              value={edu.descricao || ''}
              onChange={(e) =>
                handleUpdateEducation(
                  index,
                  'descricao',
                  e.target.value
                )
              }
              rows={3}
              className="mt-4"
            />
          </Card.Content>
        </Card>
      ))}

      <Button
        variant="secondary"
        onPress={handleAddEducation}
      >
        <Icon icon="mdi:plus" />
        Adicionar Formação
      </Button>
    </div>
  )

  /* ============================================================
     SEÇÃO: COMPETÊNCIAS
     ============================================================ */

  const renderSkillsSection = () => {
    const categories = [
      {
        key: 'tecnicas',
        label: 'Técnicas',
      },
      {
        key: 'pessoais',
        label: 'Pessoais',
      },
      {
        key: 'programasInformaticos',
        label: 'Programas Informáticos',
      },
    ]

    return (
      <div className="space-y-6">
        {categories.map(
          ({ key, label }) => {
            const skills =
              ((formData.competencias as any)?.[
                key
              ] || []) as Skill[]

            return (
              <div key={key}>
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-semibold">
                    {label}
                  </h4>

                  <Button
                    size="sm"
                    variant="secondary"
                    onPress={() =>
                      handleAddSkill(key)
                    }
                  >
                    <Icon icon="mdi:plus" />
                    Adicionar
                  </Button>
                </div>

                <div className="space-y-2">
                  {skills.map(
                    (skill, index) => (
                      <div
                        key={index}
                        className="flex flex-col gap-2 sm:flex-row sm:items-center"
                      >
                        <input
                          type="text"
                          placeholder="Nome da competência"
                          value={
                            skill.nome || ''
                          }
                          onChange={(e) =>
                            handleUpdateSkill(
                              key,
                              index,
                              'nome',
                              e.target.value
                            )
                          }
                          className="h-10 flex-1 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-primary-500 dark:border-gray-600 dark:bg-gray-900"
                        />

                        <select
                          value={
                            skill.nivel ||
                            'intermediario'
                          }
                          onChange={(e) =>
                            handleUpdateSkill(
                              key,
                              index,
                              'nivel',
                              e.target.value
                            )
                          }
                          className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-primary-500 sm:w-40 dark:border-gray-600 dark:bg-gray-900"
                        >
                          <option value="iniciante">
                            Iniciante
                          </option>

                          <option value="intermediario">
                            Intermediário
                          </option>

                          <option value="avancado">
                            Avançado
                          </option>

                          <option value="especialista">
                            Especialista
                          </option>

                          <option value="mestre">
                            Mestre
                          </option>
                        </select>

                        <Button
                          isIconOnly
                          size="sm"
                          variant="danger"
                          onPress={() =>
                            handleRemoveSkill(
                              key,
                              index
                            )
                          }
                          aria-label="Remover competência"
                        >
                          <Icon icon="mdi:close" />
                        </Button>
                      </div>
                    )
                  )}

                  {skills.length === 0 && (
                    <p className="text-sm text-gray-400">
                      Nenhuma competência
                      adicionada.
                    </p>
                  )}
                </div>
              </div>
            )
          }
        )}

        {/* ======================================================
            IDIOMAS
            ====================================================== */}

        <div>
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-semibold">
              Idiomas
            </h4>

            <Button
              size="sm"
              variant="secondary"
              onPress={handleAddLanguage}
            >
              <Icon icon="mdi:plus" />
              Adicionar
            </Button>
          </div>

          <div className="space-y-2">
            {(
              formData.competencias?.idiomas ||
              []
            ).map((idioma, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
              >
                <input
                  type="text"
                  placeholder="Idioma"
                  value={idioma.idioma || ''}
                  onChange={(e) =>
                    handleUpdateLanguage(
                      index,
                      'idioma',
                      e.target.value
                    )
                  }
                  className="h-10 flex-1 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-primary-500 dark:border-gray-600 dark:bg-gray-900"
                />

                <select
                  value={
                    idioma.nivel ||
                    'intermediario'
                  }
                  onChange={(e) =>
                    handleUpdateLanguage(
                      index,
                      'nivel',
                      e.target.value
                    )
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:border-primary-500 sm:w-40 dark:border-gray-600 dark:bg-gray-900"
                >
                  <option value="basico">
                    Básico
                  </option>

                  <option value="intermediario">
                    Intermediário
                  </option>

                  <option value="avancado">
                    Avançado
                  </option>

                  <option value="fluente">
                    Fluente
                  </option>

                  <option value="nativo">
                    Nativo
                  </option>
                </select>

                <Button
                  isIconOnly
                  size="sm"
                  variant="danger"
                  onPress={() =>
                    handleRemoveLanguage(
                      index
                    )
                  }
                  aria-label="Remover idioma"
                >
                  <Icon icon="mdi:close" />
                </Button>
              </div>
            ))}

            {(
              formData.competencias?.idiomas ||
              []
            ).length === 0 && (
              <p className="text-sm text-gray-400">
                Nenhum idioma adicionado.
              </p>
            )}
          </div>
        </div>
      </div>
    )
  }

  /* ============================================================
     SEÇÃO: CERTIFICADOS
     ============================================================ */

  const renderCertificatesSection = () => (
    <div className="space-y-4">
      {(
        formData.certificados || []
      ).map((cert: any, index: number) => (
        <Card
          key={
            cert.certificadoId || index
          }
          className="border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50"
        >
          <Card.Content className="p-4">
            <div className="mb-4 flex items-start justify-between">
              <h4 className="font-semibold">
                Certificado #{index + 1}
              </h4>

              <Button
                isIconOnly
                size="sm"
                variant="danger"
                onPress={() =>
                  handleRemoveCertificate(
                    index
                  )
                }
                aria-label="Remover certificado"
              >
                <Icon icon="mdi:close" />
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Field
                label="Título"
                value={
                  cert.titulo || ''
                }
                onChange={(e) =>
                  handleUpdateCertificate(
                    index,
                    'titulo',
                    e.target.value
                  )
                }
              />

              <Field
                label="Instituição"
                value={
                  cert.instituicao || ''
                }
                onChange={(e) =>
                  handleUpdateCertificate(
                    index,
                    'instituicao',
                    e.target.value
                  )
                }
              />

              <SelectField
                label="Tipo"
                value={
                  cert.tipo ||
                  'profissional'
                }
                options={[
                  {
                    value: 'academico',
                    label: 'Acadêmico',
                  },
                  {
                    value: 'profissional',
                    label: 'Profissional',
                  },
                  {
                    value: 'tecnico',
                    label: 'Técnico',
                  },
                  {
                    value: 'idioma',
                    label: 'Idioma',
                  },
                  {
                    value: 'outro',
                    label: 'Outro',
                  },
                ]}
                onChange={(value) =>
                  handleUpdateCertificate(
                    index,
                    'tipo',
                    value
                  )
                }
              />

              <Field
                label="Data de Emissão"
                type="date"
                value={
                  cert.dataEmissao || ''
                }
                onChange={(e) =>
                  handleUpdateCertificate(
                    index,
                    'dataEmissao',
                    e.target.value
                  )
                }
              />
            </div>

            <TextAreaField
              label="Descrição"
              value={
                cert.descricao || ''
              }
              onChange={(e) =>
                handleUpdateCertificate(
                  index,
                  'descricao',
                  e.target.value
                )
              }
              rows={3}
              className="mt-4"
            />
          </Card.Content>
        </Card>
      ))}

      <Button
        variant="secondary"
        onPress={handleAddCertificate}
      >
        <Icon icon="mdi:plus" />
        Adicionar Certificado
      </Button>
    </div>
  )

  /* ============================================================
     RENDER DA SEÇÃO
     ============================================================ */

  const renderSection = () => {
    switch (activeSection) {
      case 'pessoais':
        return renderPersonalSection()

      case 'perfil':
        return renderProfileSection()

      case 'experiencia':
        return renderExperienceSection()

      case 'educacao':
        return renderEducationSection()

      case 'competencias':
        return renderSkillsSection()

      case 'certificados':
        return renderCertificatesSection()

      default:
        return null
    }
  }

  /* ============================================================
     NAVEGAÇÃO POR ETAPAS — MESMO PADRÃO DO MODO SIMPLIFICADO
     ============================================================ */

  const currentStep = Math.max(
    0,
    sections.findIndex((section) => section.id === activeSection)
  )

  const totalSteps = sections.length
  const progress = totalSteps > 1
    ? (currentStep / (totalSteps - 1)) * 100
    : 100

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setActiveSection(sections[currentStep - 1].id)
    }
  }

  const handleNextStep = () => {
    if (currentStep < totalSteps - 1) {
      setActiveSection(sections[currentStep + 1].id)
    } else {
      void handleSubmit()
    }
  }

  const handleSaveProgress = () => {
    toast.success('Pode continuar a edição. Não se esqueça de finalizar para guardar o currículo.')
  }

  /* ============================================================
     RENDER FINAL
     ============================================================ */

  return (
    <div className="space-y-6">
      {/* CABEÇALHO */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {editId ? 'Editar Currículo' : 'Criar Currículo'}
          </h2>
          <Chip size="sm" variant="secondary">
            Modo Especialista
          </Chip>
        </div>

        {user && (
          <p className="text-sm text-gray-500">
            {user.nomeCompleto || user.email}
          </p>
        )}
      </div>

      {/* BARRA DE PROGRESSO — PADRÃO DO MODO SIMPLIFICADO */}
      <div className="flex items-center justify-between gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="whitespace-nowrap text-sm font-medium text-gray-500">
          {currentStep + 1} / {totalSteps}
        </span>
      </div>

      {/* INDICADORES DE ETAPAS */}
      <div className="flex items-center gap-2 overflow-x-auto py-2">
        {sections.map((section, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep

          return (
            <div key={section.id} className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveSection(section.id)}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Ir para etapa ${index + 1}: ${section.label}`}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700/50 ${
                  isActive
                    ? 'bg-primary-100 font-semibold text-primary-600 dark:bg-primary-900/30'
                    : isCompleted
                      ? 'text-success-600'
                      : 'text-gray-400'
                }`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  isActive
                    ? 'bg-primary-500 text-white'
                    : isCompleted
                      ? 'bg-success-500 text-white'
                      : 'bg-gray-200 text-gray-500 dark:bg-gray-700'
                }`}>
                  {isCompleted ? <Icon icon="mdi:check" className="text-sm" /> : index + 1}
                </span>
                <span className="hidden md:inline">{section.label}</span>
              </button>

              {index < totalSteps - 1 && (
                <div className={`h-0.5 w-8 ${
                  index < currentStep
                    ? 'bg-success-500'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      {/* CONTEÚDO */}
      <Card className="border border-gray-200/50 bg-white/80 p-6 backdrop-blur-sm dark:border-gray-700/50 dark:bg-gray-800/80">
        <Card.Content className="p-0">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
              <p className="text-sm text-gray-500">Carregando currículo...</p>
            </div>
          ) : (
            renderSection()
          )}
        </Card.Content>
      </Card>

      {/* NAVEGAÇÃO INFERIOR — PADRÃO DO MODO SIMPLIFICADO */}
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <Button
          variant="primary"
          onPress={handlePreviousStep}
          isDisabled={currentStep === 0 || isLoading || isSubmitting}
        >
          <Icon icon="mdi:arrow-left" />
          Anterior
        </Button>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="primary"
            onPress={handleSaveProgress}
            isDisabled={isLoading || isSubmitting}
          >
            <Icon icon="mdi:content-save" />
            Guardar
          </Button>

          <Button
            variant="primary"
            onPress={handleNextStep}
            isDisabled={isLoading || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Icon icon="mdi:loading" className="animate-spin" />
                A processar...
              </>
            ) : currentStep < totalSteps - 1 ? (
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
          </Button>
        </div>
      </div>
    </div>
  )
}
