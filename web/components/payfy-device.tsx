import { BadgeCheck, Volume2 } from "lucide-react";

/**
 * Representación ilustrativa del dispositivo Payfy: soporte acrílico con el
 * QR del comercio sobre la base inteligente (altavoz + LED), acompañada del
 * anuncio de pago por voz. El chasis del dispositivo es negro en ambos
 * esquemas (como el producto real); el resto se adapta al modo claro/oscuro.
 */

const QR_SIZE = 21;

/** Matriz de módulos pseudoaleatoria pero determinista (solo decorativa). */
function qrModules(): boolean[][] {
  let seed = 20260704;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const grid: boolean[][] = Array.from({ length: QR_SIZE }, () =>
    Array.from({ length: QR_SIZE }, () => rand() > 0.52),
  );

  // Patrones de posición (esquinas) como un QR real.
  const finder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = border || core;
      }
    }
    // Margen de separación alrededor del patrón.
    for (let i = -1; i < 8; i++) {
      const clear = (r: number, c: number) => {
        if (r >= 0 && r < QR_SIZE && c >= 0 && c < QR_SIZE) {
          const inFinder = r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
          if (!inFinder) grid[r][c] = false;
        }
      };
      clear(r0 - 1, c0 + i);
      clear(r0 + 7, c0 + i);
      clear(r0 + i, c0 - 1);
      clear(r0 + i, c0 + 7);
    }
  };
  finder(0, 0);
  finder(0, QR_SIZE - 7);
  finder(QR_SIZE - 7, 0);
  return grid;
}

function QrGraphic() {
  const modules = qrModules();
  return (
    <svg
      viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
      className="size-full"
      role="img"
      aria-label="Código QR de ejemplo del comercio"
      shapeRendering="crispEdges"
    >
      {modules.flatMap((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill="#0b0b0d"
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

export function PayfyDevice({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative mx-auto w-full ${compact ? "max-w-xs" : "max-w-sm"}`}
    >
      {/* Halo de luz */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 scale-125 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Soporte acrílico con el QR del comercio */}
      <div className="relative z-0 mx-auto w-[78%] rounded-t-2xl border border-b-0 border-ink/10 bg-gradient-to-b from-ink/[0.05] to-ink/[0.01] p-5 pb-8 backdrop-blur-sm dark:border-white/12 dark:from-white/[0.09] dark:to-white/[0.02]">
        <div
          aria-hidden
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent dark:via-white/50"
        />
        <div className="rounded-xl border border-ink/5 bg-white p-4 shadow-2xl dark:border-transparent">
          <div className="mx-auto aspect-square w-full max-w-[180px]">
            <QrGraphic />
          </div>
          <p className="mt-3 text-center font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
            El QR de tu banco
          </p>
        </div>
      </div>

      {/* Base inteligente (negra, como el producto real) */}
      <div className="relative z-10 -mt-2 rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-800 to-zinc-950 px-6 py-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between gap-4">
          {/* LED de estado */}
          <span
            className="led-pulse block size-2.5 shrink-0 rounded-full bg-accent"
            aria-hidden
          />
          {/* Rejilla del altavoz */}
          <div
            aria-hidden
            className="grid flex-1 grid-cols-14 justify-items-center gap-1.5 px-2"
          >
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="size-1 rounded-full bg-white/20" />
            ))}
          </div>
          <span className="font-display text-xs font-semibold tracking-[0.35em] text-white/55">
            PAYFY
          </span>
        </div>
      </div>

      {/* Chip: anuncio por voz */}
      <div className="float-slow absolute -top-5 -right-3 z-20 sm:-right-9">
        <div className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-surface/95 px-4 py-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.35)] backdrop-blur">
          <span className="flex size-9 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Volume2 className="size-4" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-faint uppercase">
              Anuncio por voz
            </p>
            <p className="mt-0.5 text-sm font-semibold text-ink">
              «Pago recibido. $32.500»
            </p>
          </div>
          <div className="flex h-6 items-center gap-[3px]" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="wavebar w-[3px] rounded-full bg-accent"
                style={{
                  height: [10, 18, 24, 16, 9][i],
                  animationDelay: `${i * 0.13}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Chip: confirmación */}
      <div className="absolute -bottom-6 -left-2 z-20 sm:-left-8">
        <div className="flex items-center gap-2.5 rounded-full border border-line bg-surface/95 px-4 py-2.5 shadow-lg backdrop-blur">
          <BadgeCheck className="size-4 text-accent" aria-hidden />
          <p className="text-xs font-medium text-ink">
            Transferencia confirmada
          </p>
        </div>
      </div>
    </div>
  );
}
