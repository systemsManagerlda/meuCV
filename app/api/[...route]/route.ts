import { NextRequest, NextResponse } from 'next/server'

/**
 * URL do backend separado.
 *
 * No arquivo .env.local do Next.js coloque, por exemplo:
 *
 * BACKEND_API_URL=http://localhost:5000
 */
const API_URL = process.env.BACKEND_API_URL

/**
 * Verifica se a URL do backend foi configurada.
 */
function getBackendUrl(): string {
  if (!API_URL) {
    throw new Error('BACKEND_API_URL não configurada.')
  }

  return API_URL.replace(/\/+$/, '')
}

/**
 * Encaminha uma requisição para o backend.
 */
async function proxyToBackend(
  endpoint: string,
  request: NextRequest
): Promise<NextResponse> {
  try {
    const backendUrl = `${getBackendUrl()}/${endpoint}`

    const body = await request.json()

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    const response = await fetch(backendUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      cache: 'no-store',
    })

    /**
     * Tentar interpretar a resposta como JSON.
     */
    let data: unknown

    const contentType = response.headers.get('content-type') || ''

    if (contentType.includes('application/json')) {
      data = await response.json()
    } else {
      const text = await response.text()

      data = {
        returnCode: response.status,
        returnMsg: text || 'Resposta recebida do backend',
      }
    }

    return NextResponse.json(data, {
      status: response.status,
    })
  } catch (error) {
    console.error('Erro ao comunicar com o backend:', error)

    const message =
      error instanceof Error
        ? error.message
        : 'Erro desconhecido ao comunicar com o backend'

    return NextResponse.json(
      {
        returnCode: 500,
        returnMsg: 'Erro ao comunicar com o backend',
        error: message,
      },
      {
        status: 500,
      }
    )
  }
}

/**
 * POST
 *
 * Todas as operações são encaminhadas para o backend.
 */
export async function POST(request: NextRequest) {
  try {
    const { pathname } = new URL(request.url)

    /**
     * Exemplo:
     *
     * /api/curriculum/createUserCurriculum
     *
     * ficará:
     *
     * createUserCurriculum
     */
    const parts = pathname
      .split('/')
      .filter(Boolean)

    /**
     * Procurar o endpoint depois de /api/.
     */
    const apiIndex = parts.indexOf('api')

    if (apiIndex === -1 || apiIndex + 1 >= parts.length) {
      return NextResponse.json(
        {
          returnCode: 400,
          returnMsg: 'Endpoint da API não especificado',
        },
        {
          status: 400,
        }
      )
    }

    const endpoint = parts[apiIndex + 1] || ''

    if (parts.length !== apiIndex + 2) {
      return NextResponse.json(
        {
          returnCode: 404,
          returnMsg: 'Endpoint não encontrado',
        },
        { status: 404 },
      )
    }

    /**
     * ============================================================
     * ROTAS DO SISTEMA
     * ============================================================
     *
     * Todas são encaminhadas diretamente para o backend.
     */

    const allowedEndpoints = [
      'createUserCurriculum',
      'validateUserCurriculum',
      'getDashboardClienteCurriculum',
      'getDashboardGestorCurriculum',
      'getDashboardAdminCurriculum',
      'getUserListCurriculum',
      'getUserDetailCurriculum',
      'createCurriculum',
      'updateCurriculum',
      'getCurriculosCurriculum',
      'getCurriculoDetailCurriculum',
      'registerDownloadCurriculum',
      'melhorarTextoIACurriculum',
      'analisarCurriculoCurriculum',
      'registerPaymentCurriculum',
      'confirmPaymentCurriculum',
      'getPendingPaymentsCurriculum',
      'rejectPaymentCurriculum',
      'getFinancialReportCurriculum',
      'updateUserCurriculum',
      'deleteUserCurriculum',
      'exportUserCurriculum',
      'recuperar-senhaCurriculum',
      'verificar-codigoCurriculum',
      'redefinir-senhaCurriculum',
      'getModelosReportCurriculum',
      'getSystemStatsCurriculum',
      'getNotificationsCurriculum',
      'markNotificationReadCurriculum',
      'markAllNotificationsReadCurriculum',
      'checkUsernameCurriculum',
      'checkEmailCurriculum',
    ]

    if (!allowedEndpoints.includes(endpoint)) {
      return NextResponse.json(
        {
          returnCode: 404,
          returnMsg: `Endpoint não encontrado: ${endpoint}`,
        },
        {
          status: 404,
        }
      )
    }

    /**
     * Encaminhar para o backend.
     */
    return await proxyToBackend(endpoint, request)
  } catch (error) {
    console.error('API Error:', error)

    const message =
      error instanceof Error
        ? error.message
        : 'Erro interno do servidor'

    return NextResponse.json(
      {
        returnCode: 500,
        returnMsg: message,
      },
      {
        status: 500,
      }
    )
  }
}

/**
 * GET
 *
 * Se o frontend chamar esta rota usando GET,
 * retornamos método não permitido.
 */
export async function GET() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: 'Método não permitido. Utilize POST.',
    },
    {
      status: 405,
    }
  )
}

/**
 * PUT
 */
export async function PUT() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: 'Método não permitido. Utilize POST.',
    },
    {
      status: 405,
    }
  )
}

/**
 * PATCH
 */
export async function PATCH() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: 'Método não permitido. Utilize POST.',
    },
    {
      status: 405,
    }
  )
}

/**
 * DELETE
 */
export async function DELETE() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: 'Método não permitido. Utilize POST.',
    },
    {
      status: 405,
    }
  )
}