
import { useState, useEffect } from 'react'


const mangasIniciais = [
  {
  id: 1,
  titulo: 'Mob Psycho 100',
  volume: 6,
  autor: 'ONE',
  genero: 'Ação e sobrenatural',
  paginas: 0,
  capa: '/capas/mob-psycho-6.jpg'
},
 {
  id: 2,
  titulo: 'O Cara que Estou a Fim Não é um Cara?!',
  volume: 2,
  autor: 'Sumiko Arai',
  genero: 'Romance',
  paginas: 0,
  capa: '/capas/cara-2.png'
},
  { id: 3,
    titulo: 'Dandadan',
    volume: 5,
    autor: 'Yukinobu Tatsu',
    genero: 'Ação e ficção científica',
    paginas: 0,
    capa: '/capas/dandadan-5.jpg'
  },
  { id: 4,
    titulo: 'BLAME!',
    volume: 1,
    autor: 'Tsutomu Nihei',
    genero: 'Ficção científica',
    paginas: 0,
    capa: '/capas/blame-1.jpg'
  },
  { id: 5,
    titulo: 'Boa Noite Punpun',
    volume: 3,
    autor: 'Inio Asano',
    genero: 'Drama',
    paginas: 0,
    capa: '/capas/punpun-3.jpg'
  },
  { id: 6,
    titulo: 'Boa Noite Punpun',
    volume: 2,
    autor: 'Inio Asano',
    genero: 'Drama',
    paginas: 0,
    capa: '/capas/punpun-2.jpg'
  },
  { id: 7,
    titulo: 'Vagabond',
    volume: 4,
    autor: 'Takehiko Inoue',
    genero: 'Histórico',
    paginas: 0,
    capa: '/capas/vagabond-4.jpg'
  },
  { id: 8,
    titulo: 'Dandadan',
    volume: 6,
    autor: 'Yukinobu Tatsu',
    genero: 'Ação e ficção científica',
    paginas: 0,
    capa: '/capas/dandadan-6.jpg'
  },
  { id: 9,
    titulo: 'Ayashimon',
    volume: 1,
    autor: 'Yuji Kaku',
    genero: 'Ação e sobrenatural',
    paginas: 0,
    capa: '/capas/ayashimon-1.jpg'
  },
  { id: 10,
    titulo: 'Naruto Gold',
    volume: 12,
    autor: 'Masashi Kishimoto',
    genero: 'Aventura',
    paginas: 0,
    capa: '/capas/naruto-12.jpg'
  },
  { id: 11,
    titulo: 'Vagabond',
    volume: 1,
    autor: 'Takehiko Inoue',
    genero: 'Histórico',
    paginas: 0,
    capa: '/capas/vagabond-1.jpg'
  },
  { id: 12,
    titulo: 'Chainsaw Man',
    volume: 1,
    autor: 'Tatsuki Fujimoto',
    genero: 'Ação e terror',
    paginas: 0,
    capa: '/capas/chainsaw-1.jpg'
  },
  { id: 13,
    titulo: 'Boa Noite Punpun',
    volume: 1,
    autor: 'Inio Asano',
    genero: 'Drama',
    paginas: 0,
    capa: '/capas/punpun-1.jpg'
  },
  { id: 14,
    titulo: 'Fire Punch',
    volume: 1,
    autor: 'Tatsuki Fujimoto',
    genero: 'Ficção científica e fantasia',
    paginas: 0,
    capa: '/capas/fire-punch-1.jpg'
  },
  { id: 15,
    titulo: 'Dandadan',
    volume: 9,
    autor: 'Yukinobu Tatsu',
    genero: 'Ação e ficção científica',
    paginas: 0,
    capa: '/capas/dandadan-9.jpg'
  },
]


function App() {
  const [mangas, setMangas] = useState(() => {
  const mangasSalvos = localStorage.getItem('mangas')

  if (mangasSalvos) {
    const listaSalva = JSON.parse(mangasSalvos)

    return listaSalva.map((mangaSalvo) => {
      const mangaInicial = mangasIniciais.find(
        (manga) => manga.id === mangaSalvo.id
      )

      return {
  ...mangaInicial,
  ...mangaSalvo,
  genero: mangaSalvo.genero || mangaInicial.genero,
  paginas: mangaSalvo.paginas || mangaInicial.paginas,
}
    })
  }

  return mangasIniciais.map((manga) => ({
    ...manga,
    status: 'Disponível',
  }))
})

const [pesquisa, setPesquisa] = useState('')
const [filtro, setFiltro] = useState('Todos')
const [generoAtivo, setGeneroAtivo] = useState('Todos')
const [selecionado, setSelecionado] = useState(null)

useEffect(() => {
  localStorage.setItem('mangas', JSON.stringify(mangas))
}, [mangas])

const emprestarManga = (id) => {
  setMangas((listaAtual) =>
    listaAtual.map((manga) =>
      manga.id === id
        ? { ...manga, status: 'Emprestado' }
        : manga
    )
  )

  setSelecionado((atual) => ({
    ...atual,
    status: 'Emprestado',
  }))
}

const devolverManga = (id) => {
  setMangas((listaAtual) =>
    listaAtual.map((manga) =>
      manga.id === id
        ? { ...manga, status: 'Disponível' }
        : manga
    )
  )

  setSelecionado((atual) => ({
    ...atual,
    status: 'Disponível',
  }))
}

  const generos = ['Todos', ...new Set(mangas.map((manga) => manga.genero))]

const catalogoFiltrado = mangas.filter((manga) => {
  const correspondePesquisa =
    manga.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
    manga.autor.toLowerCase().includes(pesquisa.toLowerCase())

  const correspondeFiltro =
    filtro === 'Todos' || manga.status === filtro

  const correspondeGenero =
    generoAtivo === 'Todos' || manga.genero === generoAtivo

  return correspondePesquisa && correspondeFiltro && correspondeGenero
})

  return (
    <div className="min-h-screen">

      {/* Cabeçalho */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Biblioteca Digital
            </h1>
          </div>

          <span className="text-sm text-gray-500">
            Catálogo pessoal
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Apresentação */}
        <section className="mb-10">
          <p className="mb-2 text-sm text-gray-500">
            BIBLIOTECA / CATÁLOGO
          </p>

          <h2 className="mb-3 text-3xl font-bold">
            Meu acervo de mangás
          </h2>
        </section>

        {/* Informações */}
        <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Volumes cadastrados</p>
            <p className="mt-2 text-2xl font-bold">{mangas.length}</p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Disponíveis</p>
            <p className="mt-2 text-2xl font-bold">
  {mangas.filter((manga) => manga.status === 'Disponível').length}
</p>
          </div>

          <div className="col-span-2 rounded-lg border border-gray-200 bg-white p-5 sm:col-span-1">
            <p className="text-sm text-gray-500">Títulos diferentes</p>
            <p className="mt-2 text-2xl font-bold">
              {new Set(mangas.map((m) => m.titulo)).size}
            </p>
          </div>
        </section>

        {/* Catálogo */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">Catálogo</h3>
              <p className="text-sm text-gray-500">
                Todos os volumes da coleção
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Pesquisar mangá ou autor..."
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-gray-600"
              />

              <select
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none"
              >
                <option>Todos</option>
                <option>Disponível</option>
                <option>Emprestado</option>
              </select>
            </div>
          </div>

          <p className="mb-4 text-sm text-gray-500">
            Exibindo {catalogoFiltrado.length} volumes
          </p>

          {/* Filtro por gênero */}
<div className="mb-5 flex flex-wrap gap-2">
  {generos.map((genero) => (
    <button
      key={genero}
      onClick={() => setGeneroAtivo(genero)}
      className={`rounded-full border px-4 py-2 text-sm transition ${
        generoAtivo === genero
          ? 'border-gray-900 bg-gray-900 text-white'
          : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
      }`}
    >
      {genero}
    </button>
  ))}
</div>

          {/* Lista de mangás */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {catalogoFiltrado.map((manga) => (
              <article
                key={manga.id}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-gray-400"
              >
                <div className="flex h-56 items-center justify-center bg-gray-100">
  {manga.capa ? (
    <img
      src={manga.capa}
      alt={`Capa de ${manga.titulo} - Volume ${manga.volume}`}
      className="h-full w-full object-contain"
    />
  ) : (
    <div className="p-5 text-center">
      <p className="text-xs uppercase tracking-widest text-gray-400">
        {manga.autor}
      </p>
      <h4 className="mt-3 text-lg font-bold">
        {manga.titulo}
      </h4>
      <p className="mt-2 text-sm text-gray-500">
        Volume {manga.volume}
      </p>
    </div>
  )}
</div>

                <div className="p-4">
                  <h4 className="truncate font-semibold">
                    {manga.titulo}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    Volume {manga.volume}
                  </p>

                  <p className={`mt-2 text-xs ${
  manga.status === 'Disponível' ? 'text-green-700' : 'text-red-600'
}`}>
  {manga.status}
</p>

                  <button
                    onClick={() => setSelecionado(manga)}
                    className="mt-4 w-full rounded-md border border-gray-300 py-2 text-sm transition hover:bg-gray-100"
                  >
                    Ver detalhes
                  </button>
                </div>
              </article>
            ))}
          </div>

          {catalogoFiltrado.length === 0 && (
            <p className="py-12 text-center text-gray-500">
              Nenhum mangá encontrado.
            </p>
          )}
        </section>

      </main>

      {/* Detalhes do mangá */}
      {selecionado && (
        <div
          className="fixed inset-0 z-10 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelecionado(null)}
        >
          <div
            className="w-full max-w-lg rounded-lg bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">Detalhes do volume</h3>
              <button
                onClick={() => setSelecionado(null)}
                className="text-xl text-gray-500"
              >
                ×
              </button>
            </div>

            
<div className="flex flex-col gap-5 sm:flex-row sm:items-start">

  {/* Capa do mangá */}
  <div className="flex justify-center rounded-lg bg-gray-100 p-3 sm:w-1/2">
    <img
      src={selecionado.capa}
      alt={`Capa de ${selecionado.titulo}`}
      className="max-h-72 w-auto object-contain"
    />
  </div>

  {/* Informações */}
  <div className="flex-1">
    <h4 className="text-2xl font-bold">
      {selecionado.titulo}
    </h4>

    <div className="mt-5 space-y-3 text-sm">
      <p>
        <strong>Autor:</strong> {selecionado.autor}
      </p>

      <p>
  <strong>Volume:</strong> {selecionado.volume}
</p>

{selecionado.genero && (
  <p>
    <strong>Gênero:</strong> {selecionado.genero}
  </p>
)}

{selecionado.paginas > 0 && (
  <p>
    <strong>Páginas:</strong> {selecionado.paginas}
  </p>
)}

<p>
  <strong>Status:</strong> {selecionado.status}
</p>
    </div>
  </div>

</div>

{selecionado.status === 'Disponível' ? (
  <button
    onClick={() => emprestarManga(selecionado.id)}
    className="mt-6 w-full rounded-md bg-gray-900 py-3 text-sm text-white hover:bg-gray-700"
  >
    Registrar empréstimo
  </button>
) : (
  <button
    onClick={() => devolverManga(selecionado.id)}
    className="mt-6 w-full rounded-md bg-green-700 py-3 text-sm text-white hover:bg-green-800"
  >
    Registrar devolução
  </button>
)}

            <button
              onClick={() => setSelecionado(null)}
              className="mt-7 w-full rounded-md bg-gray-900 py-3 text-sm text-white hover:bg-gray-700"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-gray-200 bg-white px-6 py-6 text-center text-sm text-gray-500">
        Biblioteca Digital — Projeto acadêmico
      </footer>

    </div>
  )
}

export default App
