'use client'

import NextLink from 'next/link'
import Image from 'next/image'
import { Button, Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import Navbar from '@/components/common/Navbar'
import Footer from '@/components/common/Footer'

const features = [
  ['mdi:file-document-edit-outline', 'Construtor inteligente', 'Preencha as informações do seu percurso e monte o CV por etapas.'],
  ['mdi:robot-outline', 'IA para melhorar textos', 'Use a rota de IA disponível no seu plano para aperfeiçoar perfil, objetivo e experiências.'],
  ['mdi:palette-outline', 'Design profissional', 'Escolha layout, cores, tipografia, colunas, bordas e secções do seu CV.'],
  ['mdi:chart-box-outline', 'Análise do currículo', 'Obtenha uma análise do CV através da funcionalidade de análise disponibilizada pelo backend.'],
  ['mdi:download-outline', 'Downloads controlados', 'Os downloads respeitam os limites e regras definidos no seu plano.'],
  ['mdi:bell-outline', 'Notificações', 'Acompanhe pagamentos, alterações, sistema e outros avisos da sua conta.'],
]

const plans = [
  ['Básico', 'basico', 'Para começar a construir uma presença profissional.'],
  ['Profissional', 'profissional', 'Mais recursos para quem está em procura ativa.'],
  ['Premium', 'premium', 'Para quem quer aproveitar mais recursos da plataforma.'],
  ['Empresarial', 'empresarial', 'Plano previsto no modelo de dados da plataforma.'],
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-[var(--line)]">
          <div className="absolute inset-0 soft-grid" />
          <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-[#155bb8]/12 blur-3xl" />
          <div className="absolute right-[5%] top-40 h-96 w-96 rounded-full bg-[#0c3f83]/10 blur-3xl" />
          <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#155bb8]/20 bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#155bb8] dark:bg-[#0d1c30]">
                <Icon icon="mdi:star-four-points" /> O CV certo para a oportunidade certa
              </div>
              <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-[#101828] dark:text-white md:text-7xl">Transforme sua experiência em um <span className="brand-text">CV que se destaca.</span></h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#667085] dark:text-slate-400">Crie, organize, analise e atualize os seus currículos numa experiência simples, moderna e conectada às regras do seu plano.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <NextLink href="/register"><Button variant="primary" size="lg"><Icon icon="mdi:rocket-launch-outline" /> Começar agora</Button></NextLink>
                <NextLink href="/login"><Button variant="secondary" size="lg"><Icon icon="mdi:login" /> Já tenho conta</Button></NextLink>
              </div>
              <div className="mt-10 flex flex-wrap gap-6 border-t border-[var(--line)] pt-7">
                <div><p className="text-2xl font-black text-[#155bb8]">01</p><p className="text-xs font-semibold text-[#667085]">Criar perfil</p></div>
                <div><p className="text-2xl font-black text-[#155bb8]">02</p><p className="text-xs font-semibold text-[#667085]">Montar CV</p></div>
                <div><p className="text-2xl font-black text-[#155bb8]">03</p><p className="text-xs font-semibold text-[#667085]">Melhorar & analisar</p></div>
                <div><p className="text-2xl font-black text-[#155bb8]">04</p><p className="text-xs font-semibold text-[#667085]">Exportar</p></div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-5 rounded-[36px] bg-[#155bb8]/10 blur-2xl" />
              <Card className="relative overflow-hidden rounded-[32px] border border-[#155bb8]/15 bg-white/90 p-4 shadow-2xl shadow-[#155bb8]/10 dark:bg-[#0c192a]">
                <div className="rounded-[24px] bg-[#f7f9fc] p-5 dark:bg-[#091522]">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
                    <div className="flex items-center gap-3"><Image src="/meucv-logo.jpeg" alt="MeuCV" width={48} height={48} className="h-12 w-12 rounded-xl object-cover" /><div><p className="font-black">Meu Currículo</p><p className="text-xs text-[#667085]">Perfil profissional</p></div></div>
                    <span className="rounded-full bg-[#eaf2ff] px-3 py-1 text-xs font-bold text-[#155bb8]">98% completo</span>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-[.7fr_1.3fr]">
                    <div className="rounded-2xl border border-[var(--line)] bg-white p-4 dark:bg-[#0d1c30]"><div className="mx-auto h-24 w-24 rounded-full bg-[#eaf2ff] p-2"><div className="h-full w-full rounded-full bg-gradient-to-br from-[#155bb8] to-[#0c3f83]" /></div><div className="mt-4 h-3 rounded-full bg-[#dbe7f7]" /><div className="mt-2 h-2 rounded-full bg-[#edf1f6]" /><div className="mt-5 space-y-2"><div className="h-2 rounded bg-[#edf1f6]" /><div className="h-2 w-4/5 rounded bg-[#edf1f6]" /></div></div>
                    <div className="space-y-4"><div className="rounded-2xl border border-[var(--line)] bg-white p-4 dark:bg-[#0d1c30]"><div className="flex items-center gap-2 text-sm font-black"><Icon icon="mdi:target" className="text-[#155bb8]" /> Objetivo profissional</div><div className="mt-4 h-2 rounded bg-[#dbe7f7]" /><div className="mt-2 h-2 w-11/12 rounded bg-[#edf1f6]" /><div className="mt-2 h-2 w-4/5 rounded bg-[#edf1f6]" /></div><div className="rounded-2xl border border-[var(--line)] bg-white p-4 dark:bg-[#0d1c30]"><div className="flex items-center justify-between"><span className="text-sm font-black">Competências</span><span className="text-xs font-bold text-[#155bb8]">12 adicionadas</span></div><div className="mt-3 flex flex-wrap gap-2"><span className="rounded-lg bg-[#eaf2ff] px-2 py-1 text-xs font-bold text-[#155bb8]">Gestão</span><span className="rounded-lg bg-[#eaf2ff] px-2 py-1 text-xs font-bold text-[#155bb8]">Excel</span><span className="rounded-lg bg-[#eaf2ff] px-2 py-1 text-xs font-bold text-[#155bb8]">Comunicação</span></div></div></div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section id="recursos" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="max-w-2xl"><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Tudo no mesmo lugar</p><h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Uma plataforma pensada para o seu percurso profissional.</h2></div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([icon, title, description]) => <Card key={title} className="group rounded-3xl border border-[var(--line)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#155bb8]/30 hover:shadow-xl hover:shadow-[#155bb8]/10 dark:bg-[#0c192a]"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf2ff] text-2xl text-[#155bb8] transition group-hover:scale-110 dark:bg-[#10294b]"><Icon icon={icon} /></div><h3 className="mt-5 text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-[#667085] dark:text-slate-400">{description}</p></Card>)}
          </div>
        </section>

        <section id="como-funciona" className="border-y border-[var(--line)] bg-white/70 dark:bg-[#0a1726]">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Fluxo simples</p><h2 className="mt-3 text-4xl font-black tracking-tight">Do primeiro dado ao CV pronto.</h2><p className="mt-4 leading-7 text-[#667085] dark:text-slate-400">A experiência acompanha a estrutura do seu modelo de dados: dados pessoais, formação, experiência, competências, certificados, portfólio, design e outras secções.</p></div><div className="grid gap-4 sm:grid-cols-2">{[['01','Preencha','Os seus dados pessoais e profissionais.'],['02','Construa','Adicione formação, experiências e competências.'],['03','Personalize','Escolha modelo, cores, colunas e secções.'],['04','Aperfeiçoe','Use IA e análise quando disponíveis no seu plano.']].map(([n,t,d]) => <div key={n} className="rounded-3xl border border-[var(--line)] bg-[var(--background)] p-6"><span className="text-sm font-black text-[#155bb8]">{n}</span><h3 className="mt-5 font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-[#667085] dark:text-slate-400">{d}</p></div>)}</div></div></div>
        </section>

        <section id="planos" className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><div className="text-center"><p className="text-sm font-black uppercase tracking-[0.16em] text-[#155bb8]">Planos</p><h2 className="mt-3 text-4xl font-black">Escolha o nível que combina consigo.</h2><p className="mx-auto mt-4 max-w-2xl text-[#667085] dark:text-slate-400">Os nomes dos planos seguem exatamente os tipos definidos no modelo de dados da plataforma.</p></div><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{plans.map(([name, key, desc], i) => <Card key={key} className={`rounded-3xl p-6 ${i === 1 ? 'border-2 border-[#155bb8] shadow-xl shadow-[#155bb8]/10' : 'border border-[var(--line)]'} bg-white dark:bg-[#0c192a]`}><div className="flex items-center justify-between"><h3 className="text-xl font-black">{name}</h3>{i === 1 && <span className="rounded-full bg-[#155bb8] px-2.5 py-1 text-[10px] font-black uppercase text-white">Popular</span>}</div><p className="mt-4 text-sm leading-6 text-[#667085] dark:text-slate-400">{desc}</p><p className="mt-6 rounded-xl bg-[#f4f7fb] px-3 py-2 text-center text-xs font-bold text-[#344054] dark:bg-[#102033] dark:text-slate-300">Plano: {key}</p></Card>)}</div></section>
        <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8"><div className="brand-gradient overflow-hidden rounded-[32px] p-8 text-white shadow-2xl shadow-[#155bb8]/20 md:p-12"><div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-sm font-bold text-white/70">PRONTO PARA COMEÇAR?</p><h2 className="mt-2 text-3xl font-black md:text-4xl">Crie o seu próximo currículo com o MeuCV.</h2><p className="mt-3 max-w-2xl text-white/75">Uma experiência moderna para construir, atualizar e gerir os seus CVs.</p></div><NextLink href="/register"><Button size="lg" className="bg-white font-black text-[#155bb8]">Criar conta <Icon icon="mdi:arrow-right" /></Button></NextLink></div></div></section>
      </main>
      <Footer />
    </div>
  )
}
