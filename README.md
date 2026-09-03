# Meu CV

Frontend Next.js + HeroUI v3.2.4 integrado exclusivamente ao contrato de API Curriculum fornecido.

## Fonte de dados

O backend é a fonte única de dados. O frontend não usa mocks, endpoints alternativos, `localStorage` como fonte de dados de currículo, nem rotas de download/exclusão de currículo que não existam no contrato fornecido.

As operações são encaminhadas somente para as 32 rotas `*Curriculum` fornecidas:

- autenticação/conta: `createUserCurriculum`, `validateUserCurriculum`, `recuperar-senhaCurriculum`, `verificar-codigoCurriculum`, `redefinir-senhaCurriculum`, `checkUsernameCurriculum`, `checkEmailCurriculum`
- dashboards/usuários: `getDashboardClienteCurriculum`, `getDashboardGestorCurriculum`, `getDashboardAdminCurriculum`, `getUserListCurriculum`, `getUserDetailCurriculum`, `updateUserCurriculum`, `deleteUserCurriculum`, `exportUserCurriculum`
- currículo: `createCurriculum`, `updateCurriculum`, `getCurriculosCurriculum`, `getCurriculoDetailCurriculum`, `registerDownloadCurriculum`
- IA: `melhorarTextoIACurriculum`, `analisarCurriculoCurriculum`
- pagamentos: `registerPaymentCurriculum`, `confirmPaymentCurriculum`, `getPendingPaymentsCurriculum`, `rejectPaymentCurriculum`, `getFinancialReportCurriculum`
- sistema/notificações/modelos: `getModelosReportCurriculum`, `getSystemStatsCurriculum`, `getNotificationsCurriculum`, `markNotificationReadCurriculum`, `markAllNotificationsReadCurriculum`

O objeto enviado em `createCurriculum`/`updateCurriculum` é o `curriculumData`/`updateData` compatível com o `CVSchema` e seus sub-schemas fornecidos. O design do template usa a estrutura de `DesignSchema` fornecida.

## Executar

1. Inicie o backend Express/Mongoose que contém as rotas e o `CurriculumSchema` fornecidos.
2. No frontend, crie `.env.local` a partir de `.env.example`:

```env
BACKEND_API_URL=http://localhost:5000
```

3. Instale as dependências:

```bash
npm install
```

4. Execute:

```bash
npm run dev
```

Frontend: `http://localhost:3000`

O proxy interno do Next apenas encaminha as requisições POST para as rotas exatas do backend; ele não implementa regras de negócio paralelas.

## Validação

```bash
npx tsc --noEmit
npm run lint
```
