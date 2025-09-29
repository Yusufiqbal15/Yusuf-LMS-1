import type React from "react"
export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes floatY { 
            0% { transform: translateY(0) rotate(0deg); } 
            50% { transform: translateY(-16px) rotate(3deg); } 
            100% { transform: translateY(0) rotate(0deg); } 
          }
          @keyframes driftX {
            0% { transform: translateX(0); opacity: .7; }
            50% { transform: translateX(10px); opacity: .9; }
            100% { transform: translateX(0); opacity: .7; }
          }
        `,
        }}
      />
      <div className="absolute inset-0">
        <IconCloud />
      </div>
    </div>
  )
}

function IconCloud() {
  const icons = [
    { C: BookIcon, className: "text-sky-500/25", top: "10%", left: "6%", dur: "9s" },
    { C: PencilIcon, className: "text-emerald-500/25", top: "20%", left: "80%", dur: "11s" },
    { C: FlaskIcon, className: "text-sky-600/20", top: "65%", left: "12%", dur: "10s" },
    { C: RulerIcon, className: "text-slate-500/20", top: "75%", left: "70%", dur: "12s" },
    { C: CapIcon, className: "text-sky-500/20", top: "40%", left: "45%", dur: "13s" },
  ]
  return (
    <>
      {icons.map(({ C, className, top, left, dur }, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top,
            left,
            animation: `floatY ${dur} ease-in-out infinite, driftX calc(${dur} * 1.1) ease-in-out infinite`,
          }}
        >
          <C className={`h-10 w-10 md:h-12 md:w-12 ${className}`} />
        </div>
      ))}
    </>
  )
}

function BookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4 5a3 3 0 0 1 3-3h11v17H7a3 3 0 0 0-3 3V5zM7 4a1 1 0 0 0-1 1v12.17A3.001 3.001 0 0 1 8 16h9V4H7z" />
    </svg>
  )
}
function PencilIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
    </svg>
  )
}
function FlaskIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M10 2h4v2h-1v4.586l4.95 7.424A3 3 0 0 1 15.45 20H8.55a3 3 0 0 1-2.5-3.99L11 8.586V4h-1V2z" />
    </svg>
  )
}
function RulerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        d="m3 17.25 14.25-14.25 3.75 3.75L6.75 21H3v-3.75zM8 16l1.5-1.5M11 13l1.5-1.5M14 10l1.5-1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  )
}
function CapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 3 10 5-10 5L2 8l10-5zm0 7.5L20 7l-1 4-7 3.5L4 11l-1-4 9 3.5z" />
    </svg>
  )
}
