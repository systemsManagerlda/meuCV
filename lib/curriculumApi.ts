import axios from 'axios'

export type CurriculumResponse<T> = {
  returnCode: number
  returnMsg: string
  data: T
}

export type UserRole = 'cliente' | 'gestor' | 'administrador' | 'recrutador' | 'empresa'
export type PlanType = 'basico' | 'profissional' | 'premium' | 'empresarial'
export type PlanStatus = 'ativo' | 'pendente' | 'expirado' | 'cancelado' | 'teste'

export type CreateUserPayload = {
  nomeCompleto: string
  contato: { telefone: string; email: string }
  usuario: { username: string; password: string }
  tipoUsuario?: UserRole
  genero?: 'masculino' | 'feminino' | 'outro' | 'prefiro_nao_dizer'
  bi?: string
  nuit?: string
  passport?: string
  [key: string]: unknown
}

export type LoginPayload = { username: string; password: string }
export type LoginData = {
  usuario: {
    userId: string
    matricula: string
    nomeCompleto: string
    tipoUsuario: UserRole
    email: string
    genero: string
  }
  plano: {
    tipo: PlanType
    status: PlanStatus
    dataExpiracao?: string
    downloadsRestantes: number
    recursos?: Record<string, unknown>
  }
  gamificacao: {
    pontos: number
    nivel: number
    xp: number
    streak?: unknown
    insignias?: unknown[]
  }
  notificacoesNaoLidas: number
}
export type UserIdPayload = { userId: string }
export type CurriculumIdPayload = { userId: string; curriculoId: string }

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export const uploadCurriculumPhoto = async (file: File) => {
  const formData = new FormData();

  formData.append("image", file);

  const response = await api.patch(
    "/imagemCurriculum",
    formData,
    {
      headers: {
        "Content-Type": undefined,
      },
    }
  );

  return response.data;
};

export const curriculumApi = {
  createUser: (payload: CreateUserPayload) =>
    api.post<CurriculumResponse<{ userId: string; matricula: string; nomeCompleto: string; tipoUsuario: UserRole; email: string; plano: PlanType }>>('/createUserCurriculum', payload),

  validateUser: (payload: LoginPayload) =>
    api.post<CurriculumResponse<LoginData>>('/validateUserCurriculum', payload),

  getClientDashboard: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/getDashboardClienteCurriculum', payload),

  getManagerDashboard: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/getDashboardGestorCurriculum', payload),

  getAdminDashboard: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/getDashboardAdminCurriculum', payload),

  getUsers: (payload: Record<string, unknown>) =>
    api.post<CurriculumResponse<unknown>>('/getUserListCurriculum', payload),

  getUserDetail: (payload: UserIdPayload | { matricula: string } | { email: string }) =>
    api.post<CurriculumResponse<unknown>>('/getUserDetailCurriculum', payload),

  createCurriculum: (payload: { userId: string; curriculumData: unknown }) =>
    api.post<CurriculumResponse<unknown>>('/createCurriculum', payload),

  updateCurriculum: (payload: { userId: string; curriculoId: string; updateData: unknown }) =>
    api.post<CurriculumResponse<unknown>>('/updateCurriculum', payload),

  getCurriculos: (payload: { userId: string; ativo?: boolean }) =>
    api.post<CurriculumResponse<unknown>>('/getCurriculosCurriculum', payload),

  getCurriculoDetail: (payload: CurriculumIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/getCurriculoDetailCurriculum', payload),

  registerDownload: (payload: CurriculumIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/registerDownloadCurriculum', payload),

  improveTextIA: (payload: { userId: string; curriculoId: string; tipo: string; texto: string; contexto?: unknown }) =>
    api.post<CurriculumResponse<unknown>>('/melhorarTextoIACurriculum', payload),

  analyzeCurriculum: (payload: CurriculumIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/analisarCurriculoCurriculum', payload),

  registerPayment: (payload: { userId: string; paymentData: Record<string, unknown> }) =>
    api.post<CurriculumResponse<unknown>>('/registerPaymentCurriculum', payload),

  confirmPayment: (payload: { pagamentoId: string; confirmadoPor: string; observacoes?: string }) =>
    api.post<CurriculumResponse<unknown>>('/confirmPaymentCurriculum', payload),

  getPendingPayments: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/getPendingPaymentsCurriculum', payload),

  rejectPayment: (payload: { pagamentoId: string; rejeitadoPor: string; motivo?: string }) =>
    api.post<CurriculumResponse<unknown>>('/rejectPaymentCurriculum', payload),

  getFinancialReport: (payload: { mes?: number; ano?: number } = {}) =>
    api.post<CurriculumResponse<unknown>>('/getFinancialReportCurriculum', payload),

  updateUser: (payload: UserIdPayload & Record<string, unknown>) =>
    api.post<CurriculumResponse<unknown>>('/updateUserCurriculum', payload),

  deleteUser: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/deleteUserCurriculum', payload),

  exportUser: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/exportUserCurriculum', payload),

  requestPasswordReset: (payload: { email: string }) =>
    api.post<CurriculumResponse<unknown>>('/recuperar-senhaCurriculum', payload),

  verifyPasswordResetCode: (payload: { email: string; code: string; verificationId: string }) =>
    api.post<CurriculumResponse<unknown>>('/verificar-codigoCurriculum', payload),

  resetPassword: (payload: { email: string; newPassword: string; verificationId: string }) =>
    api.post<CurriculumResponse<unknown>>('/redefinir-senhaCurriculum', payload),

  getModelsReport: (payload: Record<string, unknown> = {}) =>
    api.post<CurriculumResponse<unknown>>('/getModelosReportCurriculum', payload),

  getSystemStats: (payload: Record<string, unknown> = {}) =>
    api.post<CurriculumResponse<unknown>>('/getSystemStatsCurriculum', payload),

  getNotifications: (payload: { userId: string; lida?: boolean; limit?: number; offset?: number }) =>
    api.post<CurriculumResponse<unknown>>('/getNotificationsCurriculum', payload),

  markNotificationRead: (payload: { userId: string; notificacaoId: string }) =>
    api.post<CurriculumResponse<unknown>>('/markNotificationReadCurriculum', payload),

  markAllNotificationsRead: (payload: UserIdPayload) =>
    api.post<CurriculumResponse<unknown>>('/markAllNotificationsReadCurriculum', payload),

  checkUsername: (payload: { username: string }) =>
    api.post<CurriculumResponse<{ username: string; disponivel: boolean; mensagem: string }>>('/checkUsernameCurriculum', payload),

  checkEmail: (payload: { email: string }) =>
    api.post<CurriculumResponse<{ email: string; disponivel: boolean; mensagem: string }>>('/checkEmailCurriculum', payload),
}
