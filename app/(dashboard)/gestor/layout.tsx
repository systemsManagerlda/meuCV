/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/authStore";
import toast from "react-hot-toast";
import Logo from "@/components/brand/Logo";
export default function GestorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const { user, logout } = useAuthStore();

  // ==========================================
  // ESTADO DO MENU DO UTILIZADOR
  // ==========================================

  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // ==========================================
  // ITENS DE NAVEGAÇÃO
  // ==========================================

  const navItems = [
    {
      label: "Dashboard",
      href: "/gestor",
      icon: "solar:widget-5-linear",
      description: "Visão geral da plataforma",
    },
    {
      label: "Utilizadores",
      href: "/gestor/usuarios",
      icon: "solar:users-group-rounded-linear",
      description: "Gestão de utilizadores",
    },
    {
      label: "Modelos",
      href: "/gestor/modelos",
      icon: "solar:layers-minimalistic-linear",
      description: "Gestão de modelos de CV",
    },
    {
      label: "Atendimento",
      href: "/gestor/atendimento",
      icon: "solar:chat-round-dots-linear",
      description: "Atendimento e suporte",
    },
    {
      label: "Relatórios",
      href: "/gestor/relatorios",
      icon: "solar:chart-square-linear",
      description: "Indicadores e relatórios",
    },
  ];

  // ==========================================
  // VERIFICAR ITEM ACTIVO
  // ==========================================

  const isActive = (href: string) => {
    if (href === "/gestor") {
      return pathname === "/gestor";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const activeItem = navItems.find((item) =>
    isActive(item.href)
  );

  // ==========================================
  // INFORMAÇÕES DO UTILIZADOR
  // ==========================================

  const nomeCompleto = user?.nomeCompleto || "Gestor";

  const iniciais =
    nomeCompleto
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((nome) => nome.charAt(0).toUpperCase())
      .join("") || "G";

  // ==========================================
  // FECHAR MENU AO CLICAR FORA
  // ==========================================

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuAberto(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuAberto(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  // Fechar menu ao mudar de página

  useEffect(() => {
    setMenuAberto(false);
  }, [pathname]);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    setMenuAberto(false);

    try {
      await logout();

      toast.success("Sessão terminada com sucesso.");

      router.push("/");
    } catch (error) {
      console.error("Erro ao terminar sessão:", error);

      toast.error("Erro ao terminar sessão.");
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8fc] text-[#172033] dark:bg-[#0b1220] dark:text-white">

      {/* ======================================
          HEADER
      ====================================== */}

      <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 shadow-[0_2px_12px_rgba(15,23,42,0.03)] backdrop-blur-xl dark:border-gray-800 dark:bg-[#111a2b]/95">

        <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}

<div className="flex shrink-0 items-center">
  <Logo href="/gestor" compact />
</div>

          {/* NAVEGAÇÃO DESKTOP */}

          <nav
            aria-label="Navegação principal"
            className="hidden flex-1 items-center justify-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => router.push(item.href)}
                  aria-current={active ? "page" : undefined}
                  title={item.description}
                  className={`
                    group relative flex items-center gap-2 rounded-xl px-3.5 py-2.5
                    text-[13px] font-semibold transition-all duration-200
                    ${
                      active
                        ? "bg-[#eaf2ff] text-[#155bb8] dark:bg-blue-500/15 dark:text-blue-400"
                        : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                    }
                  `}
                >
                  <Icon
                    icon={item.icon}
                    className="text-[19px] transition-transform duration-200 group-hover:scale-110"
                  />

                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* ÁREA DO UTILIZADOR */}

          <div className="flex shrink-0 items-center gap-3">

            {/* IDENTIFICAÇÃO */}

            <div className="hidden flex-col items-end sm:flex">
              <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                {nomeCompleto}
              </span>

              <span className="text-[10px] text-gray-400">
                Gestor da plataforma
              </span>
            </div>

            <Chip
              color="accent"
              size="sm"
              className="hidden sm:flex"
            >
              Gestor
            </Chip>

            {/* AVATAR E MENU */}

            <div ref={menuRef} className="relative">

              {/* BOTÃO DO AVATAR */}

              <button
                type="button"
                aria-label="Abrir menu do utilizador"
                aria-expanded={menuAberto}
                aria-haspopup="true"
                onClick={() =>
                  setMenuAberto((aberto) => !aberto)
                }
                className={`
                  flex h-11 w-11 items-center justify-center
                  rounded-full bg-gradient-to-br from-[#155bb8] to-[#4789e8]
                  text-sm font-bold text-white shadow-md shadow-blue-500/20
                  outline-none ring-offset-2 transition-all
                  hover:scale-105 hover:shadow-lg
                  focus-visible:ring-2 focus-visible:ring-blue-500
                  ${
                    menuAberto
                      ? "ring-2 ring-blue-400"
                      : ""
                  }
                `}
              >
                {iniciais}
              </button>

              {/* MENU DROPDOWN */}

              {menuAberto && (
                <div
                  role="menu"
                  aria-label="Menu do utilizador"
                  className="absolute right-0 top-[calc(100%+12px)] z-[100] w-[270px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.16)] dark:border-gray-700 dark:bg-[#111a2b]"
                >

                  {/* INFORMAÇÕES DO PERFIL */}

                  <div className="border-b border-gray-100 p-4 dark:border-gray-700">
                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#155bb8] to-[#4789e8] font-bold text-white">
                        {iniciais}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
                          {nomeCompleto}
                        </p>

                        <p className="truncate text-xs text-gray-500">
                          {user?.email || ""}
                        </p>

                        <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                          GESTOR
                        </span>
                      </div>

                    </div>
                  </div>

                  {/* OPÇÕES DO MENU */}

                  <div className="space-y-1 p-2">

                    {/* CONFIGURAÇÕES */}

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuAberto(false);
                        router.push("/gestor/configuracoes");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                    >
                      <Icon
                        icon="solar:settings-linear"
                        className="text-xl text-gray-500"
                      />

                      Configurações
                    </button>

                    {/* SEPARADOR */}

                    <div className="mx-2 border-t border-gray-100 dark:border-gray-700" />

                    {/* LOGOUT */}

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-danger transition-colors hover:bg-danger-50 dark:hover:bg-danger-500/10"
                    >
                      <Icon
                        icon="solar:logout-2-linear"
                        className="text-xl"
                      />

                      Terminar sessão
                    </button>

                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ====================================
            NAVEGAÇÃO MOBILE E TABLET
        ==================================== */}

        <div className="border-t border-gray-100 dark:border-gray-800 lg:hidden">
          <nav
            aria-label="Navegação móvel"
            className="scrollbar-hide mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-4 py-2 sm:px-6"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => router.push(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`
                    flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5
                    text-xs font-semibold transition-all
                    ${
                      active
                        ? "bg-[#eaf2ff] text-[#155bb8] dark:bg-blue-500/15 dark:text-blue-400"
                        : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                    }
                  `}
                >
                  <Icon
                    icon={item.icon}
                    className="text-lg"
                  />

                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ======================================
          CONTEXTO DA PÁGINA
      ====================================== */}

      {activeItem && pathname !== "/gestor" && (
        <div className="border-b border-gray-200/60 bg-white/60 dark:border-gray-800 dark:bg-[#111a2b]/50">
          <div className="mx-auto flex w-full max-w-[1440px] items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">

            <Icon
              icon="solar:home-2-linear"
              className="text-sm text-gray-400"
            />

            <span className="text-xs text-gray-400">
              Gestão
            </span>

            <Icon
              icon="solar:alt-arrow-right-linear"
              className="text-xs text-gray-400"
            />

            <span className="text-xs font-semibold text-[#155bb8] dark:text-blue-400">
              {activeItem.label}
            </span>

          </div>
        </div>
      )}

      {/* ======================================
          CONTEÚDO PRINCIPAL
      ====================================== */}

      <main className="mx-auto min-h-[calc(100vh-73px)] w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {children}
      </main>

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="border-t border-gray-200/70 bg-white/70 dark:border-gray-800 dark:bg-[#111a2b]/70">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} MeuCV. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Painel de Gestão
          </div>

        </div>
      </footer>
    </div>
  );
}
