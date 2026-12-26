import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Proyecto } from "@/data/contenido"

type Props = {
  proyecto: Proyecto | null
  onCerrar: () => void
}

/** La captura del proyecto. Si tiene varias pantallas, abajo se elige cuál ver. */
function Capturas({ proyecto }: { proyecto: Proyecto }) {
  const [elegida, setElegida] = useState(0)
  const captura = proyecto.capturas?.[elegida]

  return (
    <>
      <img
        src={`/img/${captura?.imagen ?? proyecto.imagen}.webp`}
        alt={`Captura de ${proyecto.nombre}${captura ? `: ${captura.titulo}` : ""}`}
        width={proyecto.ancho}
        height={proyecto.alto}
        className="max-h-[75vh] w-full rounded-md border object-contain"
      />
      {proyecto.capturas && (
        <div role="group" aria-label="Pantallas" className="flex flex-wrap justify-center gap-1.5">
          {proyecto.capturas.map((c, i) => (
            <Button
              key={c.imagen}
              size="sm"
              variant={i === elegida ? "secondary" : "ghost"}
              aria-pressed={i === elegida}
              onClick={() => setElegida(i)}
            >
              {c.titulo}
            </Button>
          ))}
        </div>
      )}
    </>
  )
}

/** Se carga recien cuando hace falta, junto con el codigo del dialogo */
export default function VisorCaptura({ proyecto, onCerrar }: Props) {
  return (
    <Dialog open={proyecto !== null} onOpenChange={(abierto) => !abierto && onCerrar()}>
      <DialogContent className="max-w-[calc(100%-2rem)] gap-3 p-3 sm:max-w-4xl">
        {proyecto && (
          <>
            <DialogTitle className="px-1 pt-1 pr-8 text-sm font-medium">{proyecto.nombre}</DialogTitle>
            <DialogDescription className="sr-only">Captura ampliada del proyecto</DialogDescription>
            <Capturas key={proyecto.nombre} proyecto={proyecto} />
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
