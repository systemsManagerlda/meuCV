/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import {
  Input,
  Select,
  Button,
  Card,
  TextArea,
  ListBox,
} from '@heroui/react'
import { Icon } from '@iconify/react'

interface StepSkillsProps {
  formData: any
  updateFormData: (data: any) => void
}

interface SelectOption {
  id: string
  label: string
}

interface SelectFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  placeholder?: string
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200">
        {label}
      </label>

      <Select
        selectedKey={value || null}
        onSelectionChange={(key) => {
          onChange(key?.toString() || '')
        }}
        placeholder={placeholder}
        className="w-full"
      >
        <Select.Trigger className="h-11 w-full">
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>

        <Select.Popover>
          <ListBox>
            {options.map((option) => (
              <ListBox.Item
                key={option.id}
                id={option.id}
                textValue={option.label}
              >
                {option.label}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  )
}

function SectionIcon({
  icon,
  className = '',
}: {
  icon: string
  className?: string
}) {
  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155bb8] dark:bg-blue-950/40 dark:text-blue-300 ${className}`}
    >
      <Icon icon={icon} className="text-xl" />
    </div>
  )
}

const categoriaOptions: SelectOption[] = [
  {
    id: 'tecnica',
    label: 'Competência Técnica',
  },
  {
    id: 'pessoal',
    label: 'Competência Pessoal',
  },
  {
    id: 'informatica',
    label: 'Programas Informáticos',
  },
]

const nivelCompetenciaOptions: SelectOption[] = [
  {
    id: 'iniciante',
    label: 'Iniciante',
  },
  {
    id: 'intermediario',
    label: 'Intermediário',
  },
  {
    id: 'avancado',
    label: 'Avançado',
  },
  {
    id: 'especialista',
    label: 'Especialista',
  },
  {
    id: 'mestre',
    label: 'Mestre',
  },
]

const nivelIdiomaOptions: SelectOption[] = [
  {
    id: 'basico',
    label: 'Básico',
  },
  {
    id: 'intermediario',
    label: 'Intermediário',
  },
  {
    id: 'avancado',
    label: 'Avançado',
  },
  {
    id: 'fluente',
    label: 'Fluente',
  },
  {
    id: 'nativo',
    label: 'Nativo',
  },
]

const categoryKeys = [
  {
    key: 'tecnicas',
    label: 'Competências Técnicas',
    icon: 'mdi:tools',
    description:
      'Conhecimentos específicos da sua área profissional.',
  },
  {
    key: 'pessoais',
    label: 'Competências Pessoais',
    icon: 'mdi:account-star-outline',
    description:
      'Características e capacidades comportamentais.',
  },
  {
    key: 'programasInformaticos',
    label: 'Programas Informáticos',
    icon: 'mdi:monitor-shimmer',
    description:
      'Ferramentas e softwares que você domina.',
  },
]

export default function StepSkills({
  formData,
  updateFormData,
}: StepSkillsProps) {
  const [skill, setSkill] = useState({
    nome: '',
    categoria: 'tecnica',
    nivel: 'intermediario',
  })

  const [idioma, setIdioma] = useState({
    nome: '',
    nivel: 'intermediario',
  })

  const [observacoes, setObservacoes] = useState('')

  const competencias = formData.competencias || {
    tecnicas: [],
    pessoais: [],
    programasInformaticos: [],
    idiomas: [],
  }

  const totalTecnicas = competencias.tecnicas?.length || 0
  const totalPessoais = competencias.pessoais?.length || 0
  const totalInformatica =
    competencias.programasInformaticos?.length || 0
  const totalIdiomas = competencias.idiomas?.length || 0

  const totalCompetencias =
    totalTecnicas + totalPessoais + totalInformatica

  const totalItens = totalCompetencias + totalIdiomas

  const handleAddSkill = () => {
    const nome = skill.nome.trim()

    if (!nome) return

    const categoryMap: Record<string, string> = {
      tecnica: 'tecnicas',
      pessoal: 'pessoais',
      informatica: 'programasInformaticos',
    }

    const categoryKey =
      categoryMap[skill.categoria] || 'tecnicas'

    const currentItems = competencias[categoryKey] || []

    const alreadyExists = currentItems.some(
      (item: any) =>
        item.nome?.trim().toLowerCase() ===
        nome.toLowerCase()
    )

    if (alreadyExists) return

    const newSkill = {
      nome,
      categoria: skill.categoria,
      nivel: skill.nivel,
    }

    updateFormData({
      competencias: {
        ...competencias,
        [categoryKey]: [...currentItems, newSkill],
      },
    })

    setSkill({
      nome: '',
      categoria: 'tecnica',
      nivel: 'intermediario',
    })
  }

  const handleRemoveSkill = (
    categoryKey: string,
    skillName: string
  ) => {
    updateFormData({
      competencias: {
        ...competencias,
        [categoryKey]: (
          competencias[categoryKey] || []
        ).filter(
          (item: any) => item.nome !== skillName
        ),
      },
    })
  }

  const handleAddIdioma = () => {
    const nome = idioma.nome.trim()

    if (!nome) return

    const currentIdiomas = competencias.idiomas || []

    const alreadyExists = currentIdiomas.some(
      (item: any) =>
        item.idioma?.trim().toLowerCase() ===
        nome.toLowerCase()
    )

    if (alreadyExists) return

    updateFormData({
      competencias: {
        ...competencias,
        idiomas: [
          ...currentIdiomas,
          {
            idioma: nome,
            nivel: idioma.nivel,
          },
        ],
      },
    })

    setIdioma({
      nome: '',
      nivel: 'intermediario',
    })
  }

  const handleRemoveIdioma = (idiomaName: string) => {
    updateFormData({
      competencias: {
        ...competencias,
        idiomas: (competencias.idiomas || []).filter(
          (item: any) => item.idioma !== idiomaName
        ),
      },
    })
  }

  const getNivelLabel = (nivel: string) => {
    const labels: Record<string, string> = {
      iniciante: 'Iniciante',
      basico: 'Básico',
      intermediario: 'Intermediário',
      avancado: 'Avançado',
      especialista: 'Especialista',
      mestre: 'Mestre',
      fluente: 'Fluente',
      nativo: 'Nativo',
    }

    return labels[nivel] || nivel
  }

  return (
    <div className="w-full space-y-6">
      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c3f83] via-[#155bb8] to-[#2878dc] p-6 text-white shadow-xl md:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-blue-300/10 blur-2xl" />

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <Icon
                icon="mdi:star-shooting-outline"
                className="text-3xl"
              />
            </div>

            <div className="min-w-0">
              <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                Etapa 04
              </div>

              <h2 className="text-2xl font-bold md:text-3xl">
                Competências
              </h2>

              <p className="mt-1 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
                Destaque as competências, ferramentas e idiomas
                que fortalecem o seu perfil profissional.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <Icon
              icon="mdi:chart-donut"
              className="text-2xl"
            />

            <div>
              <div className="text-2xl font-bold">
                {totalItens}
              </div>

              <div className="text-xs text-blue-100">
                itens adicionados
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          RESUMO
      ====================================================== */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="min-w-0 border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:tools" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {totalTecnicas}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Técnicas
            </p>
          </div>
        </Card>

        <Card className="min-w-0 border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:account-heart-outline" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {totalPessoais}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Pessoais
            </p>
          </div>
        </Card>

        <Card className="min-w-0 border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:monitor-shimmer" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {totalInformatica}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Informática
            </p>
          </div>
        </Card>

        <Card className="min-w-0 border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:translate" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {totalIdiomas}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Idiomas
            </p>
          </div>
        </Card>
      </div>

      {/* =====================================================
          COMPETÊNCIAS ADICIONADAS
      ====================================================== */}
      {totalCompetencias > 0 && (
        <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-gray-800 dark:bg-gray-800/30 md:px-6">
            <div className="flex items-center gap-3">
              <SectionIcon icon="mdi:check-decagram-outline" />

              <div className="min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Competências adicionadas
                </h3>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Estas informações aparecerão no seu currículo.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-7 p-5 md:p-6">
            {categoryKeys.map(
              ({ key, label, icon, description }) => {
                const items = competencias[key] || []

                if (items.length === 0) return null

                return (
                  <div key={key}>
                    <div className="mb-4 flex items-start gap-3">
                      <SectionIcon
                        icon={icon}
                        className="h-9 w-9"
                      />

                      <div className="min-w-0">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {label}
                        </h4>

                        <p className="mt-0.5 text-xs leading-5 text-gray-500 dark:text-gray-400">
                          {description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item: any) => (
                        <div
                          key={`${key}-${item.nome}`}
                          className="flex min-w-0 items-center justify-between rounded-xl border border-blue-100 bg-blue-50/60 transition hover:border-blue-200 hover:bg-blue-50 dark:border-blue-900/50 dark:bg-blue-950/30 dark:hover:border-blue-800"
                        >
                          <div className="min-w-0 flex-1 px-3 py-3">
                            <p className="truncate text-sm font-semibold text-[#0c3f83] dark:text-blue-200">
                              {item.nome}
                            </p>

                            <p className="mt-0.5 text-[11px] text-blue-700/70 dark:text-blue-300/70">
                              {getNivelLabel(item.nivel)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveSkill(
                                key,
                                item.nome
                              )
                            }
                            className="flex h-12 w-10 shrink-0 items-center justify-center border-l border-blue-100 text-gray-400 transition hover:bg-red-50 hover:text-red-500 dark:border-blue-900/50 dark:hover:bg-red-950/30"
                            aria-label={`Remover ${item.nome}`}
                          >
                            <Icon
                              icon="mdi:close"
                              className="text-lg"
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              }
            )}
          </div>
        </Card>
      )}

      {/* =====================================================
          ADICIONAR COMPETÊNCIA
      ====================================================== */}
      <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white px-5 py-5 dark:border-blue-900/30 dark:from-blue-950/30 dark:to-gray-900 md:px-6">
          <div className="flex items-center gap-3">
            <SectionIcon icon="mdi:plus-circle-outline" />

            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Adicionar competência
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Informe uma competência por vez.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-6">
          {/* Campos alinhados */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
            {/* Competência */}
            <div className="flex min-w-0 flex-col gap-2">
              <label className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200">
                Competência
              </label>

              <Input
                placeholder="Ex.: JavaScript, Liderança..."
                value={skill.nome}
                onChange={(e) =>
                  setSkill({
                    ...skill,
                    nome: e.target.value,
                  })
                }
                className="w-full"
              />
            </div>

            {/* Categoria */}
            <SelectField
              label="Categoria"
              value={skill.categoria}
              onChange={(value) =>
                setSkill({
                  ...skill,
                  categoria: value,
                })
              }
              options={categoriaOptions}
              placeholder="Selecione"
            />

            {/* Nível */}
            <SelectField
              label="Nível"
              value={skill.nivel}
              onChange={(value) =>
                setSkill({
                  ...skill,
                  nivel: value,
                })
              }
              options={nivelCompetenciaOptions}
              placeholder="Selecione"
            />
          </div>

          {/* Botão */}
          <div className="mt-6 flex justify-end border-t border-gray-100 pt-5 dark:border-gray-800">
            <Button
              variant="primary"
              onPress={handleAddSkill}
              isDisabled={!skill.nome.trim()}
              className="w-full sm:w-auto"
            >
              <Icon icon="mdi:plus" />
              Adicionar Competência
            </Button>
          </div>
        </div>
      </Card>

      {/* =====================================================
          IDIOMAS
      ====================================================== */}
      <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white px-5 py-5 dark:border-blue-900/30 dark:from-blue-950/30 dark:to-gray-900 md:px-6">
          <div className="flex items-center gap-3">
            <SectionIcon icon="mdi:translate" />

            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Idiomas
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Adicione os idiomas que domina e indique o seu
                nível.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-6">
          {/* Idiomas existentes */}
          {totalIdiomas > 0 && (
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {competencias.idiomas.map((item: any) => (
                <div
                  key={item.idioma}
                  className="flex min-w-0 items-center justify-between rounded-2xl border border-blue-100 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/20"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#155bb8] shadow-sm dark:bg-gray-900">
                      <Icon
                        icon="mdi:translate"
                        className="text-xl"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-gray-900 dark:text-white">
                        {item.idioma}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                        {getNivelLabel(item.nivel)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleRemoveIdioma(item.idioma)
                    }
                    className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30"
                    aria-label={`Remover ${item.idioma}`}
                  >
                    <Icon
                      icon="mdi:close"
                      className="text-lg"
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Formulário de idioma */}
          <div className="rounded-2xl border border-dashed border-blue-200 bg-gray-50/70 p-5 dark:border-blue-900/50 dark:bg-gray-800/20 md:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-[1.4fr_1fr]">
              {/* Idioma */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200">
                  Idioma
                </label>

                <Input
                  placeholder="Ex.: Português, Inglês..."
                  value={idioma.nome}
                  onChange={(e) =>
                    setIdioma({
                      ...idioma,
                      nome: e.target.value,
                    })
                  }
                  className="w-full"
                />
              </div>

              {/* Nível */}
              <SelectField
                label="Nível de domínio"
                value={idioma.nivel}
                onChange={(value) =>
                  setIdioma({
                    ...idioma,
                    nivel: value,
                  })
                }
                options={nivelIdiomaOptions}
                placeholder="Selecione"
              />
            </div>

            <div className="mt-6 flex justify-end border-t border-gray-200 pt-5 dark:border-gray-700">
              <Button
                variant="secondary"
                onPress={handleAddIdioma}
                isDisabled={!idioma.nome.trim()}
                className="w-full sm:w-auto"
              >
                <Icon icon="mdi:plus" />
                Adicionar Idioma
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* =====================================================
          OBSERVAÇÕES
      ====================================================== */}
      <Card className="border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="p-5 md:p-6">
          <div className="mb-4 flex items-start gap-3">
            <SectionIcon icon="mdi:text-box-edit-outline" />

            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Observações
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Adicione informações complementares sobre suas
                competências.
              </p>
            </div>
          </div>

          <TextArea
            placeholder="Ex.: Possuo experiência avançada em ferramentas de gestão, análise de dados e trabalho em equipa..."
            value={observacoes}
            onChange={(e) =>
              setObservacoes(e.target.value)
            }
            className="min-h-28 w-full"
          />
        </div>
      </Card>

      {/* =====================================================
          DICA PROFISSIONAL
      ====================================================== */}
      <div className="flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#155bb8] shadow-sm dark:bg-gray-900">
          <Icon
            icon="mdi:lightbulb-on-outline"
            className="text-xl"
          />
        </div>

        <div className="min-w-0">
          <h4 className="font-semibold text-[#0c3f83] dark:text-blue-200">
            Dica profissional
          </h4>

          <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
            Priorize competências relevantes para a vaga ou
            área em que pretende trabalhar. Evite adicionar
            competências que não consegue demonstrar na
            prática.
          </p>
        </div>
      </div>
    </div>
  )
}