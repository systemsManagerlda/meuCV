/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import {
  Card,
  Chip,
  Input,
  Select,
  ListBox,
} from '@heroui/react'
import { Icon } from '@iconify/react'

interface StepTemplateProps {
  formData: any
  updateFormData: (data: any) => void
}

interface Template {
  id: string
  nome: string
  descricao: string
  categoria: string
  premium: boolean
  cores: string[]
}

interface SelectOption {
  id: string
  label: string
}

const TEMPLATES: Template[] = [
  {
    id: 'classico',
    nome: 'Clássico',
    descricao: 'Design tradicional e elegante',
    categoria: 'Profissional',
    premium: false,
    cores: ['#2c3e50', '#3498db', '#e74c3c'],
  },
  {
    id: 'moderno',
    nome: 'Moderno',
    descricao: 'Design contemporâneo com cores vibrantes',
    categoria: 'Criativo',
    premium: false,
    cores: ['#6c5ce7', '#00b894', '#fdcb6e'],
  },
  {
    id: 'executivo',
    nome: 'Executivo',
    descricao: 'Design sofisticado para cargos de liderança',
    categoria: 'Profissional',
    premium: true,
    cores: ['#1a1a2e', '#16213e', '#0f3460'],
  },
  {
    id: 'minimalista',
    nome: 'Minimalista',
    descricao: 'Design limpo e focado no conteúdo',
    categoria: 'Moderno',
    premium: false,
    cores: ['#f5f5f5', '#333333', '#e0e0e0'],
  },
  {
    id: 'criativo',
    nome: 'Criativo',
    descricao: 'Design ousado para áreas criativas',
    categoria: 'Criativo',
    premium: true,
    cores: ['#ff6b6b', '#feca57', '#48dbfb'],
  },
  {
    id: 'elegante',
    nome: 'Elegante',
    descricao: 'Design refinado com toques de luxo',
    categoria: 'Profissional',
    premium: true,
    cores: ['#2d3436', '#dfe6e9', '#b2bec3'],
  },
]

const FONTES: SelectOption[] = [
  { id: 'Arial', label: 'Arial' },
  { id: 'Helvetica', label: 'Helvetica' },
  { id: 'Times New Roman', label: 'Times New Roman' },
  { id: 'Georgia', label: 'Georgia' },
  { id: 'Montserrat', label: 'Montserrat' },
  { id: 'Roboto', label: 'Roboto' },
]

const LAYOUTS: SelectOption[] = [
  { id: 'classico', label: 'Clássico' },
  { id: 'moderno', label: 'Moderno' },
  { id: 'criativo', label: 'Criativo' },
  { id: 'executivo', label: 'Executivo' },
  { id: 'minimalista', label: 'Minimalista' },
  { id: 'elegante', label: 'Elegante' },
]

const ESPACAMENTOS: SelectOption[] = [
  { id: 'compacto', label: 'Compacto' },
  { id: 'normal', label: 'Normal' },
  { id: 'confortavel', label: 'Confortável' },
]

const COLUNAS: SelectOption[] = [
  { id: 'uma', label: 'Uma coluna' },
  { id: 'duas', label: 'Duas colunas' },
  { id: 'tres', label: 'Três colunas' },
]

interface SelectFieldProps {
  label: string
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  icon?: string
}

function SelectField({
  label,
  value,
  options,
  onChange,
  icon,
}: SelectFieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
        {icon && (
          <Icon
            icon={icon}
            className="text-base text-[#155bb8]"
          />
        )}

        {label}
      </label>

      <Select
        selectedKey={value || null}
        onSelectionChange={(key) => {
          onChange(key?.toString() || '')
        }}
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

interface ColorFieldProps {
  label: string
  value: string
  fallback: string
  icon: string
  onChange: (value: string) => void
}

function ColorField({
  label,
  value,
  fallback,
  icon,
  onChange,
}: ColorFieldProps) {
  const color = value || fallback

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
        <Icon
          icon={icon}
          className="text-base text-[#155bb8]"
        />

        {label}
      </label>

      <div className="flex min-w-0 items-center gap-3">
        <label className="relative h-11 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <input
            type="color"
            value={color}
            onChange={(e) =>
              onChange(e.target.value)
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />

          <span
            className="absolute inset-1 rounded-lg"
            style={{
              backgroundColor: color,
            }}
          />
        </label>

        <Input
          value={color}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className="min-w-0 flex-1"
          placeholder="#155bb8"
        />
      </div>
    </div>
  )
}

function TemplatePreview({
  template,
}: {
  template: Template
}) {
  return (
    <div className="relative h-36 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-inner dark:border-gray-700 dark:bg-gray-950">
      <div
        className="h-5 w-full"
        style={{
          backgroundColor: template.cores[0],
        }}
      />

      <div className="flex h-[calc(100%-20px)]">
        <div
          className="w-[28%] p-3"
          style={{
            backgroundColor:
              template.cores[1],
          }}
        >
          <div className="mx-auto h-8 w-8 rounded-full bg-white/70" />

          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 rounded bg-white/70" />
            <div className="h-1.5 w-4/5 rounded bg-white/50" />
            <div className="h-1.5 w-3/5 rounded bg-white/50" />
          </div>
        </div>

        <div className="flex-1 p-3">
          <div
            className="h-2.5 w-3/5 rounded"
            style={{
              backgroundColor:
                template.cores[0],
            }}
          />

          <div className="mt-3 space-y-2">
            <div className="h-2 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-2 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-2 w-4/6 rounded bg-gray-200 dark:bg-gray-700" />
          </div>

          <div
            className="mt-4 h-1.5 w-1/3 rounded"
            style={{
              backgroundColor:
                template.cores[2],
            }}
          />

          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="h-8 rounded bg-gray-100 dark:bg-gray-800" />
            <div className="h-8 rounded bg-gray-100 dark:bg-gray-800" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function StepTemplate({
  formData,
  updateFormData,
}: StepTemplateProps) {
  const [selectedTemplate, setSelectedTemplate] =
    useState(
      formData.modelo || 'classico'
    )

  const [design, setDesign] = useState(
    formData.design || {
      corPrincipal: '#2c3e50',
      corSecundaria: '#3498db',
      corDestaque: '#e74c3c',
      corFundo: '#ffffff',
      corTexto: '#333333',

      fonte: {
        primaria: 'Arial',
        secundaria: 'Helvetica',
        titulos: 'Montserrat',
      },

      tamanhoFonte: {
        titulo: 'medio',
        corpo: 'medio',
      },

      layout: 'classico',
      espacamento: 'normal',

      mostrarFotografia: true,
      mostrarEndereco: true,
      mostrarRedesSociais: true,

      colunas: 'duas',

      bordas: {
        tipo: 'linha',
      },

      icones: {
        usar: true,
        estilo: 'padrao',
      },

      barraLateral: {
        visivel: true,
        posicao: 'esquerda',
        cor: '#f8f9fa',
      },

      formatacao: {
        negrito: false,
        italico: false,
        sublinhado: false,
      },
    }
  )

  const handleSelectTemplate = (
    templateId: string
  ) => {
    const template = TEMPLATES.find(
      (item) => item.id === templateId
    )

    if (!template) return

    setSelectedTemplate(templateId)

    const newDesign = {
      ...design,
      corPrincipal:
        template.cores[0] ||
        design.corPrincipal,
      corSecundaria:
        template.cores[1] ||
        design.corSecundaria,
      corDestaque:
        template.cores[2] ||
        design.corDestaque,
      layout: template.id,
    }

    setDesign(newDesign)

    updateFormData({
      modelo: templateId,
      modeloNome: template.nome,
      modeloCategoria: template.categoria,
      isPremium: template.premium,
      design: newDesign,
    })
  }

  const handleDesignChange = (
    field: string,
    value: any
  ) => {
    const newDesign = {
      ...design,
      [field]: value,
    }

    setDesign(newDesign)

    updateFormData({
      design: newDesign,
    })
  }

  const handleNestedDesignChange = (
    section: string,
    field: string,
    value: any
  ) => {
    const newDesign = {
      ...design,
      [section]: {
        ...(design[section] || {}),
        [field]: value,
      },
    }

    setDesign(newDesign)

    updateFormData({
      design: newDesign,
    })
  }

  const selectedTemplateData =
    TEMPLATES.find(
      (template) =>
        template.id === selectedTemplate
    )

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
                  icon="mdi:palette-outline"
                  className="text-3xl text-white"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    Etapa 08
                  </span>

                  <span className="text-xs text-blue-100">
                    Design do currículo
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Modelo e Design
                </h2>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-blue-100">
                  Escolha um modelo profissional e
                  personalize o visual do seu currículo.
                </p>
              </div>
            </div>

            {selectedTemplateData && (
              <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-[11px] uppercase tracking-wider text-blue-100">
                  Modelo atual
                </p>

                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">
                    {selectedTemplateData.nome}
                  </span>

                  {selectedTemplateData.premium && (
                    <Icon
                      icon="mdi:crown"
                      className="text-warning-300"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x dark:divide-gray-800">
          <div className="px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Modelos
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {TEMPLATES.length}
            </p>
          </div>

          <div className="px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Categoria
            </p>

            <p className="mt-1 text-lg font-bold text-[#155bb8]">
              {selectedTemplateData?.categoria ||
                'Profissional'}
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          TÍTULO DA SEÇÃO
          ======================================== */}
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2ff]">
            <Icon
              icon="mdi:view-grid-outline"
              className="text-xl text-[#155bb8]"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Escolha o seu modelo
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Selecione o estilo que melhor representa
              o seu perfil profissional.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================
          TEMPLATES
          ======================================== */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {TEMPLATES.map((template) => {
          const isSelected =
            selectedTemplate === template.id

          return (
            <button
              key={template.id}
              type="button"
              onClick={() =>
                handleSelectTemplate(
                  template.id
                )
              }
              className={`group w-full text-left outline-none transition-all duration-300 ${
                isSelected
                  ? 'scale-[1.01]'
                  : 'hover:-translate-y-1'
              }`}
            >
              <Card
                className={`h-full overflow-hidden border bg-white shadow-sm transition-all duration-300 dark:bg-gray-900 ${
                  isSelected
                    ? 'border-2 border-[#155bb8] shadow-lg shadow-[#155bb8]/10'
                    : 'border-gray-200 hover:border-[#155bb8]/40 hover:shadow-md dark:border-gray-800'
                }`}
              >
                <div className="p-4 sm:p-5">
                  {/* Preview */}
                  <div className="relative">
                    <TemplatePreview
                      template={template}
                    />

                    {isSelected && (
                      <div className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#155bb8] shadow-md">
                        <Icon
                          icon="mdi:check"
                          className="text-lg text-white"
                        />
                      </div>
                    )}

                    {template.premium && (
                      <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#111827]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                        <Icon
                          icon="mdi:crown"
                          className="text-warning-300"
                        />

                        Premium
                      </div>
                    )}
                  </div>

                  {/* Informações */}
                  <div className="mt-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">
                          {template.nome}
                        </h4>

                        <p className="mt-1 text-sm leading-5 text-gray-500 dark:text-gray-400">
                          {template.descricao}
                        </p>
                      </div>

                      {isSelected && (
                        <Icon
                          icon="mdi:check-circle"
                          className="shrink-0 text-xl text-[#155bb8]"
                        />
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <Chip
                        size="sm"
                        variant="soft"
                      >
                        {template.categoria}
                      </Chip>

                      <div className="flex items-center gap-1.5">
                        {template.cores.map(
                          (cor, index) => (
                            <span
                              key={`${template.id}-cor-${index}`}
                              className="h-5 w-5 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-200 dark:border-gray-900 dark:ring-gray-700"
                              style={{
                                backgroundColor:
                                  cor,
                              }}
                              title={cor}
                            />
                          )
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#eaf2ff] px-3 py-2 text-xs font-medium text-[#155bb8] dark:bg-blue-950/30 dark:text-blue-300">
                        <Icon icon="mdi:check-circle-outline" />

                        Modelo selecionado
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </button>
          )
        })}
      </div>

      {/* ========================================
          PERSONALIZAÇÃO
          ======================================== */}
      <Card className="overflow-hidden border border-gray-200 shadow-sm dark:border-gray-800">
        <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-5 dark:border-gray-800 dark:bg-gray-900/70 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ff]">
              <Icon
                icon="mdi:tune-variant"
                className="text-xl text-[#155bb8]"
              />
            </div>

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                Personalização do Design
              </h3>

              <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                Ajuste as cores, tipografia e estrutura
                do seu currículo.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-7 p-5 sm:p-6">
          {/* ======================================
              CORES
              ====================================== */}
          <section>
            <div className="mb-4 flex items-center gap-2">
              <Icon
                icon="mdi:palette-outline"
                className="text-lg text-[#155bb8]"
              />

              <h4 className="font-semibold text-gray-900 dark:text-white">
                Cores
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <ColorField
                label="Cor Principal"
                value={design.corPrincipal}
                fallback="#155bb8"
                icon="mdi:format-color-fill"
                onChange={(value) =>
                  handleDesignChange(
                    'corPrincipal',
                    value
                  )
                }
              />

              <ColorField
                label="Cor Secundária"
                value={design.corSecundaria}
                fallback="#3498db"
                icon="mdi:palette-swatch-outline"
                onChange={(value) =>
                  handleDesignChange(
                    'corSecundaria',
                    value
                  )
                }
              />

              <ColorField
                label="Cor de Destaque"
                value={design.corDestaque}
                fallback="#e74c3c"
                icon="mdi:star-four-points-outline"
                onChange={(value) =>
                  handleDesignChange(
                    'corDestaque',
                    value
                  )
                }
              />

              <ColorField
                label="Cor do Texto"
                value={design.corTexto}
                fallback="#333333"
                icon="mdi:format-color-text"
                onChange={(value) =>
                  handleDesignChange(
                    'corTexto',
                    value
                  )
                }
              />
            </div>

            {/* Preview das cores */}
            <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Pré-visualização das cores
              </div>

              <div className="flex h-14">
                <div
                  className="flex flex-1 items-center justify-center text-xs font-semibold text-white"
                  style={{
                    backgroundColor:
                      design.corPrincipal ||
                      '#155bb8',
                  }}
                >
                  Principal
                </div>

                <div
                  className="flex flex-1 items-center justify-center text-xs font-semibold text-white"
                  style={{
                    backgroundColor:
                      design.corSecundaria ||
                      '#3498db',
                  }}
                >
                  Secundária
                </div>

                <div
                  className="flex flex-1 items-center justify-center text-xs font-semibold text-white"
                  style={{
                    backgroundColor:
                      design.corDestaque ||
                      '#e74c3c',
                  }}
                >
                  Destaque
                </div>
              </div>
            </div>
          </section>

          {/* ======================================
              TIPOGRAFIA E ESTRUTURA
              ====================================== */}
          <section className="border-t border-gray-100 pt-7 dark:border-gray-800">
            <div className="mb-4 flex items-center gap-2">
              <Icon
                icon="mdi:format-font"
                className="text-lg text-[#155bb8]"
              />

              <h4 className="font-semibold text-gray-900 dark:text-white">
                Tipografia e Estrutura
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <SelectField
                label="Fonte Principal"
                value={
                  design.fonte?.primaria ||
                  'Arial'
                }
                options={FONTES}
                icon="mdi:format-font"
                onChange={(value) =>
                  handleNestedDesignChange(
                    'fonte',
                    'primaria',
                    value
                  )
                }
              />

              <SelectField
                label="Fonte dos Títulos"
                value={
                  design.fonte?.titulos ||
                  'Montserrat'
                }
                options={FONTES}
                icon="mdi:format-title"
                onChange={(value) =>
                  handleNestedDesignChange(
                    'fonte',
                    'titulos',
                    value
                  )
                }
              />

              <SelectField
                label="Layout"
                value={
                  design.layout || 'classico'
                }
                options={LAYOUTS}
                icon="mdi:view-dashboard-outline"
                onChange={(value) =>
                  handleDesignChange(
                    'layout',
                    value
                  )
                }
              />

              <SelectField
                label="Espaçamento"
                value={
                  design.espacamento ||
                  'normal'
                }
                options={ESPACAMENTOS}
                icon="mdi:format-line-spacing"
                onChange={(value) =>
                  handleDesignChange(
                    'espacamento',
                    value
                  )
                }
              />

              <SelectField
                label="Número de Colunas"
                value={
                  design.colunas || 'duas'
                }
                options={COLUNAS}
                icon="mdi:view-column-outline"
                onChange={(value) =>
                  handleDesignChange(
                    'colunas',
                    value
                  )
                }
              />
            </div>
          </section>

          {/* ======================================
              INFORMAÇÕES DO CURRÍCULO
              ====================================== */}
          <section className="border-t border-gray-100 pt-7 dark:border-gray-800">
            <div className="mb-4 flex items-center gap-2">
              <Icon
                icon="mdi:eye-outline"
                className="text-lg text-[#155bb8]"
              />

              <h4 className="font-semibold text-gray-900 dark:text-white">
                Elementos do Currículo
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-gray-50/70 p-4 transition hover:border-[#155bb8]/40 dark:border-gray-700 dark:bg-gray-800/40">
                <div className="flex items-center gap-3">
                  <Icon
                    icon="mdi:camera-outline"
                    className="text-xl text-[#155bb8]"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Fotografia
                    </p>

                    <p className="text-xs text-gray-500">
                      Mostrar foto
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={
                    design.mostrarFotografia !==
                    false
                  }
                  onChange={(e) =>
                    handleDesignChange(
                      'mostrarFotografia',
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#155bb8]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-gray-50/70 p-4 transition hover:border-[#155bb8]/40 dark:border-gray-700 dark:bg-gray-800/40">
                <div className="flex items-center gap-3">
                  <Icon
                    icon="mdi:map-marker-outline"
                    className="text-xl text-[#155bb8]"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Endereço
                    </p>

                    <p className="text-xs text-gray-500">
                      Mostrar localização
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={
                    design.mostrarEndereco !==
                    false
                  }
                  onChange={(e) =>
                    handleDesignChange(
                      'mostrarEndereco',
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#155bb8]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-gray-200 bg-gray-50/70 p-4 transition hover:border-[#155bb8]/40 dark:border-gray-700 dark:bg-gray-800/40">
                <div className="flex items-center gap-3">
                  <Icon
                    icon="mdi:share-variant-outline"
                    className="text-xl text-[#155bb8]"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Redes Sociais
                    </p>

                    <p className="text-xs text-gray-500">
                      Mostrar contactos
                    </p>
                  </div>
                </div>

                <input
                  type="checkbox"
                  checked={
                    design.mostrarRedesSociais !==
                    false
                  }
                  onChange={(e) =>
                    handleDesignChange(
                      'mostrarRedesSociais',
                      e.target.checked
                    )
                  }
                  className="h-4 w-4 accent-[#155bb8]"
                />
              </label>
            </div>
          </section>
        </div>
      </Card>

      {/* ========================================
          MODELO PREMIUM
          ======================================== */}
      {selectedTemplateData?.premium && (
        <Card className="overflow-hidden border border-warning-200 shadow-sm dark:border-warning-900/40">
          <div className="flex items-start gap-4 bg-gradient-to-r from-warning-50 to-white p-5 dark:from-warning-950/30 dark:to-gray-900 sm:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warning-100 dark:bg-warning-900/30">
              <Icon
                icon="mdi:crown"
                className="text-xl text-warning-600 dark:text-warning-400"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Modelo Premium selecionado
                </h3>

                <Chip
                  size="sm"
                  variant="soft"
                >
                  Premium
                </Chip>
              </div>

              <p className="mt-1 text-sm leading-5 text-gray-600 dark:text-gray-400">
                O modelo{' '}
                <strong>
                  {selectedTemplateData.nome}
                </strong>{' '}
                está disponível nos planos
                Profissional e Premium.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* ========================================
          DICA
          ======================================== */}
      <div className="rounded-xl border border-[#155bb8]/10 bg-[#eaf2ff]/60 p-4 dark:border-blue-900/40 dark:bg-blue-950/20 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-blue-900/40">
            <Icon
              icon="mdi:lightbulb-on-outline"
              className="text-lg text-[#155bb8]"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#0c3f83] dark:text-blue-300">
              Dica de design
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-400">
              Para um currículo profissional,
              prefira cores com bom contraste, uma
              tipografia simples e um layout que não
              prejudique a leitura das suas
              informações.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}