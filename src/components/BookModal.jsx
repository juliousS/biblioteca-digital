import { Button } from '@/components/ui/button'

function BookModal({
  manga,
  onFechar,
  onEmprestar,
  onDevolver,
  onExcluir,
}) {
  if (!manga) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-gray-900">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Detalhes do volume</h2>
          <Button variant="outline" onClick={onFechar}>
            Fechar
          </Button>
        </div>

        {manga.capa && (
          <img
            src={manga.capa}
            alt={`Capa de ${manga.titulo}`}
            className="mx-auto mb-5 h-48 object-contain"
          />
        )}

        <div className="space-y-2 text-sm">
          <p><strong>Título:</strong> {manga.titulo}</p>
          <p><strong>Autor:</strong> {manga.autor}</p>
          <p><strong>Volume:</strong> {manga.volume}</p>
          <p><strong>Gênero:</strong> {manga.genero || 'Não informado'}</p>
          <p><strong>Páginas:</strong> {manga.paginas || 'Não informado'}</p>
          <p><strong>Status:</strong> {manga.status}</p>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          {manga.status === 'Disponível' ? (
            <Button onClick={() => onEmprestar(manga.id)}>
              Registrar empréstimo
            </Button>
          ) : (
            <Button onClick={() => onDevolver(manga.id)}>
              Registrar devolução
            </Button>
          )}

          <Button variant="destructive" onClick={() => onExcluir(manga.id)}>
            Excluir volume
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookModal