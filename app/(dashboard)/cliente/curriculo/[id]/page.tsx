
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { Button, Card, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { curriculumApi } from "@/lib/curriculumApi";
import toast from "react-hot-toast";

const formatDate = (value: any) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("pt-PT");
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="border-b border-[var(--line)] pb-7 last:border-0">
    <h2 className="mb-5 text-lg font-black text-[#172b4d] dark:text-white">
      {title}
    </h2>
    {children}
  </section>
);

const Field = ({
  label,
  value,
}: {
  label: string;
  value: any;
}) => {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) return null;

  return (
    <div className="min-w-0">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#98a2b3]">
        {label}
      </p>
      <p className="break-words text-sm font-medium text-[#344054] dark:text-slate-300">
        {String(value)}
      </p>
    </div>
  );
};

export default function CurriculoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuthStore();

  const [cv, setCv] = useState<any>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    if (!user?.userId || !id) return;

    let mounted = true;

    curriculumApi
      .getCurriculoDetail({
        userId: user.userId,
        curriculoId: id,
      })
      .then((r) => {
        if (mounted) {
          setCv((r.data.data as any)?.curriculo || null);
        }
      })
      .catch((e: any) => {
        toast.error(
          e?.response?.data?.returnMsg ||
          "Erro ao carregar currículo"
        );
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [user?.userId, id]);

  const analyze = async () => {
    if (!user) return;

    setAnalyzing(true);

    try {
      const r = await curriculumApi.analyzeCurriculum({
        userId: user.userId,
        curriculoId: id,
      });

      setAnalysis(r.data.data);
      toast.success("Análise concluída");
    } catch (e: any) {
      toast.error(
        e?.response?.data?.returnMsg ||
        "Erro na análise"
      );
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-[#667085]">
        A carregar currículo...
      </div>
    );
  }

  if (!cv) {
    return (
      <Card className="rounded-3xl p-10 text-center">
        <p className="font-black">
          Currículo não encontrado.
        </p>
        <Button
          className="mt-4"
          onPress={() => router.push("/cliente/meus-cvs")}
        >
          Voltar
        </Button>
      </Card>
    );
  }

  const personal = cv.dadosPessoais || {};
  const photo = personal.fotografia?.url ||
    personal.fotografia?.originalUrl;

  const education = cv.formacaoAcademica || [];
  const experience = cv.experienciaProfissional || [];
  const certificates = cv.certificados || [];
  const portfolio = cv.portfolio || [];

  const skills = cv.competencias || {};

  const skillGroups = [
    {
      title: "Competências técnicas",
      items: skills.tecnicas || [],
      field: "nome",
    },
    {
      title: "Competências pessoais",
      items: skills.pessoais || [],
      field: "nome",
    },
    {
      title: "Programas informáticos",
      items: skills.programasInformaticos || [],
      field: "nome",
    },
    {
      title: "Idiomas",
      items: skills.idiomas || [],
      field: "idioma",
    },
  ];

  return (
    <div className="space-y-7">

      {/* CABEÇALHO */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">
            Currículo
          </p>

          <h1 className="mt-2 text-4xl font-black">
            {cv.titulo || "Meu Currículo"}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Chip size="sm">{cv.status || "rascunho"}</Chip>

            <span className="text-sm text-[#667085]">
              Versão {cv.versao || 1} ·{" "}
              {cv.modeloNome || cv.modelo}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onPress={analyze}
            isDisabled={analyzing}
          >
            <Icon icon="mdi:brain" />
            {analyzing ? "A analisar..." : "Analisar CV"}
          </Button>

          <Button
            variant="primary"
            onPress={() =>
              router.push(`/cliente/criar-cv`)
            }
          >
            <Icon icon="mdi:pencil-outline" />
            Editar
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">

        {/* CONTEÚDO DO CURRÍCULO */}
        <Card className="rounded-3xl border border-[var(--line)] bg-white p-6 dark:bg-[#0c192a]">
          <div className="space-y-8">

            {/* DADOS PESSOAIS */}
            <Section title="Dados pessoais">
              <div className="flex flex-col gap-6 sm:flex-row">
                {photo && (
                  <img
                    src={photo}
                    alt={personal.nomeCompleto || "Fotografia"}
                    className="h-32 w-32 rounded-2xl border border-[var(--line)] object-cover"
                  />
                )}

                <div className="grid flex-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Nome completo"
                    value={personal.nomeCompleto}
                  />
                  <Field
                    label="Nome social"
                    value={personal.nomeSocial}
                  />
                  <Field
                    label="Data de nascimento"
                    value={formatDate(personal.dataNascimento)}
                  />
                  <Field
                    label="Nacionalidade"
                    value={personal.nacionalidade}
                  />
                  <Field
                    label="Estado civil"
                    value={personal.estadoCivil}
                  />
                  <Field
                    label="Género"
                    value={personal.genero}
                  />
                  <Field
                    label="Telefone"
                    value={personal.telefone}
                  />
                  <Field
                    label="E-mail"
                    value={personal.email}
                  />
                  <Field
                    label="Cidade"
                    value={personal.cidade}
                  />
                  <Field
                    label="Bairro"
                    value={personal.bairro}
                  />
                  <Field
                    label="Endereço"
                    value={personal.endereco}
                  />
                </div>
              </div>

              {personal.resumoPessoal && (
                <div className="mt-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#98a2b3]">
                    Resumo pessoal
                  </p>
                  <p className="whitespace-pre-line text-sm leading-7 text-[#475467] dark:text-slate-300">
                    {personal.resumoPessoal}
                  </p>
                </div>
              )}
            </Section>

            {/* OBJECTIVO PROFISSIONAL */}
            {cv.objetivoProfissional?.texto && (
              <Section title="Objectivo profissional">
                <p className="whitespace-pre-line text-sm leading-7 text-[#475467] dark:text-slate-300">
                  {cv.objetivoProfissional.texto}
                </p>
              </Section>
            )}

            {/* PERFIL PROFISSIONAL */}
            {cv.perfilProfissional?.texto && (
              <Section title="Perfil profissional">
                <p className="whitespace-pre-line text-sm leading-7 text-[#475467] dark:text-slate-300">
                  {cv.perfilProfissional.texto}
                </p>
              </Section>
            )}

            {/* FORMAÇÃO ACADÉMICA */}
            {education.length > 0 && (
              <Section title="Formação académica">
                <div className="space-y-5">
                  {education.map((item: any, index: number) => (
                    <div
                      key={item.educationId || index}
                      className="rounded-xl bg-[#f5f8fc] p-5 dark:bg-[#102033]"
                    >
                      <h3 className="font-bold text-[#172b4d] dark:text-white">
                        {item.curso || "Curso não especificado"}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#155bb8]">
                        {item.instituicao}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.nivel && (
                          <Chip size="sm" variant="soft">
                            {item.nivel}
                          </Chip>
                        )}
                        {item.estado && (
                          <Chip size="sm" variant="soft">
                            {item.estado}
                          </Chip>
                        )}
                      </div>

                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <Field
                          label="País"
                          value={item.paisInstituicao}
                        />
                        <Field
                          label="Ano de conclusão"
                          value={item.anoConclusao}
                        />
                      </div>

                      {item.descricao && (
                        <p className="mt-3 text-sm leading-6 text-[#667085] dark:text-slate-400">
                          {item.descricao}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* EXPERIÊNCIA PROFISSIONAL */}
            {experience.length > 0 && (
              <Section title="Experiência profissional">
                <div className="space-y-5">
                  {experience.map((item: any, index: number) => (
                    <div
                      key={item.experienceId || index}
                      className="rounded-xl bg-[#f5f8fc] p-5 dark:bg-[#102033]"
                    >
                      <h3 className="font-bold text-[#172b4d] dark:text-white">
                        {item.cargo || "Cargo não especificado"}
                      </h3>

                      <p className="mt-1 font-semibold text-[#155bb8]">
                        {item.empresa}
                      </p>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <Field
                          label="Data de início"
                          value={formatDate(item.dataInicio)}
                        />
                        <Field
                          label="Data de fim"
                          value={
                            item.empregoAtual
                              ? "Actualmente"
                              : formatDate(item.dataFim)
                          }
                        />
                        <Field
                          label="Sector"
                          value={item.setor}
                        />
                        <Field
                          label="Regime"
                          value={item.regime}
                        />
                      </div>

                      {item.descricao && (
                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#475467] dark:text-slate-300">
                          {item.descricao}
                        </p>
                      )}

                      {item.responsabilidades?.length > 0 && (
                        <div className="mt-4">
                          <p className="mb-2 text-sm font-bold">
                            Responsabilidades
                          </p>
                          <ul className="list-disc space-y-1 pl-5 text-sm text-[#667085]">
                            {item.responsabilidades.map(
                              (v: any, i: number) => (
                                <li key={i}>{v}</li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      {item.conquistas?.length > 0 && (
                        <div className="mt-4">
                          <p className="mb-2 text-sm font-bold">
                            Conquistas
                          </p>
                          <ul className="list-disc space-y-1 pl-5 text-sm text-[#667085]">
                            {item.conquistas.map(
                              (v: any, i: number) => (
                                <li key={i}>{v}</li>
                              )
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* COMPETÊNCIAS */}
            {skillGroups.some((group) => group.items.length > 0) && (
              <Section title="Competências">
                <div className="space-y-6">
                  {skillGroups.map((group) => {
                    if (!group.items.length) return null;

                    return (
                      <div key={group.title}>
                        <h3 className="mb-3 text-sm font-bold">
                          {group.title}
                        </h3>

                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item: any, index: number) => {
                            const name = item[group.field];

                            if (!name) return null;

                            return (
                              <Chip
                                key={index}
                                color="accent"
                                variant="soft"
                              >
                                {name}
                                {item.nivel
                                  ? ` · ${item.nivel}`
                                  : ""}
                              </Chip>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Section>
            )}

            {/* CERTIFICADOS */}
            {certificates.length > 0 && (
              <Section title="Certificados">
                <div className="space-y-4">
                  {certificates.map((item: any, index: number) => (
                    <div
                      key={item.certificadoId || index}
                      className="rounded-xl bg-[#f5f8fc] p-4 dark:bg-[#102033]"
                    >
                      <h3 className="font-bold">
                        {item.titulo}
                      </h3>
                      <p className="mt-1 text-sm text-[#155bb8]">
                        {item.instituicao}
                      </p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <Field
                          label="Data de emissão"
                          value={formatDate(item.dataEmissao)}
                        />
                        <Field
                          label="Tipo"
                          value={item.tipo}
                        />
                      </div>
                      {item.descricao && (
                        <p className="mt-3 text-sm text-[#667085]">
                          {item.descricao}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* PORTFÓLIO */}
            {portfolio.length > 0 && (
              <Section title="Portfólio">
                <div className="space-y-4">
                  {portfolio.map((item: any, index: number) => (
                    <div
                      key={item.portfolioId || index}
                      className="rounded-xl bg-[#f5f8fc] p-4 dark:bg-[#102033]"
                    >
                      <h3 className="font-bold">
                        {item.titulo || item.nome || `Projecto ${index + 1}`}
                      </h3>
                      {item.descricao && (
                        <p className="mt-2 text-sm leading-6 text-[#667085]">
                          {item.descricao}
                        </p>
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-block text-sm font-semibold text-[#155bb8]"
                        >
                          Consultar projecto
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

          </div>
        </Card>

        {/* PAINEL LATERAL */}
        <div className="space-y-6">
          <Card className="rounded-3xl border border-[var(--line)] bg-white p-6 dark:bg-[#0c192a]">
            <p className="text-xs font-black uppercase tracking-wider text-[#98a2b3]">
              Resumo
            </p>

            <div className="mt-5 grid gap-3">
              {[
                [
                  "mdi:download-outline",
                  "Downloads",
                  cv.totalDownloads || 0,
                ],
                [
                  "mdi:eye-outline",
                  "Visualizações",
                  cv.totalVisualizacoes || 0,
                ],
                [
                  "mdi:calendar-outline",
                  "Actualizado",
                  formatDate(cv.dataAtualizacao),
                ],
              ].map(([icon, label, value]) => (
                <div
                  key={String(label)}
                  className="flex items-center gap-3 rounded-xl bg-[#f5f8fc] p-3 dark:bg-[#102033]"
                >
                  <Icon
                    icon={String(icon)}
                    className="text-xl text-[#155bb8]"
                  />
                  <div>
                    <p className="text-xs text-[#98a2b3]">
                      {label}
                    </p>
                    <p className="font-black">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {analysis && (
            <Card className="rounded-3xl border border-[#155bb8]/20 bg-[#f5f9ff] p-6 dark:bg-[#0d1c30]">
              <div className="flex items-center gap-2">
                <Icon
                  icon="mdi:chart-donut"
                  className="text-xl text-[#155bb8]"
                />
                <p className="font-black">Análise</p>
              </div>

              <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-6 text-[#475467] dark:text-slate-300">
                {typeof analysis === "string"
                  ? analysis
                  : analysis.resumo ||
                    analysis.conclusao ||
                    "Análise concluída com sucesso."}
              </pre>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
