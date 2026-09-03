/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React, { useState } from 'react'
import {
  Input,
  Select,
  Button,
  Card,
  Chip,
  TextArea,
  Switch,
  ListBox,
} from '@heroui/react'
import { Icon } from '@iconify/react'
import {
  TIPOS_EXPERIENCIA,
  REGIMES_TRABALHO,
} from '@/lib/constants'
import { useIA } from '@/hooks/useIA'

interface StepExperienceProps {
  formData: any
  updateFormData: (data: any) => void
}

interface Experience {
  experienceId: string
  empresa: string
  cargo: string
  setor: string
  dataInicio?: string | Date
  dataFim?: string | Date
  empregoAtual: boolean
  descricao: string
  tipoExperiencia: string
  regime: string
}

/* =========================================================
   SELECT FIELD
========================================================= */

interface SelectFieldProps {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  icon: string
  options: Array<{
    id: string
    label: string
  }>
  description?: string
}

function SelectField({
  id,
  label,
  placeholder,
  value,
  onChange,
  icon,
  options,
  description,
}: SelectFieldProps) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center gap-2">
        <span
          className="
            flex size-8 shrink-0 items-center justify-center
            rounded-lg
            bg-[#155bb8]/10
            text-[#155bb8]
            transition-all
            group-focus-within:bg-[#155bb8]
            group-focus-within:text-white
          "
        >
          <Icon
            icon={icon}
            className="size-4"
          />
        </span>

        <div>
          <label
            htmlFor={id}
            className="
              block
              text-sm
              font-semibold
              text-foreground
            "
          >
            {label}
          </label>

          {description && (
            <span className="text-[11px] text-default-400">
              {description}
            </span>
          )}
        </div>
      </div>

      <Select
        id={id}
        placeholder={placeholder}
        selectedKey={value || null}
        onSelectionChange={(key) => {
          onChange(key?.toString() || '')
        }}
        className="w-full"
      >
        <Select.Trigger className="w-full">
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

/* =========================================================
   CAMPO COM ÍCONE
========================================================= */

interface FieldProps {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  icon: string
  type?: string
  description?: string
}

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  icon,
  type = 'text',
  description,
}: FieldProps) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center gap-2">
        <span
          className="
            flex size-8 shrink-0 items-center justify-center
            rounded-lg
            bg-[#155bb8]/10
            text-[#155bb8]
            transition-all
            group-focus-within:bg-[#155bb8]
            group-focus-within:text-white
          "
        >
          <Icon
            icon={icon}
            className="size-4"
          />
        </span>

        <div>
          <label
            htmlFor={id}
            className="
              block
              text-sm
              font-semibold
              text-foreground
            "
          >
            {label}
          </label>

          {description && (
            <span className="text-[11px] text-default-400">
              {description}
            </span>
          )}
        </div>
      </div>

      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(
          e: React.ChangeEvent<HTMLInputElement>
        ) => onChange(e.target.value)}
        className="w-full"
      />
    </div>
  )
}

/* =========================================================
   COMPONENTE PRINCIPAL
========================================================= */

export default function StepExperience({
  formData,
  updateFormData,
}: StepExperienceProps) {
  const {
    improveText,
    isLoading,
  } = useIA()

  const [experience, setExperience] = useState({
    empresa: '',
    cargo: '',
    setor: '',
    dataInicio: '',
    dataFim: '',
    empregoAtual: false,
    descricao: '',
    tipoExperiencia: 'profissional',
    regime: 'tempo_integral',
  })

  const [improving, setImproving] =
    useState(false)

  const experiences: Experience[] =
    formData.experienciaProfissional || []

  /* =======================================================
     ADICIONAR EXPERIÊNCIA
  ======================================================= */

  const handleAddExperience = () => {
    if (
      !experience.empresa.trim() ||
      !experience.cargo.trim()
    ) {
      return
    }

    const newExperience: Experience = {
      experienceId: `exp-${Date.now()}`,
      empresa: experience.empresa.trim(),
      cargo: experience.cargo.trim(),
      setor: experience.setor.trim(),
      dataInicio: experience.dataInicio
        ? new Date(experience.dataInicio)
        : undefined,
      dataFim:
        experience.dataFim &&
        !experience.empregoAtual
          ? new Date(experience.dataFim)
          : undefined,
      empregoAtual:
        experience.empregoAtual,
      descricao: experience.descricao.trim(),
      tipoExperiencia:
        experience.tipoExperiencia,
      regime: experience.regime,
    }

    updateFormData({
      experienciaProfissional: [
        ...experiences,
        newExperience,
      ],
    })

    setExperience({
      empresa: '',
      cargo: '',
      setor: '',
      dataInicio: '',
      dataFim: '',
      empregoAtual: false,
      descricao: '',
      tipoExperiencia: 'profissional',
      regime: 'tempo_integral',
    })
  }

  /* =======================================================
     REMOVER EXPERIÊNCIA
  ======================================================= */

  const handleRemoveExperience = (
    experienceId: string
  ) => {
    updateFormData({
      experienciaProfissional:
        experiences.filter(
          (item) =>
            item.experienceId !==
            experienceId
        ),
    })
  }

  /* =======================================================
     MELHORAR DESCRIÇÃO COM IA
  ======================================================= */

  const handleImproveDescription =
    async () => {
      if (
        !experience.descricao.trim() ||
        !formData.curriculoId
      ) {
        return
      }

      try {
        setImproving(true)

        const improved =
          await improveText(
            formData.curriculoId,
            'descricao_experiencia',
            experience.descricao,
            {
              cargo: experience.cargo,
              empresa:
                experience.empresa,
            }
          )

        setExperience({
          ...experience,
          descricao: improved,
        })
      } catch (error) {
        console.error(
          'Erro ao melhorar descrição:',
          error
        )
      } finally {
        setImproving(false)
      }
    }

  /* =======================================================
     LABEL DO TIPO
  ======================================================= */

  const getTipoLabel = (
    tipo: string
  ) => {
    const labels: Record<
      string,
      string
    > = {
      profissional:
        'Profissional',
      estagio:
        'Estágio',
      voluntario:
        'Voluntário',
      freelancer:
        'Freelancer',
      empreendedor:
        'Empreendedor',
    }

    return labels[tipo] || tipo
  }

  /* =======================================================
     LABEL DO REGIME
  ======================================================= */

  const getRegimeLabel = (
    regime: string
  ) => {
    const labels: Record<
      string,
      string
    > = {
      tempo_integral:
        'Tempo Integral',
      meio_periodo:
        'Meio Período',
      remoto:
        'Remoto',
      hibrido:
        'Híbrido',
    }

    return labels[regime] || regime
  }

  /* =======================================================
     FORMATAÇÃO DE DATAS
  ======================================================= */

  const formatDate = (
    value?: string | Date
  ) => {
    if (!value) {
      return ''
    }

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) {
      return ''
    }

    return date.toLocaleDateString(
      'pt-PT',
      {
        month: 'short',
        year: 'numeric',
      }
    )
  }

  /* =======================================================
     PROGRESSO
  ======================================================= */

  const fields = [
    experience.empresa,
    experience.cargo,
    experience.setor,
    experience.dataInicio,
    experience.tipoExperiencia,
    experience.regime,
    experience.descricao,
  ]

  const fieldsFilled =
    fields.filter(Boolean).length

  const completion = Math.round(
    (fieldsFilled / fields.length) * 100
  )

  /* =======================================================
     OPÇÕES
  ======================================================= */

  const tipoOptions =
    TIPOS_EXPERIENCIA.map(
      (tipo) => ({
        id: tipo,
        label: getTipoLabel(tipo),
      })
    )

  const regimeOptions =
    REGIMES_TRABALHO.map(
      (regime) => ({
        id: regime,
        label: getRegimeLabel(regime),
      })
    )

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <section
      className="
        mx-auto
        w-full
        max-w-5xl
        space-y-6
      "
    >

      {/* =====================================================
          CABEÇALHO
      ===================================================== */}

      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-[#155bb8]/15
          bg-gradient-to-br
          from-[#155bb8]
          via-[#1457b8]
          to-[#0c3f83]
          p-6
          text-white
          shadow-xl
          shadow-[#155bb8]/10
          sm:p-8
        "
      >

        <div
          className="
            pointer-events-none
            absolute
            -right-16
            -top-20
            size-56
            rounded-full
            bg-white/10
            blur-2xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-20
            left-1/3
            size-48
            rounded-full
            bg-white/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            flex
            flex-col
            gap-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          {/* Título */}

          <div className="flex items-start gap-4">

            <div
              className="
                flex
                size-14
                shrink-0
                items-center
                justify-center
                rounded-2xl
                bg-white/15
                ring-1
                ring-white/20
                backdrop-blur
              "
            >
              <Icon
                icon="solar:case-bold"
                className="size-7"
              />
            </div>

            <div>

              <p
                className="
                  mb-1
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-blue-100
                "
              >
                Etapa 03
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  sm:text-3xl
                "
              >
                Experiência Profissional
              </h2>

              <p
                className="
                  mt-1
                  max-w-xl
                  text-sm
                  leading-6
                  text-blue-50/85
                "
              >
                Apresente a sua experiência,
                responsabilidades e principais
                conquistas profissionais.
              </p>

            </div>
          </div>

          {/* Estatísticas */}

          <div
            className="
              min-w-[180px]
              rounded-2xl
              border
              border-white/15
              bg-white/10
              p-4
              backdrop-blur
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  flex
                  size-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-white/10
                "
              >
                <Icon
                  icon="solar:briefcase-bold"
                  className="size-5"
                />
              </div>

              <div>

                <p className="text-2xl font-bold">
                  {experiences.length}
                </p>

                <p className="text-xs text-blue-100/80">
                  {experiences.length === 1
                    ? 'Experiência adicionada'
                    : 'Experiências adicionadas'}
                </p>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* =====================================================
          EXPERIÊNCIAS ADICIONADAS
      ===================================================== */}

      {experiences.length > 0 && (
        <div
          className="
            rounded-3xl
            border
            border-default-200
            bg-background
            p-5
            shadow-sm
            sm:p-7
          "
        >

          <div
            className="
              mb-6
              flex
              flex-col
              gap-3
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  flex
                  size-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#155bb8]/10
                  text-[#155bb8]
                "
              >
                <Icon
                  icon="solar:checklist-bold"
                  className="size-5"
                />
              </div>

              <div>

                <h3
                  className="
                    font-bold
                    text-foreground
                  "
                >
                  Experiências adicionadas
                </h3>

                <p
                  className="
                    text-xs
                    text-default-500
                  "
                >
                  O seu percurso profissional.
                </p>

              </div>

            </div>

            <Chip
              size="sm"
              variant="soft"
            >
              {experiences.length}{' '}
              {experiences.length === 1
                ? 'registo'
                : 'registos'}
            </Chip>

          </div>

          <div className="space-y-4">

            {experiences.map(
              (exp, index) => (

                <Card
                  key={exp.experienceId}
                  className="
                    overflow-hidden
                    border
                    border-default-200
                    bg-default-50/50
                    transition-all
                    hover:border-[#155bb8]/30
                    hover:shadow-md
                    dark:bg-default-50/5
                  "
                >

                  <div className="p-5">

                    <div
                      className="
                        flex
                        flex-col
                        gap-4
                        sm:flex-row
                        sm:items-start
                      "
                    >

                      {/* Número */}

                      <div
                        className="
                          flex
                          size-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-2xl
                          bg-[#155bb8]/10
                          text-[#155bb8]
                        "
                      >
                        <span
                          className="
                            text-sm
                            font-bold
                          "
                        >
                          {index + 1}
                        </span>
                      </div>

                      {/* Conteúdo */}

                      <div className="min-w-0 flex-1">

                        <div
                          className="
                            flex
                            flex-col
                            gap-3
                            sm:flex-row
                            sm:items-start
                            sm:justify-between
                          "
                        >

                          <div>

                            <h4
                              className="
                                text-base
                                font-bold
                                text-foreground
                                sm:text-lg
                              "
                            >
                              {exp.cargo}
                            </h4>

                            <p
                              className="
                                mt-1
                                flex
                                items-center
                                gap-2
                                text-sm
                                text-default-500
                              "
                            >
                              <Icon
                                icon="solar:buildings-2-bold"
                                className="
                                  size-4
                                  shrink-0
                                "
                              />

                              {exp.empresa}

                              {exp.setor && (
                                <>
                                  <span>•</span>
                                  <span>
                                    {exp.setor}
                                  </span>
                                </>
                              )}
                            </p>

                          </div>

                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-danger"
                            onPress={() =>
                              handleRemoveExperience(
                                exp.experienceId
                              )
                            }
                            aria-label="Remover experiência"
                          >
                            <Icon
                              icon="solar:trash-bin-trash-bold"
                              className="size-4"
                            />

                            Remover
                          </Button>

                        </div>

                        {/* Tags */}

                        <div
                          className="
                            mt-4
                            flex
                            flex-wrap
                            items-center
                            gap-2
                          "
                        >

                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {getTipoLabel(
                              exp.tipoExperiencia
                            )}
                          </Chip>

                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            {getRegimeLabel(
                              exp.regime
                            )}
                          </Chip>

                          {exp.empregoAtual ? (

                            <Chip
                              size="sm"
                              variant="soft"
                            >
                              <Icon
                                icon="solar:check-circle-bold"
                                className="mr-1 size-3.5"
                              />

                              Atual
                            </Chip>

                          ) : (

                            <Chip
                              size="sm"
                              variant="soft"
                            >
                              <Icon
                                icon="solar:calendar-bold"
                                className="mr-1 size-3.5"
                              />

                              {formatDate(
                                exp.dataInicio
                              )}

                              {exp.dataFim &&
                                ` - ${formatDate(
                                  exp.dataFim
                                )}`}
                            </Chip>

                          )}

                        </div>

                        {/* Descrição */}

                        {exp.descricao && (
                          <div
                            className="
                              mt-4
                              rounded-xl
                              bg-background
                              p-4
                              text-sm
                              leading-6
                              text-default-600
                            "
                          >
                            <div
                              className="
                                mb-2
                                flex
                                items-center
                                gap-2
                                text-xs
                                font-semibold
                                text-[#155bb8]
                              "
                            >
                              <Icon
                                icon="solar:document-text-bold"
                                className="size-4"
                              />

                              Descrição
                            </div>

                            <p>
                              {exp.descricao}
                            </p>
                          </div>
                        )}

                      </div>

                    </div>

                  </div>

                </Card>

              )
            )}

          </div>
        </div>
      )}

      {/* =====================================================
          FORMULÁRIO
      ===================================================== */}

      <div
        className="
          rounded-3xl
          border
          border-default-200
          bg-background
          p-5
          shadow-sm
          sm:p-7
        "
      >

        {/* Cabeçalho do formulário */}

        <div
          className="
            mb-7
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                flex
                size-10
                items-center
                justify-center
                rounded-xl
                bg-[#155bb8]/10
                text-[#155bb8]
              "
            >
              <Icon
                icon="solar:add-square-bold"
                className="size-5"
              />
            </div>

            <div>

              <h3
                className="
                  font-bold
                  text-foreground
                "
              >
                Adicionar Experiência
              </h3>

              <p
                className="
                  text-xs
                  text-default-500
                "
              >
                Preencha os dados da sua experiência.
              </p>

            </div>

          </div>

          {/* Progresso */}

          <div
            className="
              min-w-[180px]
              rounded-xl
              bg-[#155bb8]/5
              px-4
              py-3
            "
          >

            <div
              className="
                mb-2
                flex
                items-center
                justify-between
                text-xs
              "
            >
              <span className="text-default-500">
                Preenchimento
              </span>

              <span
                className="
                  font-bold
                  text-[#155bb8]
                "
              >
                {completion}%
              </span>
            </div>

            <div
              className="
                h-1.5
                overflow-hidden
                rounded-full
                bg-[#155bb8]/10
              "
            >
              <div
                className="
                  h-full
                  rounded-full
                  bg-[#155bb8]
                  transition-all
                  duration-300
                "
                style={{
                  width: `${completion}%`,
                }}
              />
            </div>

          </div>

        </div>

        {/* Campos principais */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "
        >

          {/* EMPRESA */}

          <Field
            id="empresa"
            label="Empresa"
            placeholder="Ex.: Inovações Solares"
            value={experience.empresa}
            onChange={(value) =>
              setExperience({
                ...experience,
                empresa: value,
              })
            }
            icon="solar:buildings-2-bold"
          />

          {/* CARGO */}

          <Field
            id="cargo"
            label="Cargo"
            placeholder="Ex.: Técnico de Informática"
            value={experience.cargo}
            onChange={(value) =>
              setExperience({
                ...experience,
                cargo: value,
              })
            }
            icon="solar:case-bold"
          />

          {/* SETOR */}

          <Field
            id="setor"
            label="Setor"
            placeholder="Ex.: Tecnologia da Informação"
            value={experience.setor}
            onChange={(value) =>
              setExperience({
                ...experience,
                setor: value,
              })
            }
            icon="solar:layers-bold"
            description="Opcional"
          />

          {/* TIPO */}

          <SelectField
            id="tipo-experiencia"
            label="Tipo de Experiência"
            placeholder="Selecione o tipo"
            value={
              experience.tipoExperiencia
            }
            onChange={(value) =>
              setExperience({
                ...experience,
                tipoExperiencia: value,
              })
            }
            icon="solar:tag-bold"
            options={tipoOptions}
          />

          {/* REGIME */}

          <SelectField
            id="regime-trabalho"
            label="Regime de Trabalho"
            placeholder="Selecione o regime"
            value={
              experience.regime
            }
            onChange={(value) =>
              setExperience({
                ...experience,
                regime: value,
              })
            }
            icon="solar:clock-circle-bold"
            options={regimeOptions}
          />

          {/* EMPREGO ATUAL */}

          <div
            className="
              flex
              min-h-[76px]
              items-center
              rounded-2xl
              border
              border-default-200
              bg-default-50/50
              px-4
              dark:bg-default-50/5
            "
          >

            <Switch
              isSelected={
                experience.empregoAtual
              }
              onChange={(
                value: boolean
              ) => {
                setExperience({
                  ...experience,
                  empregoAtual: value,
                  dataFim: value
                    ? ''
                    : experience.dataFim,
                })
              }}
            >
              <div>
                <p className="text-sm font-semibold">
                  Emprego Atual
                </p>

                <p className="text-xs text-default-400">
                  Ainda trabalha nesta empresa
                </p>
              </div>
            </Switch>

          </div>

          {/* DATA DE INÍCIO */}

          <Field
            id="data-inicio"
            label="Data de Início"
            placeholder=""
            type="date"
            value={experience.dataInicio}
            onChange={(value) =>
              setExperience({
                ...experience,
                dataInicio: value,
              })
            }
            icon="solar:calendar-add-bold"
          />

          {/* DATA DE FIM */}

          {!experience.empregoAtual && (
            <Field
              id="data-fim"
              label="Data de Fim"
              placeholder=""
              type="date"
              value={experience.dataFim}
              onChange={(value) =>
                setExperience({
                  ...experience,
                  dataFim: value,
                })
              }
              icon="solar:calendar-remove-bold"
            />
          )}

        </div>

        {/* =================================================
            DESCRIÇÃO
        ================================================= */}

        <div className="mt-6">

          <div
            className="
              mb-2
              flex
              items-center
              justify-between
              gap-3
            "
          >

            <div className="flex items-center gap-2">

              <span
                className="
                  flex
                  size-8
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#155bb8]/10
                  text-[#155bb8]
                "
              >
                <Icon
                  icon="solar:document-text-bold"
                  className="size-4"
                />
              </span>

              <div>

                <label
                  htmlFor="descricao-experiencia"
                  className="
                    block
                    text-sm
                    font-semibold
                    text-foreground
                  "
                >
                  Descrição das Atividades
                </label>

                <span className="text-[11px] text-default-400">
                  Responsabilidades e conquistas
                </span>

              </div>

            </div>

            <Chip
              size="sm"
              variant="soft"
              className="hidden sm:flex"
            >
              Recomendado
            </Chip>

          </div>

          <TextArea
            id="descricao-experiencia"
            placeholder="Ex.: Responsável pela instalação, manutenção e configuração de sistemas..."
            value={experience.descricao}
            onChange={(
              e: React.ChangeEvent<HTMLTextAreaElement>
            ) =>
              setExperience({
                ...experience,
                descricao:
                  e.target.value,
              })
            }
            rows={6}
            className="w-full"
          />

          {/* IA */}

          <div
            className="
              mt-3
              flex
              flex-col
              gap-3
              rounded-2xl
              border
              border-[#155bb8]/15
              bg-[#155bb8]/5
              p-3
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <div
              className="
                flex
                items-start
                gap-2
                text-xs
                text-default-500
              "
            >

              <Icon
                icon="solar:magic-stick-3-bold"
                className="
                  mt-0.5
                  size-4
                  shrink-0
                  text-[#155bb8]
                "
              />

              <span>
                A IA pode melhorar a descrição,
                tornando-a mais profissional e
                orientada para resultados.
              </span>

            </div>

            <Button
              size="sm"
              variant="primary"
              className="
                shrink-0
                font-semibold
                text-[#155bb8]
              "
              onPress={
                handleImproveDescription
              }
              isDisabled={
                !experience.descricao.trim() ||
                !formData.curriculoId ||
                improving ||
                isLoading
              }
            >
              <Icon
                icon="solar:magic-stick-3-bold"
                className="size-4"
              />

              {improving || isLoading
                ? 'A melhorar...'
                : 'Melhorar com IA'}
            </Button>

          </div>

          {!formData.curriculoId && (
            <p
              className="
                mt-2
                text-[11px]
                text-default-400
              "
            >
              A melhoria com IA ficará disponível
              depois de o currículo possuir um ID.
            </p>
          )}

        </div>

        {/* =================================================
            BOTÃO ADICIONAR
        ================================================= */}

        <div
          className="
            mt-6
            flex
            flex-col
            gap-3
            border-t
            border-default-200
            pt-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          <p
            className="
              flex
              items-center
              gap-2
              text-xs
              text-default-500
            "
          >
            <Icon
              icon="solar:info-circle-bold"
              className="
                size-4
                text-[#155bb8]
              "
            />

            Empresa e cargo são obrigatórios.
          </p>

          <Button
            className="
              bg-[#155bb8]
              font-semibold
              text-white
              shadow-lg
              shadow-[#155bb8]/20
              transition-all
              hover:bg-[#0c3f83]
            "
            onPress={
              handleAddExperience
            }
            isDisabled={
              !experience.empresa.trim() ||
              !experience.cargo.trim()
            }
          >
            <Icon
              icon="solar:add-circle-bold"
              className="size-5"
            />

            Adicionar Experiência
          </Button>

        </div>

      </div>

      {/* =====================================================
          ESTADO VAZIO
      ===================================================== */}

      {experiences.length === 0 && (
        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-dashed
            border-[#155bb8]/25
            bg-[#155bb8]/5
            px-6
            py-10
            text-center
          "
        >

          <div
            className="
              mx-auto
              flex
              size-16
              items-center
              justify-center
              rounded-2xl
              bg-[#155bb8]/10
              text-[#155bb8]
            "
          >
            <Icon
              icon="solar:case-bold"
              className="size-8"
            />
          </div>

          <h3
            className="
              mt-4
              font-bold
              text-foreground
            "
          >
            Nenhuma experiência adicionada
          </h3>

          <p
            className="
              mx-auto
              mt-2
              max-w-md
              text-sm
              leading-6
              text-default-500
            "
          >
            Adicione as suas experiências
            profissionais, estágios, trabalhos
            freelance, voluntariado ou projetos
            empreendedores.
          </p>

        </div>
      )}

      {/* =====================================================
          DICA
      ===================================================== */}

      <div
        className="
          flex
          items-start
          gap-3
          rounded-2xl
          border
          border-[#155bb8]/15
          bg-[#155bb8]/5
          px-4
          py-4
          text-sm
          text-default-600
        "
      >

        <div
          className="
            flex
            size-8
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-[#155bb8]/10
            text-[#155bb8]
          "
        >
          <Icon
            icon="solar:lightbulb-bold"
            className="size-4"
          />
        </div>

        <div>

          <p
            className="
              font-semibold
              text-foreground
            "
          >
            Dica
          </p>

          <p
            className="
              mt-0.5
              text-xs
              leading-5
              text-default-500
            "
          >
            Destaque resultados e conquistas,
            não apenas as tarefas realizadas.
            Por exemplo, indique melhorias,
            projetos concluídos ou metas alcançadas.
          </p>

        </div>

      </div>

    </section>
  )
}