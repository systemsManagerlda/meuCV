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
  ListBox,
} from '@heroui/react'
import { Icon } from '@iconify/react'
import { NIVEL_ESCOLARIDADE } from '@/lib/constants'

interface StepEducationProps {
  formData: any
  updateFormData: (data: any) => void
}

interface Education {
  educationId: string
  nivel: string
  curso: string
  instituicao: string
  anoConclusao?: number
  estado: string
  descricao: string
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
}

function SelectField({
  id,
  label,
  placeholder,
  value,
  onChange,
  icon,
  options,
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
   COMPONENTE PRINCIPAL
========================================================= */

export default function StepEducation({
  formData,
  updateFormData,
}: StepEducationProps) {
  const [education, setEducation] = useState({
    nivel: '',
    curso: '',
    instituicao: '',
    anoConclusao: '',
    estado: 'concluido',
    descricao: '',
  })

  const educations: Education[] =
    formData.formacaoAcademica || []

  /* =======================================================
     NOME DO NÍVEL
  ======================================================= */

  const getNivelLabel = (nivel: string) => {
    const labels: Record<string, string> = {
      ensino_primario: 'Ensino Primário',
      ensino_secundario: 'Ensino Secundário',
      ensino_medio: 'Ensino Médio',
      tecnico_profissional: 'Técnico Profissional',
      licenciatura: 'Licenciatura',
      pos_graduacao: 'Pós-Graduação',
      mestrado: 'Mestrado',
      doutoramento: 'Doutoramento',
      pos_doutoramento: 'Pós-Doutoramento',
    }

    return labels[nivel] || nivel
  }

  /* =======================================================
     ESTADO DA FORMAÇÃO
  ======================================================= */

  const getEstadoLabel = (estado: string) => {
    const labels: Record<string, string> = {
      concluido: 'Concluído',
      em_curso: 'Em curso',
      trancado: 'Trancado',
      transferido: 'Transferido',
    }

    return labels[estado] || estado
  }

  /* =======================================================
     ADICIONAR FORMAÇÃO
  ======================================================= */

  const handleAddEducation = () => {
    if (
      !education.curso.trim() ||
      !education.instituicao.trim()
    ) {
      return
    }

    const newEducation: Education = {
      educationId: `edu-${Date.now()}`,
      nivel: education.nivel,
      curso: education.curso.trim(),
      instituicao: education.instituicao.trim(),
      anoConclusao:
        parseInt(education.anoConclusao) || undefined,
      estado: education.estado,
      descricao: education.descricao.trim(),
    }

    updateFormData({
      formacaoAcademica: [
        ...educations,
        newEducation,
      ],
    })

    setEducation({
      nivel: '',
      curso: '',
      instituicao: '',
      anoConclusao: '',
      estado: 'concluido',
      descricao: '',
    })
  }

  /* =======================================================
     REMOVER FORMAÇÃO
  ======================================================= */

  const handleRemoveEducation = (
    educationId: string
  ) => {
    updateFormData({
      formacaoAcademica: educations.filter(
        (item) =>
          item.educationId !== educationId
      ),
    })
  }

  /* =======================================================
     PROGRESSO
  ======================================================= */

  const formFields = [
    education.nivel,
    education.curso,
    education.instituicao,
    education.anoConclusao,
    education.estado,
    education.descricao,
  ]

  const filledFields =
    formFields.filter(Boolean).length

  const formCompletion = Math.round(
    (filledFields / formFields.length) * 100
  )

  const totalEducations = educations.length

  /* =======================================================
     OPÇÕES
  ======================================================= */

  const nivelOptions = NIVEL_ESCOLARIDADE.map(
    (nivel) => ({
      id: nivel,
      label: getNivelLabel(nivel),
    })
  )

  const estadoOptions = [
    {
      id: 'concluido',
      label: 'Concluído',
    },
    {
      id: 'em_curso',
      label: 'Em curso',
    },
    {
      id: 'trancado',
      label: 'Trancado',
    },
    {
      id: 'transferido',
      label: 'Transferido',
    },
  ]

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

        {/* Decoração */}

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
                icon="solar:square-academic-cap-bold"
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
                Etapa 02
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  sm:text-3xl
                "
              >
                Formação Académica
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
                Adicione a sua formação académica,
                cursos e qualificações para destacar
                o seu percurso profissional.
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
                  icon="solar:book-2-bold"
                  className="size-5"
                />
              </div>

              <div>
                <p className="text-2xl font-bold">
                  {totalEducations}
                </p>

                <p className="text-xs text-blue-100/80">
                  {totalEducations === 1
                    ? 'Formação adicionada'
                    : 'Formações adicionadas'}
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* =====================================================
          FORMAÇÕES ADICIONADAS
      ===================================================== */}

      {educations.length > 0 && (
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

                <h3 className="font-bold text-foreground">
                  Formação adicionada
                </h3>

                <p className="text-xs text-default-500">
                  Revise as suas qualificações académicas.
                </p>

              </div>

            </div>

            <Chip
              size="sm"
              variant="soft"
            >
              {totalEducations}{' '}
              {totalEducations === 1
                ? 'registo'
                : 'registos'}
            </Chip>

          </div>

          <div className="space-y-4">

            {educations.map((edu, index) => (

              <Card
                key={edu.educationId}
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
                      <span className="text-sm font-bold">
                        {index + 1}
                      </span>
                    </div>

                    {/* Conteúdo */}

                    <div className="min-w-0 flex-1">

                      <div
                        className="
                          flex
                          flex-col
                          gap-1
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
                            {edu.curso}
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
                              className="size-4 shrink-0"
                            />

                            {edu.instituicao}
                          </p>

                        </div>

                        <Button
                          size="sm"
                          variant="ghost"
                          className="
                            self-start
                            text-danger
                          "
                          onPress={() =>
                            handleRemoveEducation(
                              edu.educationId
                            )
                          }
                          aria-label="Remover formação"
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

                        {edu.nivel && (
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            <Icon
                              icon="solar:square-academic-cap-bold"
                              className="mr-1 size-3.5"
                            />

                            {getNivelLabel(edu.nivel)}
                          </Chip>
                        )}

                        <Chip
                          size="sm"
                          variant="soft"
                        >
                          {getEstadoLabel(edu.estado)}
                        </Chip>

                        {edu.anoConclusao && (
                          <Chip
                            size="sm"
                            variant="soft"
                          >
                            <Icon
                              icon="solar:calendar-bold"
                              className="mr-1 size-3.5"
                            />

                            {edu.anoConclusao}
                          </Chip>
                        )}

                      </div>

                      {/* Descrição */}

                      {edu.descricao && (
                        <div
                          className="
                            mt-4
                            rounded-xl
                            bg-background
                            p-3
                            text-sm
                            leading-6
                            text-default-600
                          "
                        >
                          <p>
                            {edu.descricao}
                          </p>
                        </div>
                      )}

                    </div>

                  </div>

                </div>

              </Card>

            ))}

          </div>
        </div>
      )}

      {/* =====================================================
          FORMULÁRIO DE NOVA FORMAÇÃO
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

        {/* Cabeçalho */}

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
                Adicionar Formação
              </h3>

              <p
                className="
                  text-xs
                  text-default-500
                "
              >
                Preencha os dados da sua formação.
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
                {formCompletion}%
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
                  width: `${formCompletion}%`,
                }}
              />
            </div>

          </div>

        </div>

        {/* Campos */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "
        >

          {/* NÍVEL */}

          <SelectField
            id="nivel-escolaridade"
            label="Nível de Escolaridade"
            placeholder="Selecione o nível"
            value={education.nivel}
            onChange={(value) =>
              setEducation({
                ...education,
                nivel: value,
              })
            }
            icon="solar:square-academic-cap-bold"
            options={nivelOptions}
          />

          {/* CURSO */}

          <div className="group">

            <div className="mb-2 flex items-center gap-2">

              <span
                className="
                  flex
                  size-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#155bb8]/10
                  text-[#155bb8]
                  transition-all
                  group-focus-within:bg-[#155bb8]
                  group-focus-within:text-white
                "
              >
                <Icon
                  icon="solar:book-bookmark-bold"
                  className="size-4"
                />
              </span>

              <label
                htmlFor="curso"
                className="
                  block
                  text-sm
                  font-semibold
                  text-foreground
                "
              >
                Curso
              </label>

            </div>

            <Input
              id="curso"
              placeholder="Ex.: Engenharia Informática"
              value={education.curso}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                setEducation({
                  ...education,
                  curso: e.target.value,
                })
              }
              className="w-full"
            />

          </div>

          {/* INSTITUIÇÃO */}

          <div className="group">

            <div className="mb-2 flex items-center gap-2">

              <span
                className="
                  flex
                  size-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#155bb8]/10
                  text-[#155bb8]
                  transition-all
                  group-focus-within:bg-[#155bb8]
                  group-focus-within:text-white
                "
              >
                <Icon
                  icon="solar:buildings-2-bold"
                  className="size-4"
                />
              </span>

              <label
                htmlFor="instituicao"
                className="
                  block
                  text-sm
                  font-semibold
                  text-foreground
                "
              >
                Instituição
              </label>

            </div>

            <Input
              id="instituicao"
              placeholder="Ex.: Universidade Eduardo Mondlane"
              value={education.instituicao}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                setEducation({
                  ...education,
                  instituicao: e.target.value,
                })
              }
              className="w-full"
            />

          </div>

          {/* ANO */}

          <div className="group">

            <div className="mb-2 flex items-center gap-2">

              <span
                className="
                  flex
                  size-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  bg-[#155bb8]/10
                  text-[#155bb8]
                  transition-all
                  group-focus-within:bg-[#155bb8]
                  group-focus-within:text-white
                "
              >
                <Icon
                  icon="solar:calendar-bold"
                  className="size-4"
                />
              </span>

              <label
                htmlFor="ano-conclusao"
                className="
                  block
                  text-sm
                  font-semibold
                  text-foreground
                "
              >
                Ano de Conclusão
              </label>

              <span className="text-[11px] text-default-400">
                Opcional
              </span>

            </div>

            <Input
              id="ano-conclusao"
              type="number"
              placeholder="Ex.: 2025"
              value={education.anoConclusao}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                setEducation({
                  ...education,
                  anoConclusao: e.target.value,
                })
              }
              className="w-full"
            />

          </div>

          {/* ESTADO */}

          <SelectField
            id="estado-formacao"
            label="Estado da Formação"
            placeholder="Selecione o estado"
            value={education.estado}
            onChange={(value) =>
              setEducation({
                ...education,
                estado: value,
              })
            }
            icon="solar:check-circle-bold"
            options={estadoOptions}
          />

          {/* DESCRIÇÃO */}

          <div className="group md:col-span-2">

            <div className="mb-2 flex items-center gap-2">

              <span
                className="
                  flex
                  size-8
                  shrink-0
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
                  htmlFor="descricao-formacao"
                  className="
                    block
                    text-sm
                    font-semibold
                    text-foreground
                  "
                >
                  Descrição
                </label>

                <span className="text-[11px] text-default-400">
                  Opcional
                </span>

              </div>

            </div>

            <TextArea
              id="descricao-formacao"
              placeholder="Descreva brevemente a sua formação, principais disciplinas, projetos ou realizações..."
              value={education.descricao}
              onChange={(
                e: React.ChangeEvent<HTMLTextAreaElement>
              ) =>
                setEducation({
                  ...education,
                  descricao: e.target.value,
                })
              }
              rows={5}
              className="w-full"
            />

          </div>

        </div>

        {/* Botão */}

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
              className="size-4 text-[#155bb8]"
            />

            Curso e instituição são obrigatórios.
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
            onPress={handleAddEducation}
            isDisabled={
              !education.curso.trim() ||
              !education.instituicao.trim()
            }
          >
            <Icon
              icon="solar:add-circle-bold"
              className="size-5"
            />

            Adicionar Formação
          </Button>

        </div>

      </div>

      {/* =====================================================
          ESTADO VAZIO
      ===================================================== */}

      {educations.length === 0 && (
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
              icon="solar:square-academic-cap-bold"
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
            Nenhuma formação adicionada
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
            Adicione a sua formação académica acima.
            Pode incluir ensino secundário, técnico,
            licenciatura, mestrado, doutoramento e
            outras qualificações.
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

          <p className="font-semibold text-foreground">
            Dica
          </p>

          <p className="mt-0.5 text-xs leading-5 text-default-500">
            Organize as formações da mais recente
            para a mais antiga para facilitar a leitura
            do seu currículo.
          </p>

        </div>

      </div>

    </section>
  )
}