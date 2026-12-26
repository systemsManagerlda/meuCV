/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";

/**
 * URL do backend separado.
 *
 * No arquivo .env.local:
 * BACKEND_API_URL=http://localhost:5000
 */
const API_URL = process.env.BACKEND_API_URL;

function getBackendUrl(): string {
  if (!API_URL) {
    throw new Error("BACKEND_API_URL não configurada.");
  }

  return API_URL.replace(/\/+$/, "");
}

/**
 * Extrair endpoint da URL.
 */
function getEndpoint(request: NextRequest): string | null {
  const { pathname } = new URL(request.url);

  const parts = pathname.split("/").filter(Boolean);
  const apiIndex = parts.indexOf("api");

  if (
    apiIndex === -1 ||
    apiIndex + 1 >= parts.length ||
    parts.length !== apiIndex + 2
  ) {
    return null;
  }

  return parts[apiIndex + 1];
}

/**
 * Interpretar resposta do backend.
 */
async function parseBackendResponse(response: Response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return await response.json();
  }

  const text = await response.text();

  return {
    returnCode: response.status,
    returnMsg: text || "Resposta recebida do backend",
  };
}

/**
 * Encaminha requisições POST para o backend.
 */
async function proxyToBackend(
  endpoint: string,
  request: NextRequest,
): Promise<NextResponse> {
  try {
    const backendUrl = `${getBackendUrl()}/${endpoint}`;

    const body = await request.json();

    const response = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await parseBackendResponse(response);

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Erro ao comunicar com o backend:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Erro desconhecido ao comunicar com o backend";

    return NextResponse.json(
      {
        returnCode: 500,
        returnMsg: "Erro ao comunicar com o backend",
        error: message,
      },
      { status: 500 },
    );
  }
}

/**
 * POST
 */
export async function POST(request: NextRequest) {
  try {
    const endpoint = getEndpoint(request);

    if (!endpoint) {
      return NextResponse.json(
        {
          returnCode: 400,
          returnMsg: "Endpoint da API não especificado ou inválido",
        },
        { status: 400 },
      );
    }

    const allowedEndpoints = [
      "createUserCurriculum",
      "validateUserCurriculum",
      "getDashboardClienteCurriculum",
      "getDashboardGestorCurriculum",
      "getDashboardAdminCurriculum",
      "getUserListCurriculum",
      "getUserDetailCurriculum",
      "createCurriculum",
      "updateCurriculum",
      "getCurriculosCurriculum",
      "getCurriculoDetailCurriculum",
      "registerDownloadCurriculum",
      "melhorarTextoIACurriculum",
      "analisarCurriculoCurriculum",
      "registerPaymentCurriculum",
      "confirmPaymentCurriculum",
      "getPendingPaymentsCurriculum",
      "rejectPaymentCurriculum",
      "getFinancialReportCurriculum",
      "updateUserCurriculum",
      "deleteUserCurriculum",
      "exportUserCurriculum",
      "recuperar-senhaCurriculum",
      "verificar-codigoCurriculum",
      "redefinir-senhaCurriculum",
      "getModelosReportCurriculum",
      "getSystemStatsCurriculum",
      "getNotificationsCurriculum",
      "markNotificationReadCurriculum",
      "markAllNotificationsReadCurriculum",
      "checkUsernameCurriculum",
      "checkEmailCurriculum",
    ];

    if (!allowedEndpoints.includes(endpoint)) {
      return NextResponse.json(
        {
          returnCode: 404,
          returnMsg: `Endpoint não encontrado: ${endpoint}`,
        },
        { status: 404 },
      );
    }

    return await proxyToBackend(endpoint, request);
  } catch (error) {
    console.error("API Error:", error);

    const message =
      error instanceof Error ? error.message : "Erro interno do servidor";

    return NextResponse.json(
      {
        returnCode: 500,
        returnMsg: message,
      },
      { status: 500 },
    );
  }
}

/**
 * PATCH
 *
 * Upload de fotografia do currículo para Amazon S3.
 *
 * Recebe FormData do frontend e encaminha
 * directamente para o backend Express.
 */
export async function PATCH(request: NextRequest) {
  try {
    const endpoint = getEndpoint(request);

    if (endpoint !== "imagemCurriculum") {
      return NextResponse.json(
        {
          success: false,
          message: "Endpoint PATCH não permitido.",
        },
        { status: 404 },
      );
    }

    const backendUrl = `${getBackendUrl()}/${endpoint}`;

    // Receber o formulário multipart do frontend.
    const formData = await request.formData();

    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Nenhuma fotografia foi enviada.",
        },
        { status: 400 },
      );
    }

    // Encaminhar para o Express.
    // Não definir Content-Type manualmente.
    const response = await fetch(backendUrl, {
      method: "PATCH",
      body: formData,
      cache: "no-store",
    });

    // Ler a resposta original do backend
    const responseText = await response.text();

    // Mostrar informações no terminal do Next.js
    console.log("");
    console.log("========== UPLOAD CURRÍCULO ==========");
    console.log("BACKEND URL:", backendUrl);
    console.log("BACKEND STATUS:", response.status);
    console.log("BACKEND RESPONSE:", responseText);
    console.log("======================================");
    console.log("");

    // Interpretar a resposta
    let data: any;

    try {
      data = JSON.parse(responseText);
    } catch {
      data = {
        success: false,
        message: responseText || "Resposta inválida do backend.",
      };
    }

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Erro no upload da fotografia:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Erro desconhecido ao carregar fotografia.";

    return NextResponse.json(
      {
        success: false,
        message: "Erro ao comunicar com o servidor de fotografias.",
        error: message,
      },
      { status: 500 },
    );
  }
}

/**
 * GET
 */
export async function GET() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: "Método não permitido. Utilize POST.",
    },
    { status: 405 },
  );
}

/**
 * PUT
 */
export async function PUT() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: "Método não permitido. Utilize POST.",
    },
    { status: 405 },
  );
}

/**
 * DELETE
 */
export async function DELETE() {
  return NextResponse.json(
    {
      returnCode: 405,
      returnMsg: "Método não permitido.",
    },
    { status: 405 },
  );
}
