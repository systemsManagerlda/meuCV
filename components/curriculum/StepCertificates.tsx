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

interface StepCertificatesProps {
  formData: any
  updateFormData: (data: any) => void
}

type Certificate = {
  certificadoId: string
  titulo: string
  instituicao: string
  dataEmissao: string | Date | undefined
  descricao: string
  tipo: string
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

const tipoOptions: SelectOption[] = [
  {
    id: 'academico',
    label: 'Académico',
  },
  {
    id: 'profissional',
    label: 'Profissional',
  },
  {
    id: 'tecnico',
    label: 'Técnico',
  },
  {
    id: 'idioma',
    label: 'Idioma',
  },
  {
    id: 'outro',
    label: 'Outro',
  },
]

export default function StepCertificates({
  formData,
  updateFormData,
}: StepCertificatesProps) {
  const [certificate, setCertificate] = useState({
    titulo: '',
    instituicao: '',
    dataEmissao: '',
    descricao: '',
    tipo: 'profissional',
  })

  const certificates: Certificate[] =
    formData.certificados || []

  const handleAddCertificate = () => {
    const titulo = certificate.titulo.trim()
    const instituicao = certificate.instituicao.trim()

    if (!titulo || !instituicao) return

    const newCertificate: Certificate = {
      certificadoId: `cert-${Date.now()}`,
      titulo,
      instituicao,
      dataEmissao: certificate.dataEmissao
        ? new Date(certificate.dataEmissao)
        : undefined,
      descricao: certificate.descricao.trim(),
      tipo: certificate.tipo,
    }

    updateFormData({
      certificados: [
        ...certificates,
        newCertificate,
      ],
    })

    setCertificate({
      titulo: '',
      instituicao: '',
      dataEmissao: '',
      descricao: '',
      tipo: 'profissional',
    })
  }

  const handleRemoveCertificate = (
    certificadoId: string
  ) => {
    updateFormData({
      certificados: certificates.filter(
        (item) =>
          item.certificadoId !== certificadoId
      ),
    })
  }

  const getTipoLabel = (tipo: string) => {
    const labels: Record<string, string> = {
      academico: 'Académico',
      profissional: 'Profissional',
      tecnico: 'Técnico',
      idioma: 'Idioma',
      outro: 'Outro',
    }

    return labels[tipo] || tipo
  }

  const totalCertificates = certificates.length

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
                icon="mdi:certificate-outline"
                className="text-3xl"
              />
            </div>

            <div className="min-w-0">
              <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                Etapa 05
              </div>

              <h2 className="text-2xl font-bold md:text-3xl">
                Certificados e Cursos
              </h2>

              <p className="mt-1 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
                Valorize a sua formação através de certificados,
                cursos e qualificações complementares.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <Icon
              icon="mdi:certificate"
              className="text-2xl"
            />

            <div>
              <div className="text-2xl font-bold">
                {totalCertificates}
              </div>

              <div className="text-xs text-blue-100">
                certificados
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          RESUMO
      ====================================================== */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card className="border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:certificate-outline" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {totalCertificates}
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Total
            </p>
          </div>
        </Card>

        <Card className="border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:school-outline" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {
                  certificates.filter(
                    (item) => item.tipo === 'academico'
                  ).length
                }
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Académicos
            </p>
          </div>
        </Card>

        <Card className="border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:briefcase-outline" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {
                  certificates.filter(
                    (item) =>
                      item.tipo === 'profissional' ||
                      item.tipo === 'tecnico'
                  ).length
                }
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Profissionais
            </p>
          </div>
        </Card>

        <Card className="border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <SectionIcon icon="mdi:translate" />

              <span className="text-2xl font-bold text-[#155bb8]">
                {
                  certificates.filter(
                    (item) => item.tipo === 'idioma'
                  ).length
                }
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Idiomas
            </p>
          </div>
        </Card>
      </div>

      {/* =====================================================
          CERTIFICADOS ADICIONADOS
      ====================================================== */}
      {certificates.length > 0 && (
        <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-gray-800 dark:bg-gray-800/30 md:px-6">
            <div className="flex items-center gap-3">
              <SectionIcon icon="mdi:check-decagram-outline" />

              <div className="min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Certificados adicionados
                </h3>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Estes certificados serão apresentados no seu
                  currículo.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 md:p-6 xl:grid-cols-3">
            {certificates.map((cert, index) => (
              <Card
                key={cert.certificadoId}
                className="overflow-hidden border border-blue-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-blue-900/50 dark:bg-gray-900"
              >
                <div className="p-5">
                  {/* Cabeçalho do card */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155bb8] dark:bg-blue-950/40 dark:text-blue-300">
                        <Icon
                          icon="mdi:certificate-outline"
                          className="text-2xl"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
                          Certificado #{index + 1}
                        </div>

                        <h4 className="line-clamp-2 font-bold leading-5 text-gray-900 dark:text-white">
                          {cert.titulo}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveCertificate(
                          cert.certificadoId
                        )
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30"
                      aria-label={`Remover ${cert.titulo}`}
                    >
                      <Icon
                        icon="mdi:delete-outline"
                        className="text-xl"
                      />
                    </button>
                  </div>

                  {/* Instituição */}
                  <div className="mt-5 flex items-start gap-2">
                    <Icon
                      icon="mdi:domain"
                      className="mt-0.5 shrink-0 text-lg text-gray-400"
                    />

                    <p className="min-w-0 text-sm font-medium text-gray-700 dark:text-gray-300">
                      {cert.instituicao}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-[#155bb8] dark:bg-blue-950/40 dark:text-blue-300">
                      <Icon icon="mdi:tag-outline" />
                      {getTipoLabel(cert.tipo)}
                    </span>

                    {cert.dataEmissao && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                        <Icon icon="mdi:calendar-outline" />
                        {new Date(
                          cert.dataEmissao
                        ).toLocaleDateString('pt-PT')}
                      </span>
                    )}
                  </div>

                  {/* Descrição */}
                  {cert.descricao && (
                    <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
                      <p className="line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                        {cert.descricao}
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Card>
      )}

      {/* =====================================================
          FORMULÁRIO
      ====================================================== */}
      <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white px-5 py-5 dark:border-blue-900/30 dark:from-blue-950/30 dark:to-gray-900 md:px-6">
          <div className="flex items-center gap-3">
            <SectionIcon icon="mdi:plus-circle-outline" />

            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Adicionar certificado
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Preencha os dados da sua certificação.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-6">
          {/* =================================================
              CAMPOS PRINCIPAIS
          ================================================== */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Título */}
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor="certificate-titulo"
                className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200"
              >
                Título do Certificado
              </label>

              <Input
                id="certificate-titulo"
                placeholder="Ex.: Certificado de Excel Avançado"
                value={certificate.titulo}
                onChange={(e) =>
                  setCertificate({
                    ...certificate,
                    titulo: e.target.value,
                  })
                }
                className="w-full"
              />
            </div>

            {/* Instituição */}
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor="certificate-instituicao"
                className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200"
              >
                Instituição
              </label>

              <Input
                id="certificate-instituicao"
                placeholder="Ex.: Microsoft, Udemy, UEM..."
                value={certificate.instituicao}
                onChange={(e) =>
                  setCertificate({
                    ...certificate,
                    instituicao: e.target.value,
                  })
                }
                className="w-full"
              />
            </div>

            {/* Tipo */}
            <SelectField
              label="Tipo"
              value={certificate.tipo}
              onChange={(value) =>
                setCertificate({
                  ...certificate,
                  tipo: value,
                })
              }
              options={tipoOptions}
              placeholder="Selecione o tipo"
            />

            {/* Data */}
            <div className="flex min-w-0 flex-col gap-2">
              <label
                htmlFor="certificate-data"
                className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200"
              >
                Data de Emissão
              </label>

              <Input
                id="certificate-data"
                type="date"
                value={certificate.dataEmissao}
                onChange={(e) =>
                  setCertificate({
                    ...certificate,
                    dataEmissao: e.target.value,
                  })
                }
                className="w-full"
              />
            </div>
          </div>

          {/* =================================================
              DESCRIÇÃO
          ================================================== */}
          <div className="mt-5 flex flex-col gap-2">
            <label
              htmlFor="certificate-descricao"
              className="block min-h-5 text-sm font-semibold leading-5 text-gray-700 dark:text-gray-200"
            >
              Descrição
            </label>

            <TextArea
              id="certificate-descricao"
              placeholder="Descreva brevemente o certificado, curso ou competências adquiridas..."
              value={certificate.descricao}
              onChange={(e) =>
                setCertificate({
                  ...certificate,
                  descricao: e.target.value,
                })
              }
              className="min-h-28 w-full"
            />
          </div>

          {/* =================================================
              BOTÃO
          ================================================== */}
          <div className="mt-6 flex justify-end border-t border-gray-100 pt-5 dark:border-gray-800">
            <Button
              variant="primary"
              onPress={handleAddCertificate}
              isDisabled={
                !certificate.titulo.trim() ||
                !certificate.instituicao.trim()
              }
              className="w-full sm:w-auto"
            >
              <Icon icon="mdi:plus" />
              Adicionar Certificado
            </Button>
          </div>
        </div>
      </Card>

      {/* =====================================================
          ESTADO VAZIO
      ====================================================== */}
      {certificates.length === 0 && (
        <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 px-5 py-10 text-center dark:border-blue-900/50 dark:bg-blue-950/20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#155bb8] shadow-sm dark:bg-gray-900 dark:text-blue-300">
            <Icon
              icon="mdi:certificate-outline"
              className="text-4xl"
            />
          </div>

          <h3 className="mt-4 font-semibold text-gray-800 dark:text-gray-200">
            Nenhum certificado adicionado
          </h3>

          <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
            Adicione certificados, cursos e qualificações que
            possam fortalecer o seu currículo profissional.
          </p>
        </div>
      )}

      {/* =====================================================
          DICA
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
            Dê prioridade aos certificados mais relevantes para
            a sua área profissional e mantenha as informações
            atualizadas.
          </p>
        </div>
      </div>
    </div>
  )
}