
import { Button } from '@/components/ui/button'

function BookCard({
  manga,
  consultas,
  onSelecionar,
  onConsultar,
}) {
  return (
    <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-gray-400 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-600">
      <div className="flex h-56 items-center justify-center bg-gray-100 dark:bg-gray-800">
        {manga.capa ? (
          <img
            src={manga.capa}
            alt={`Capa de ${manga.titulo} - Volume ${manga.volume}`}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="p-5 text-center">
            <p className="text-xs uppercase tracking-widest text-gray-400">
              {manga.autor}
            </p>

            <h4 className="mt-3 text-lg font-bold">
              {manga.titulo}
            </h4>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Volume {manga.volume}
            </p>
          </div>
        )}
      </div>

      <div className="p-4">
        <h4 className="truncate font-semibold">
          {manga.titulo}
        </h4>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Volume {manga.volume}
        </p>

        <p className={`mt-2 text-xs ${
          manga.status === 'Disponível' ? 'text-green-700' : 'text-red-600'
        }`}>
          {manga.status}
        </p>

        <Button
          onClick={() => onSelecionar(manga)}
          variant="outline"
          className="mt-4 w-full"
        >
          Ver detalhes
        </Button>

        <Button
          variant="outline"
          className="mt-2 w-full"
          onClick={() => onConsultar(manga.id)}
          disabled={consultas[manga.id]?.carregando}
        >
          {consultas[manga.id]?.carregando
            ? 'Consultando...'
            : 'Consultar disponibilidade'}
        </Button>

        {consultas[manga.id]?.resultado && (
          <p className="mt-2 text-sm text-muted-foreground">
            {consultas[manga.id].resultado}
          </p>
        )}
      </div>
    </article>
  )
}

export default BookCard
