
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

function AddMangaForm({ novoManga, setNovoManga, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-6 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
    >
      <h4 className="mb-4 text-lg font-semibold">
        Cadastrar novo volume
      </h4>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          type="text"
          placeholder="Título do mangá"
          value={novoManga.titulo}
          onChange={(e) =>
            setNovoManga({ ...novoManga, titulo: e.target.value })
          }
          required
        />

        <Input
          type="text"
          placeholder="Autor"
          value={novoManga.autor}
          onChange={(e) =>
            setNovoManga({ ...novoManga, autor: e.target.value })
          }
          required
        />

        <Input
          type="number"
          placeholder="Número do volume"
          value={novoManga.volume}
          onChange={(e) =>
            setNovoManga({ ...novoManga, volume: e.target.value })
          }
          min="1"
          required
        />

        <Input
          type="text"
          placeholder="Gênero"
          value={novoManga.genero}
          onChange={(e) =>
            setNovoManga({ ...novoManga, genero: e.target.value })
          }
          required
        />

        <Input
          type="number"
          placeholder="Número de páginas"
          value={novoManga.paginas}
          onChange={(e) =>
            setNovoManga({ ...novoManga, paginas: e.target.value })
          }
          min="1"
        />

        <Input
          type="text"
          placeholder="Caminho da capa (ex: /capas/manga.jpg)"
          value={novoManga.capa}
          onChange={(e) =>
            setNovoManga({ ...novoManga, capa: e.target.value })
          }
        />
      </div>

      <Button type="submit" className="mt-4">
        Salvar volume
      </Button>
    </form>
  )
}

export default AddMangaForm
