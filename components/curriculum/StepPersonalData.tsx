/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React from 'react'
import { Input, Select, TextArea, ListBox } from '@heroui/react'
import { Icon } from '@iconify/react'

interface StepPersonalDataProps {
  formData: any
  updateFormData: (data: any) => void
}

/* =========================================================
   COMPONENTE DE INPUT
   Deve ficar FORA de StepPersonalData
========================================================= */

interface FieldProps {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  type?: string
  icon: string
  description?: string
  className?: string
}

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  icon,
  description,
  className = '',
}: FieldProps) {
  return (
    <div className={`group ${className}`}>
      <div className="mb-2 flex items-center gap-2">
        <span
          className="
            flex size-8 items-center justify-center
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
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        className="w-full"
      />
    </div>
  )
}

/* =========================================================
   COMPONENTE DE SELECT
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
            flex size-8 items-center justify-center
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
   COMPONENTE PRINCIPAL
========================================================= */

export default function StepPersonalData({
  formData,
  updateFormData,
}: StepPersonalDataProps) {
  const data = formData.dadosPessoais || {}

  /* =======================================================
     ATUALIZAR DADOS
  ======================================================= */

  const handleChange = (
    field: string,
    value: any
  ) => {
    updateFormData({
      dadosPessoais: {
        ...data,
        [field]: value,
      },
    })
  }

  /* =======================================================
     FORMATAR DATA
  ======================================================= */

  const formatDate = (value: any): string => {
    if (!value) {
      return ''
    }

    try {
      const date = new Date(value)

      if (Number.isNaN(date.getTime())) {
        return ''
      }

      return date
        .toISOString()
        .split('T')[0]
    } catch {
      return ''
    }
  }

  /* =======================================================
     PROGRESSO
  ======================================================= */

  const fieldsFilled = [
    data.nomeCompleto,
    data.email,
    data.telefone,
    data.dataNascimento,
    data.nacionalidade,
    data.cidade,
    data.bairro,
    data.endereco,
    data.resumoPessoal,
  ].filter(Boolean).length

  const completion = Math.round(
    (fieldsFilled / 9) * 100
  )

  /* =======================================================
     OPÇÕES DOS DROPDOWNS
  ======================================================= */

  const generoOptions = [
    {
      id: 'masculino',
      label: 'Masculino',
    },
    {
      id: 'feminino',
      label: 'Feminino',
    },
    {
      id: 'outro',
      label: 'Outro',
    },
    {
      id: 'prefiro_nao_dizer',
      label: 'Prefiro não dizer',
    },
  ]

  const estadoCivilOptions = [
    {
      id: 'solteiro',
      label: 'Solteiro(a)',
    },
    {
      id: 'casado',
      label: 'Casado(a)',
    },
    {
      id: 'divorciado',
      label: 'Divorciado(a)',
    },
    {
      id: 'viuvo',
      label: 'Viúvo(a)',
    },
    {
      id: 'uniao_estavel',
      label: 'União Estável',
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
                icon="solar:user-bold"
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
                Etapa 01
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  sm:text-3xl
                "
              >
                Dados Pessoais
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
                Conte-nos um pouco sobre você.
                Estas informações serão usadas
                para criar a apresentação principal
                do seu currículo.
              </p>

            </div>
          </div>

          {/* Progresso */}

          <div
            className="
              min-w-[170px]
              rounded-2xl
              border
              border-white/15
              bg-white/10
              p-4
              backdrop-blur
            "
          >

            <div
              className="
                mb-2
                flex
                items-center
                justify-between
                text-xs
                font-medium
              "
            >
              <span>
                Preenchimento
              </span>

              <span>
                {completion}%
              </span>
            </div>

            <div
              className="
                h-2
                overflow-hidden
                rounded-full
                bg-white/15
              "
            >
              <div
                className="
                  h-full
                  rounded-full
                  bg-white
                  transition-all
                  duration-500
                "
                style={{
                  width: `${completion}%`,
                }}
              />
            </div>

            <p
              className="
                mt-2
                text-[11px]
                text-blue-100/75
              "
            >
              Você pode alterar estes dados depois.
            </p>

          </div>
        </div>
      </div>

      {/* =====================================================
          IDENTIDADE
      ===================================================== */}

      <div
        className="
          rounded-3xl
          border
          border-default-200
          bg-background
          p-5
          shadow-sm
          transition-shadow
          hover:shadow-md
          sm:p-7
        "
      >

        <div
          className="
            mb-6
            flex
            items-center
            gap-3
          "
        >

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
              icon="solar:card-user-bold"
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
              Identidade
            </h3>

            <p
              className="
                text-xs
                text-default-500
              "
            >
              Como deseja aparecer profissionalmente
              no seu CV?
            </p>

          </div>

        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "
        >

          <Field
            id="nome-completo"
            label="Nome Completo"
            placeholder="Ex.: João Manuel Silva"
            value={data.nomeCompleto || ''}
            onChange={(value) =>
              handleChange(
                'nomeCompleto',
                value
              )
            }
            icon="solar:user-bold"
          />

          <Field
            id="nome-social"
            label="Nome Social"
            placeholder="Nome que prefere utilizar"
            value={data.nomeSocial || ''}
            onChange={(value) =>
              handleChange(
                'nomeSocial',
                value
              )
            }
            icon="solar:user-heart-bold"
            description="Opcional"
          />

          <Field
            id="data-nascimento"
            label="Data de Nascimento"
            placeholder=""
            type="date"
            value={formatDate(
              data.dataNascimento
            )}
            onChange={(value) =>
              handleChange(
                'dataNascimento',
                value
              )
            }
            icon="solar:calendar-bold"
          />

          <Field
            id="nacionalidade"
            label="Nacionalidade"
            placeholder="Ex.: Moçambicana"
            value={
              data.nacionalidade ||
              'Moçambicana'
            }
            onChange={(value) =>
              handleChange(
                'nacionalidade',
                value
              )
            }
            icon="solar:global-bold"
          />

          {/* GÉNERO */}

          <SelectField
            id="genero"
            label="Género"
            placeholder="Selecione o género"
            value={data.genero || ''}
            onChange={(value) =>
              handleChange(
                'genero',
                value
              )
            }
            icon="solar:user-circle-bold"
            options={generoOptions}
          />

          {/* ESTADO CIVIL */}

          <SelectField
            id="estado-civil"
            label="Estado Civil"
            placeholder="Selecione o estado civil"
            value={data.estadoCivil || ''}
            onChange={(value) =>
              handleChange(
                'estadoCivil',
                value
              )
            }
            icon="solar:heart-bold"
            options={estadoCivilOptions}
          />

        </div>
      </div>

      {/* =====================================================
          CONTACTO
      ===================================================== */}

      <div
        className="
          rounded-3xl
          border
          border-default-200
          bg-background
          p-5
          shadow-sm
          transition-shadow
          hover:shadow-md
          sm:p-7
        "
      >

        <div
          className="
            mb-6
            flex
            items-center
            gap-3
          "
        >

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
              icon="solar:phone-calling-bold"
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
              Contacto
            </h3>

            <p
              className="
                text-xs
                text-default-500
              "
            >
              Facilite o contacto de recrutadores
              e empresas.
            </p>

          </div>

        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "
        >

          <Field
            id="email"
            label="Email"
            placeholder="exemplo@email.com"
            type="email"
            value={data.email || ''}
            onChange={(value) =>
              handleChange(
                'email',
                value
              )
            }
            icon="solar:letter-bold"
          />

          <Field
            id="telefone"
            label="Telefone"
            placeholder="+258 84 000 0000"
            value={data.telefone || ''}
            onChange={(value) =>
              handleChange(
                'telefone',
                value
              )
            }
            icon="solar:phone-bold"
          />

        </div>
      </div>

      {/* =====================================================
          LOCALIZAÇÃO
      ===================================================== */}

      <div
        className="
          rounded-3xl
          border
          border-default-200
          bg-background
          p-5
          shadow-sm
          transition-shadow
          hover:shadow-md
          sm:p-7
        "
      >

        <div
          className="
            mb-6
            flex
            items-center
            gap-3
          "
        >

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
              icon="solar:map-point-bold"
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
              Localização
            </h3>

            <p
              className="
                text-xs
                text-default-500
              "
            >
              Indique onde está localizado atualmente.
            </p>

          </div>

        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "
        >

          <Field
            id="cidade"
            label="Cidade"
            placeholder="Ex.: Maputo"
            value={data.cidade || ''}
            onChange={(value) =>
              handleChange(
                'cidade',
                value
              )
            }
            icon="solar:buildings-2-bold"
          />

          <Field
            id="bairro"
            label="Bairro"
            placeholder="Ex.: Sommerschield"
            value={data.bairro || ''}
            onChange={(value) =>
              handleChange(
                'bairro',
                value
              )
            }
            icon="solar:home-2-bold"
          />

          <Field
            id="endereco"
            label="Endereço Completo"
            placeholder="Rua, número, complemento..."
            value={data.endereco || ''}
            onChange={(value) =>
              handleChange(
                'endereco',
                value
              )
            }
            icon="solar:map-point-wave-bold"
            className="md:col-span-2"
          />

        </div>
      </div>

      {/* =====================================================
          RESUMO PESSOAL
      ===================================================== */}

      <div
        className="
          rounded-3xl
          border
          border-default-200
          bg-background
          p-5
          shadow-sm
          transition-shadow
          hover:shadow-md
          sm:p-7
        "
      >

        <div
          className="
            mb-5
            flex
            items-start
            justify-between
            gap-4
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
                icon="solar:document-text-bold"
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
                Resumo Pessoal
              </h3>

              <p
                className="
                  text-xs
                  text-default-500
                "
              >
                Uma apresentação curta e impactante.
              </p>

            </div>

          </div>

          <span
            className="
              hidden
              rounded-full
              bg-[#155bb8]/10
              px-3
              py-1
              text-[11px]
              font-semibold
              text-[#155bb8]
              sm:block
            "
          >
            Recomendado
          </span>

        </div>

        <TextArea
          id="resumo-pessoal"
          placeholder="Ex.: Profissional de tecnologia com experiência em desenvolvimento web, apaixonado por criar soluções digitais eficientes e focadas no utilizador..."
          value={
            data.resumoPessoal || ''
          }
          onChange={(
            e: React.ChangeEvent<HTMLTextAreaElement>
          ) =>
            handleChange(
              'resumoPessoal',
              e.target.value
            )
          }
          rows={6}
          className="w-full"
        />

        <div
          className="
            mt-3
            flex
            items-center
            gap-2
            text-xs
            text-default-400
          "
        >

          <Icon
            icon="solar:magic-stick-3-bold"
            className="
              size-4
              text-[#155bb8]
            "
          />

          <span>
            Escreva de forma clara. Poderá melhorar
            este texto com IA numa etapa posterior.
          </span>

        </div>

      </div>

      {/* =====================================================
          PRIVACIDADE
      ===================================================== */}

      <div
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-[#155bb8]/15
          bg-[#155bb8]/5
          px-4
          py-3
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
            icon="solar:shield-check-bold"
            className="size-4"
          />
        </div>

        <p>
          As suas informações são usadas para montar
          o currículo e podem ser editadas a qualquer
          momento.
        </p>

      </div>

    </section>
  )
}