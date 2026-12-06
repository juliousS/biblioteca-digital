
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function FilterBar({
  pesquisa,
  setPesquisa,
  filtro,
  setFiltro,
  generos,
  generoAtivo,
  setGeneroAtivo,
  quantidade,
}) {
  return (
    <>
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            placeholder="Pesquisar mangá ou autor..."
            value={pesquisa}
            onChange={(e) => setPesquisa(e.target.value)}
          />

          <select
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            <option>Todos</option>
            <option>Disponível</option>
            <option>Emprestado</option>
          </select>
        </div>
      </div>

      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Exibindo {quantidade} volumes
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {generos.map((genero) => (
          <Button
            key={genero}
            onClick={() => setGeneroAtivo(genero)}
            variant={generoAtivo === genero ? 'default' : 'outline'}
            className="rounded-full"
          >
            {genero}
          </Button>
        ))}
      </div>
    </>
  )
}

export default FilterBar
