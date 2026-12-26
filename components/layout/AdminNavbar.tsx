"use client";
import { usePathname, useRouter } from "next/navigation";
import { Button, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import NextLink from "next/link";
import Logo from "@/components/brand/Logo";
import ThemeToggle from "@/components/common/ThemeToggle";
import { useAuthStore } from "@/store/authStore";
export default function AdminNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthStore();
  const items = [
    ["Dashboard", "/admin", "mdi:view-dashboard-outline"],
    ["Utilizadores", "/admin/usuarios", "mdi:account-group-outline"],
    ["Pagamentos", "/admin/pagamentos", "mdi:cash-check"],
    ["Modelos", "/admin/modelos", "mdi:palette-outline"],
    ["Relatórios", "/admin/relatorios", "mdi:file-chart-outline"],
    ["Notificações", "/admin/notificacoes", "mdi:bell-outline"],
  ];
  const active = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/90 backdrop-blur-xl dark:bg-[#07111f]/90">
      <div className="mx-auto flex h-[74px] max-w-[1500px] items-center gap-4 px-4 lg:px-7">
        <Logo href="/admin" compact />
        <nav className="hidden flex-1 items-center gap-1 xl:flex">
          {items.map(([label, href, icon]) => (
            <NextLink
              key={href}
              href={href}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${active(href) ? "bg-[#eaf2ff] text-[#155bb8] dark:bg-[#10294b] dark:text-[#78aefc]" : "text-[#667085] hover:bg-[#f2f4f7] dark:text-slate-300 dark:hover:bg-[#0d1c30]"}`}
            >
              <Icon icon={icon} />
              {label}
            </NextLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Chip size="sm" variant="soft">
            Administrador
          </Chip>
          <ThemeToggle />
          <Button
            variant="ghost"
            isIconOnly
            onPress={() => router.push("/admin/configuracoes")}
            aria-label="Configurações"
          >
            <Icon icon="mdi:cog-outline" className="text-xl" />
          </Button>
          <Button
            variant="ghost"
            isIconOnly
            onPress={async () => {
              await logout();
              router.push("/");
            }}
            aria-label="Sair"
          >
            <Icon icon="mdi:logout" className="text-xl" />
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto border-t border-[var(--line)] xl:hidden">
        <nav className="flex min-w-max gap-1 px-3 py-2">
          {items.map(([label, href, icon]) => (
            <NextLink
              key={href}
              href={href}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${active(href) ? "bg-[#eaf2ff] text-[#155bb8]" : "text-[#667085]"}`}
            >
              <Icon icon={icon} />
              {label}
            </NextLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
