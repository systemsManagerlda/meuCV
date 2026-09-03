/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'
import { useCurriculumStore } from '@/store/curriculumStore'
import toast from 'react-hot-toast'

export function useIA() {
  const { improveTextWithIA, analyzeCurriculum, isLoading } = useCurriculumStore()
  const [isProcessing, setIsProcessing] = useState(false)

  const improveText = async (curriculoId: string, tipo: string, texto: string, contexto?: any) => {
    setIsProcessing(true)
    try {
      return await improveTextWithIA(curriculoId, tipo, texto, contexto)
    } catch (error: any) {
      toast.error(error.message || 'Erro ao melhorar texto com IA')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  const analyze = async (curriculoId: string) => {
    setIsProcessing(true)
    try {
      return await analyzeCurriculum(curriculoId)
    } catch (error: any) {
      toast.error(error.message || 'Erro ao analisar currículo com IA')
      throw error
    } finally {
      setIsProcessing(false)
    }
  }

  return {
    improveText,
    analyze,
    isLoading: isLoading || isProcessing,
  }
}
