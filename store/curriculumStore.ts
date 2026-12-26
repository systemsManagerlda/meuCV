/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { curriculumApi } from "@/lib/curriculumApi";
import { useAuthStore } from "@/store/authStore";

interface Curriculum {
  curriculoId: string;
  titulo: string;
  modelo: string;
  modeloNome?: string;
  isPremium: boolean;
  dataCriacao: string;
  dataAtualizacao?: string;
  totalDownloads: number;
  totalVisualizacoes: number;
  ativo: boolean;
  publicado?: boolean;
  publico?: boolean;
  status: "rascunho" | "completo" | "revisao" | "publicado" | "arquivado";
  versao: number;
  slug?: string;
}

interface CurriculumState {
  curriculos: Curriculum[];
  currentCurriculum: any | null;
  isLoading: boolean;
  fetchCurriculos: () => Promise<void>;
  createCurriculum: (data: any) => Promise<any>;
  updateCurriculum: (curriculoId: string, data: any) => Promise<any>;
  getCurriculumDetail: (curriculoId: string) => Promise<any>;
  registerDownload: (curriculoId: string) => Promise<any>;
  improveTextWithIA: (
    curriculoId: string,
    tipo: string,
    texto: string,
    contexto?: any,
  ) => Promise<string>;
  analyzeCurriculum: (curriculoId: string) => Promise<any>;
}

function getUserId(): string {
  const userId = useAuthStore.getState().user?.userId;
  if (!userId) throw new Error("Utilizador não autenticado.");
  return userId;
}

function getApiError(error: any, fallback: string): Error {
  return new Error(error?.response?.data?.returnMsg || fallback);
}

export const useCurriculumStore = create<CurriculumState>((set, get) => ({
  curriculos: [],
  currentCurriculum: null,
  isLoading: false,

  fetchCurriculos: async () => {
    set({ isLoading: true });
    try {
      const response = await curriculumApi.getCurriculos({
        userId: getUserId(),
      });
      const data = response.data.data as { curriculos?: Curriculum[] };
      set({ curriculos: data.curriculos || [], isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw getApiError(error, "Erro ao carregar currículos");
    }
  },

  createCurriculum: async (data: any) => {
    set({ isLoading: true });
    try {
      const response = await curriculumApi.createCurriculum({
        userId: getUserId(),
        curriculumData: data,
      });
      set({ isLoading: false });
      await get().fetchCurriculos();
      return response.data.data;
    } catch (error) {
      set({ isLoading: false });
      throw getApiError(error, "Erro ao criar currículo");
    }
  },

  updateCurriculum: async (curriculoId: string, data: any) => {
    set({ isLoading: true });
    try {
      const response = await curriculumApi.updateCurriculum({
        userId: getUserId(),
        curriculoId,
        updateData: data,
      });
      set({ isLoading: false });
      await get().fetchCurriculos();
      return response.data.data;
    } catch (error) {
      set({ isLoading: false });
      throw getApiError(error, "Erro ao atualizar currículo");
    }
  },

  getCurriculumDetail: async (curriculoId: string) => {
    set({
      isLoading: true,
      currentCurriculum: null,
    });

    try {
      const response = await curriculumApi.getCurriculoDetail({
        userId: getUserId(),
        curriculoId,
      });

      const curriculo = (response.data.data as any)?.curriculo;

      if (!curriculo) {
        throw new Error("Não foi possível encontrar os dados do currículo.");
      }

      set({
        currentCurriculum: curriculo,
        isLoading: false,
      });

      return curriculo;
    } catch (error) {
      set({
        currentCurriculum: null,
        isLoading: false,
      });

      throw getApiError(error, "Erro ao buscar detalhes do currículo");
    }
  },

  registerDownload: async (curriculoId: string) => {
    try {
      const userId = getUserId();

      // Procurar o currículo na lista carregada
      const curriculo = get().curriculos.find(
        (c) => String(c.curriculoId) === String(curriculoId),
      );

      // Se não estiver na lista, verificar o currículo actual
      const currentCurriculum = get().currentCurriculum;

      const idFinal =
        curriculo?.curriculoId ||
        (String(currentCurriculum?.curriculoId) === String(curriculoId)
          ? currentCurriculum.curriculoId
          : null);

      if (!idFinal) {
        throw new Error(
          "Currículo não encontrado na lista de currículos do utilizador.",
        );
      }

      const response = await curriculumApi.registerDownload({
        userId,
        curriculoId: idFinal,
      });

      await get().fetchCurriculos();

      return response.data.data;
    } catch (error) {
      throw getApiError(error, "Erro ao registar download");
    }
  },

  improveTextWithIA: async (
    curriculoId: string,
    tipo: string,
    texto: string,
    contexto?: any,
  ) => {
    try {
      const response = await curriculumApi.improveTextIA({
        userId: getUserId(),
        curriculoId,
        tipo,
        texto,
        contexto,
      });
      return (response.data.data as any).resultado;
    } catch (error) {
      throw getApiError(error, "Erro ao melhorar texto com IA");
    }
  },

  analyzeCurriculum: async (curriculoId: string) => {
    try {
      const response = await curriculumApi.analyzeCurriculum({
        userId: getUserId(),
        curriculoId,
      });
      return response.data.data;
    } catch (error) {
      throw getApiError(error, "Erro ao analisar currículo");
    }
  },
}));
