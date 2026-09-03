/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ApiResponse<T = any> {
  returnCode: number
  returnMsg: string
  data?: T
}

export interface PaginatedResponse<T = any> {
  list: T[]
  totalCount: number
  totalPage: number
  curPage: number
  pageSize: number
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  usuario: {
    userId: string
    matricula: string
    nomeCompleto: string
    tipoUsuario: string
    email: string
    genero: string
  }
  plano: {
    tipo: string
    status: string
    dataExpiracao: string
    downloadsRestantes: number
    recursos: Record<string, boolean>
  }
  gamificacao: {
    pontos: number
    nivel: number
    xp: number
    streak: number
    insignias: any[]
  }
  notificacoesNaoLidas: number
}

export interface CreateUserRequest {
  nomeCompleto: string
  contato: {
    email: string
    telefone: string
  }
  usuario: {
    username: string
    password: string
  }
  genero?: string
  tipoUsuario?: string
}

export interface CreateCurriculumRequest {
  titulo: string
  modelo: string
  modeloNome: string
  modeloCategoria?: string
  isPremium?: boolean
  dadosPessoais?: any
  formacaoAcademica?: any[]
  experienciaProfissional?: any[]
  competencias?: any
  objetivoProfissional?: any
  perfilProfissional?: any
  certificados?: any[]
  design?: any
}

export interface ImproveTextRequest {
  userId: string
  curriculoId: string
  tipo: 'descricao_experiencia' | 'perfil_profissional' | 'objetivo' | 'reescrita' | 'ortografia'
  texto: string
  contexto?: any
}

export interface PaymentRequest {
  plano: string
  valor: number
  moeda?: string
  formaPagamento: string
  referencia?: string
  comprovante?: string
  tipoComprovante?: string
  observacoes?: string
  periodo?: string
  cupom?: any
}