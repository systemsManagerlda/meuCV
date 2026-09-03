export const PLANOS = {
  BASICO: {
    id: 'basico',
    nome: 'Básico',
    valor: 50,
    moeda: 'MZN',
    downloads: 1,
    recursos: {
      criarCV: true,
      melhorarDescricaoIA: true,
      melhorarPerfilIA: true,
      declaracaoHonra: true,
      exportPDF: true,
    },
  },
  PROFISSIONAL: {
    id: 'profissional',
    nome: 'Profissional',
    valor: 90,
    moeda: 'MZN',
    downloads: 2,
    recursos: {
      criarCV: true,
      melhorarDescricaoIA: true,
      melhorarPerfilIA: true,
      melhorarObjetivoIA: true,
      cartaApresentacao: true,
      declaracaoHonra: true,
      exportPDF: true,
      exportWord: true,
      compartilharURL: true,
    },
  },
  PREMIUM: {
    id: 'premium',
    nome: 'Premium',
    valor: 100,
    moeda: 'MZN',
    downloads: 3,
    recursos: {
      criarCV: true,
      melhorarDescricaoIA: true,
      melhorarPerfilIA: true,
      melhorarObjetivoIA: true,
      melhorarFotoIA: true,
      cartaApresentacao: true,
      cartaMotivacao: true,
      traducaoIngles: true,
      declaracaoHonra: true,
      exportPDF: true,
      exportWord: true,
      exportHTML: true,
      compartilharURL: true,
      analiseMercado: true,
      suportePrioritario: true,
    },
  },
}

export const NIVEL_ESCOLARIDADE = [
  'ensino_primario',
  'ensino_secundario',
  'ensino_medio',
  'tecnico_profissional',
  'licenciatura',
  'pos_graduacao',
  'mestrado',
  'doutoramento',
  'pos_doutoramento',
]

export const IDIOMAS = [
  'Português',
  'Inglês',
  'Francês',
  'Espanhol',
  'Italiano',
  'Alemão',
  'Chinês',
  'Russo',
  'Árabe',
  'Japonês',
]

export const NIVEL_IDIOMA = ['basico', 'intermediario', 'avancado', 'fluente', 'nativo']

export const GENEROS = ['masculino', 'feminino', 'outro', 'prefiro_nao_dizer']

export const ESTADO_CIVIL = ['solteiro', 'casado', 'divorciado', 'viuvo', 'uniao_estavel']

export const TIPOS_EXPERIENCIA = ['profissional', 'estagio', 'voluntario', 'freelancer', 'empreendedor']

export const REGIMES_TRABALHO = ['tempo_integral', 'meio_periodo', 'remoto', 'hibrido']