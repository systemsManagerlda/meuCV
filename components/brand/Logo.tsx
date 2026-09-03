import NextLink from 'next/link'
import Image from 'next/image'

interface LogoProps {
  href?: string
  compact?: boolean
  className?: string
}

export default function Logo({ href = '/', compact = false, className = '' }: LogoProps) {
  return (
    <NextLink href={href} className={`group inline-flex items-center gap-3 no-underline ${className}`}>
      <Image
        src="/meucv-logo.jpeg"
        alt="MeuCV"
        width={compact ? 44 : 56}
        height={compact ? 44 : 56}
        className={`rounded-2xl object-cover shadow-[0_10px_35px_rgba(21,91,184,0.18)] ring-1 ring-[#155bb8]/10 transition-transform duration-300 group-hover:scale-[1.03] ${compact ? 'h-11 w-11' : 'h-14 w-14'}`}
      />
      {!compact && (
        <span className="hidden sm:block">
          <span className="block text-xl font-black tracking-tight text-[#111111] dark:text-white">Meu<span className="text-[#155bb8]">CV</span></span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5d6673] dark:text-slate-400">O CV certo para a oportunidade certa</span>
        </span>
      )}
    </NextLink>
  )
}
