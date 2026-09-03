/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCurriculumStore } from '@/store/curriculumStore'
import { useState } from 'react'
import toast from 'react-hot-toast'

export function useCurriculum() {
  const {
    curriculos,
    currentCurriculum,
    isLoading,
    fetchCurriculos,
    createCurriculum,
    updateCurriculum,
    getCurriculumDetail,
    registerDownload,
    improveTextWithIA,
    analyzeCurriculum,
  } = useCurriculumStore()

  const [isProcessing, setIsProcessing] = useState(false)

  const handleCreate = async (data: any) => {
    setIsProcessing(true)
    try {
      const result = await createCurriculum(data)
      toast.success('Currículo criado com sucesso!')
      return result
    } catch (error: any) {
      toast.error(error.message || 'Erro ao criar currículo')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const handleUpdate = async (curriculoId: string, data: any) => {
    setIsProcessing(true)
    try {
      const result = await updateCurriculum(curriculoId, data)
      toast.success('Currículo atualizado com sucesso!')
      return result
    } catch (error: any) {
      toast.error(error.message || 'Erro ao atualizar currículo')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDownload = async (curriculoId: string) => {
    setIsProcessing(true)
    try {
      const result = await registerDownload(curriculoId)
      toast.success(`Download realizado! Restam ${result.downloadRestantes} downloads`)
      return result
    } catch (error: any) {
      toast.error(error.message || 'Erro ao realizar download')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const handleImproveText = async (curriculoId: string, tipo: string, texto: string, contexto?: any) => {
    setIsProcessing(true)
    try {
      const result = await improveTextWithIA(curriculoId, tipo, texto, contexto)
      toast.success('Texto melhorado com sucesso!')
      return result
    } catch (error: any) {
      toast.error(error.message || 'Erro ao melhorar texto')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAnalyze = async (curriculoId: string) => {
    setIsProcessing(true)
    try {
      const result = await analyzeCurriculum(curriculoId)
      toast.success('Análise concluída com sucesso!')
      return result
    } catch (error: any) {
      toast.error(error.message || 'Erro ao analisar currículo')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  return {
    curriculos,
    currentCurriculum,
    isLoading,
    isProcessing,
    fetchCurriculos,
    createCurriculum: handleCreate,
    updateCurriculum: handleUpdate,
    getCurriculumDetail,
    registerDownload: handleDownload,
    improveTextWithIA: handleImproveText,
    analyzeCurriculum: handleAnalyze,
  }
}