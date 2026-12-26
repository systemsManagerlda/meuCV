/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useRef, useState } from 'react'
import { Button, Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import { uploadCurriculumPhoto } from "@/lib/curriculumApi";

interface StepPhotoProps {
  formData: any
  updateFormData: (data: any) => void
}

export default function StepPhoto({
  formData,
  updateFormData,
}: StepPhotoProps) {
  const [photo, setPhoto] = useState<string | null>(
    formData.dadosPessoais?.fotografia?.url || null
  )

  const [isUploading, setIsUploading] = useState(false)

  const fileInputRef =
    useRef<HTMLInputElement>(null)

  const fotografia =
    formData.dadosPessoais?.fotografia

  /**
   * ========================================
   * CARREGAR FOTOGRAFIA PARA O AMAZON S3
   * ========================================
   */
  const handlePhotoUpload = async (file: File) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]

    if (!allowedTypes.includes(file.type)) {
      alert("Formato não permitido. Utilize JPG, PNG ou WEBP.")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("A fotografia não pode ultrapassar 5 MB.")
      return
    }

    try {
      setIsUploading(true)

      const response = await uploadCurriculumPhoto(file)

      if (!response?.success || !response?.url) {
        throw new Error(
          response?.message || "Não foi possível carregar a fotografia."
        )
      }

      // Guardar apenas o URL devolvido pelo Amazon S3 no formulário.
      updateFormData({
        dadosPessoais: {
          ...formData.dadosPessoais,
          fotografia: {
            url: response.url,
            originalUrl: response.url,
            melhoradaPorIA: false,
            formato: file.type,
            tamanho: file.size,
          },
        },
      })

      setPhoto(response.url)
    } catch (error: any) {
      console.error("Erro ao carregar fotografia:", error)
      alert(
        error?.response?.data?.message ||
        error?.message ||
        "Ocorreu um erro ao carregar a fotografia. Tente novamente."
      )
    } finally {
      setIsUploading(false)
    }
  }

  /**
   * ========================================
   * CARREGAR FOTO
   * ========================================
   */
  const handleFileUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    void handlePhotoUpload(file)

    // Permite selecionar novamente o mesmo arquivo
    event.target.value = ''
  }

  /**
   * ========================================
   * ABRIR SELETOR
   * ========================================
   */
  const handleSelectPhoto = () => {
    if (isUploading) return

    fileInputRef.current?.click()
  }

  /**
   * ========================================
   * CAPTURAR FOTO PELA CÂMERA
   * ========================================
   */
  const handleCameraCapture = () => {
    if (isUploading) return

    const input = document.createElement('input')

    input.type = 'file'
    input.accept = 'image/*'
    input.capture = 'environment'

    input.onchange = (event) => {
      const target =
        event.target as HTMLInputElement

      const file = target.files?.[0]

      if (!file) {
        return
      }

      void handlePhotoUpload(file)
    }

    input.click()
  }

  /**
   * ========================================
   * REMOVER FOTO
   * ========================================
   */
  const handleRemovePhoto = () => {
    if (isUploading) return

    setPhoto(null)

    updateFormData({
      dadosPessoais: {
        ...formData.dadosPessoais,
        fotografia: undefined,
      },
    })
  }

  const isBusy = isUploading

  return (
    <div className="w-full space-y-6">
      {/* =====================================================
          CABEÇALHO
      ====================================================== */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c3f83] via-[#155bb8] to-[#2878dc] p-6 text-white shadow-xl md:p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

        <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-blue-300/10 blur-2xl" />

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <Icon
                icon="mdi:camera-account"
                className="text-3xl"
              />
            </div>

            <div className="min-w-0">
              <div className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-blue-100">
                Etapa 06
              </div>

              <h2 className="text-2xl font-bold md:text-3xl">
                Fotografia
              </h2>

              <p className="mt-1 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
                Adicione uma fotografia profissional para
                personalizar o seu currículo.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <Icon
              icon={
                photo
                  ? 'mdi:check-circle-outline'
                  : 'mdi:image-outline'
              }
              className="text-2xl"
            />

            <div>
              <div className="text-sm font-bold">
                {photo ? 'Fotografia adicionada' : 'Sem fotografia'}
              </div>

              <div className="text-xs text-blue-100">
                {photo
                  ? 'Pronta para o currículo'
                  : 'Opcional'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          ÁREA PRINCIPAL
      ====================================================== */}
      <Card className="overflow-hidden border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-gray-800 dark:bg-gray-800/30 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155bb8] dark:bg-blue-950/40 dark:text-blue-300">
              <Icon
                icon="mdi:image-plus-outline"
                className="text-xl"
              />
            </div>

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                Sua fotografia
              </h3>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Escolha uma fotografia clara e profissional.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-8">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-14">
            {/* =================================================
                PREVIEW
            ================================================== */}
            <div className="flex shrink-0 flex-col items-center">
              <div className="relative">
                {photo ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo}
                      alt="Foto do perfil"
                      className="h-52 w-52 rounded-full border-8 border-white object-cover shadow-xl ring-2 ring-blue-100 dark:border-gray-900 dark:ring-blue-900/50 md:h-60 md:w-60"
                    />

                    {/* Remover */}
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      disabled={isBusy}
                      aria-label="Remover fotografia"
                      className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-lg transition hover:bg-red-50 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-900 dark:hover:bg-red-950/30"
                    >
                      <Icon
                        icon="mdi:delete-outline"
                        className="text-xl"
                      />
                    </button>

                    {/* Estado */}
                    <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 shadow-sm dark:border-green-900/50 dark:bg-green-950/30 dark:text-green-300">
                      <Icon
                        icon="mdi:check-circle"
                        className="text-sm"
                      />
                      Fotografia adicionada
                    </div>

                    {/* IA */}
                    {fotografia?.melhoradaPorIA && (
                      <div className="absolute -right-3 bottom-8 flex items-center gap-1.5 rounded-full bg-[#155bb8] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                        <Icon
                          icon="mdi:robot"
                          className="text-sm"
                        />
                        Melhorada por IA
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex h-52 w-52 items-center justify-center rounded-full border-4 border-dashed border-blue-200 bg-blue-50/60 dark:border-blue-900/50 dark:bg-blue-950/20 md:h-60 md:w-60">
                    <div className="text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#155bb8] shadow-sm dark:bg-gray-900 dark:text-blue-300">
                        <Icon
                          icon="mdi:camera-plus-outline"
                          className="text-4xl"
                        />
                      </div>

                      <p className="mt-3 text-sm font-semibold text-gray-600 dark:text-gray-300">
                        Sem fotografia
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Adicione uma foto
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* =================================================
                OPÇÕES
            ================================================== */}
            <div className="w-full max-w-md">
              {/* Input escondido */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleFileUpload}
              />

              <div className="space-y-3">
                <Button
                  variant="primary"
                  onPress={handleSelectPhoto}
                  isDisabled={isBusy}
                  className="h-12 w-full"
                >
                  <Icon icon="mdi:upload" />

                  {isUploading
                    ? 'A carregar fotografia...'
                    : 'Carregar fotografia'}
                </Button>

                <Button
                  variant="secondary"
                  onPress={handleCameraCapture}
                  isDisabled={isBusy}
                  className="h-12 w-full"
                >
                  <Icon icon="mdi:camera-outline" />

                  Tirar fotografia
                </Button>
              </div>

              {/* Informação */}
              <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#155bb8] shadow-sm dark:bg-gray-900">
                    <Icon
                      icon="mdi:information-outline"
                      className="text-lg"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#0c3f83] dark:text-blue-200">
                      Recomendações
                    </p>

                    <ul className="mt-2 space-y-1.5 text-xs leading-5 text-gray-600 dark:text-gray-400">
                      <li className="flex gap-2">
                        <span className="text-[#155bb8]">•</span>
                        Use uma fotografia recente.
                      </li>

                      <li className="flex gap-2">
                        <span className="text-[#155bb8]">•</span>
                        Prefira boa iluminação.
                      </li>

                      <li className="flex gap-2">
                        <span className="text-[#155bb8]">•</span>
                        Mantenha o rosto bem enquadrado.
                      </li>

                      <li className="flex gap-2">
                        <span className="text-[#155bb8]">•</span>
                        Evite imagens desfocadas.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* =====================================================
          INFORMAÇÕES SOBRE IA
      ====================================================== */}
      <Card className="border border-blue-100 bg-white shadow-sm dark:border-blue-900/50 dark:bg-gray-900">
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#155bb8] dark:bg-blue-950/40 dark:text-blue-300">
              <Icon
                icon="mdi:robot-outline"
                className="text-2xl"
              />
            </div>

            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white">
                Otimização da fotografia
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">
                O sistema pode indicar quando uma fotografia já
                foi marcada como melhorada por IA.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/30">
                  <Icon
                    icon="mdi:brightness-6"
                    className="text-xl text-[#155bb8]"
                  />

                  <p className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                    Iluminação
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/30">
                  <Icon
                    icon="mdi:image-filter-center-focus"
                    className="text-xl text-[#155bb8]"
                  />

                  <p className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                    Nitidez
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/30">
                  <Icon
                    icon="mdi:crop"
                    className="text-xl text-[#155bb8]"
                  />

                  <p className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                    Enquadramento
                  </p>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-800 dark:bg-gray-800/30">
                  <Icon
                    icon="mdi:image-area-close"
                    className="text-xl text-[#155bb8]"
                  />

                  <p className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-300">
                    Qualidade
                  </p>
                </div>
              </div>
            </div>
          </div>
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
            Uma boa fotografia profissional deve transmitir
            confiança, ser atual e apresentar o rosto de forma
            clara. Escolha um fundo simples e evite elementos
            que distraiam a atenção.
          </p>
        </div>
      </div>
    </div>
  )
}