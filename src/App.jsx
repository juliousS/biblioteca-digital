
import { useState, useEffect } from 'react'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'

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
  ...(mangaInicial || {}),
  ...mangaSalvo,
  genero: mangaSalvo.genero || mangaInicial?.genero || '',
  paginas: mangaSalvo.paginas ?? mangaInicial?.paginas ?? 0,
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
const [temaEscuro, setTemaEscuro] = useState(false)

const [mostrarFormulario, setMostrarFormulario] = useState(false)

const [novoManga, setNovoManga] = useState({
  titulo: '',
  volume: '',
  autor: '',
  genero: '',
  paginas: '',
  capa: '',
})

const [novaReserva, setNovaReserva] = useState({
  nome: '',
  email: '',
  mangaId: '',
})

const [reservas, setReservas] = useState([])
const [mensagemReserva, setMensagemReserva] = useState('')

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

const excluirManga = (id) => {
  const confirmar = window.confirm(
    'Tem certeza de que deseja excluir este volume?'
  )

  if (!confirmar) return

  setMangas((listaAtual) =>
    listaAtual.filter((manga) => manga.id !== id)
  )

  setSelecionado(null)
}

const adicionarManga = (e) => {
  e.preventDefault()

  const manga = {
    ...novoManga,
    id: Math.max(0, ...mangas.map((m) => m.id)) + 1,
    volume: Number(novoManga.volume),
    paginas: Number(novoManga.paginas) || 0,
    status: 'Disponível',
  }

  setMangas((listaAtual) => [...listaAtual, manga])

  setNovoManga({
    titulo: '',
    volume: '',
    autor: '',
    genero: '',
    paginas: '',
    capa: '',
  })

  setMostrarFormulario(false)
}

const registrarReserva = (e) => {
  e.preventDefault()

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(novaReserva.email)

  if (!emailValido) {
    setMensagemReserva('Digite um endereço de e-mail válido.')
    return
  }

  const mangaEscolhido = mangas.find(
    (manga) => manga.id === Number(novaReserva.mangaId)
  )

  if (!mangaEscolhido) {
    setMensagemReserva('Selecione um volume válido.')
    return
  }

  const reserva = {
    id: Date.now(),
    nome: novaReserva.nome,
    email: novaReserva.email,
    manga: `${mangaEscolhido.titulo} - Volume ${mangaEscolhido.volume}`,
  }

  setReservas((listaAtual) => [...listaAtual, reserva])

  setMensagemReserva('Reserva registrada com sucesso!')

  setNovaReserva({
    nome: '',
    email: '',
    mangaId: '',
  })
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
    <div className={temaEscuro ? 'dark min-h-screen' : 'min-h-screen'}>

      {/* Cabeçalho */}
      <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
  Biblioteca Digital
</h1>
          </div>

          <div className="flex items-center gap-3">
  <span className="text-sm text-gray-500 dark:text-gray-300">
  Tema escuro
</span>

  <Switch
    checked={temaEscuro}
    onCheckedChange={setTemaEscuro}
  />
</div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">

        {/* Apresentação */}
        <section className="mb-10">
          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
            BIBLIOTECA / CATÁLOGO
          </p>

          <h2 className="mb-3 text-3xl font-bold">
            Meu acervo de mangás
          </h2>
        </section>

        {/* Informações */}
        <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">Volumes cadastrados</p>
            <p className="mt-2 text-2xl font-bold">{mangas.length}</p>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">Disponíveis</p>
            <p className="mt-2 text-2xl font-bold">
  {mangas.filter((manga) => manga.status === 'Disponível').length}
</p>
          </div>

          <div className="col-span-2 rounded-lg border border-gray-200 bg-white p-5 sm:col-span-1 dark:border-gray-800 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">Títulos diferentes</p>
            <p className="mt-2 text-2xl font-bold">
              {new Set(mangas.map((m) => m.titulo)).size}
            </p>
          </div>
        </section>

        {/* Catálogo */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div>
  <h3 className="text-xl font-bold">Catálogo</h3>
  <p className="text-sm text-gray-500 dark:text-gray-400">
    Todos os volumes da coleção
  </p>
</div>

<button
  onClick={() => setMostrarFormulario(!mostrarFormulario)}
  className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
>
  {mostrarFormulario ? 'Cancelar' : 'Adicionar volume'}
</button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Pesquisar mangá ou autor..."
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />

              <select
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              >
                <option>Todos</option>
                <option>Disponível</option>
                <option>Emprestado</option>
              </select>
            </div>
          </div>

{mostrarFormulario && (
  <form
    onSubmit={adicionarManga}
    className="mb-6 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
  >
    <h4 className="mb-4 text-lg font-semibold">
      Cadastrar novo volume
    </h4>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <input
        type="text"
        placeholder="Título do mangá"
        value={novoManga.titulo}
        onChange={(e) =>
          setNovoManga({ ...novoManga, titulo: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        required
      />

      <input
        type="text"
        placeholder="Autor"
        value={novoManga.autor}
        onChange={(e) =>
          setNovoManga({ ...novoManga, autor: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        required
      />

      <input
        type="number"
        placeholder="Número do volume"
        value={novoManga.volume}
        onChange={(e) =>
          setNovoManga({ ...novoManga, volume: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        min="1"
        required
      />

      <input
        type="text"
        placeholder="Gênero"
        value={novoManga.genero}
        onChange={(e) =>
          setNovoManga({ ...novoManga, genero: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        required
      />

      <input
        type="number"
        placeholder="Número de páginas"
        value={novoManga.paginas}
        onChange={(e) =>
          setNovoManga({ ...novoManga, paginas: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        min="1"
      />

      <input
        type="text"
        placeholder="Caminho da capa (ex: /capas/manga.jpg)"
        value={novoManga.capa}
        onChange={(e) =>
          setNovoManga({ ...novoManga, capa: e.target.value })
        }
        className="rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
      />
    </div>

    <button
      type="submit"
      className="mt-4 rounded-lg bg-gray-900 px-5 py-2 text-sm text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
    >
      Salvar volume
    </button>
  </form>
)}

          <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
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
  ? 'border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900'
  : 'border-gray-300 bg-white text-gray-500 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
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
                className="overflow-hidden rounded-lg border border-gray-200 bg-white transition hover:border-gray-400 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-600"
              >
                <div className="flex h-56 items-center justify-center bg-gray-100 dark:bg-gray-800">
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

                  <button
                    onClick={() => setSelecionado(manga)}
                    className="mt-4 w-full rounded-md border border-gray-300 py-2 text-sm text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    Ver detalhes
                  </button>
                </div>
              </article>
            ))}
          </div>

          {catalogoFiltrado.length === 0 && (
            <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
              Nenhum mangá encontrado.
            </p>
          )}
        </section>


        {/* Reservas */}
        <section className="mt-12 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-xl font-bold">
            Reservar um volume
          </h3>

          <p className="mt-1 mb-5 text-sm text-gray-500 dark:text-gray-400">
            Preencha os dados para registrar uma reserva.
          </p>

          <form onSubmit={registrarReserva} className="space-y-4">
            <input
              type="text"
              placeholder="Seu nome"
              value={novaReserva.nome}
              onChange={(e) =>
                setNovaReserva({ ...novaReserva, nome: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              required
            />

            <input
              type="email"
              placeholder="Seu e-mail"
              value={novaReserva.email}
              onChange={(e) =>
                setNovaReserva({ ...novaReserva, email: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              required
            />

            <select
              value={novaReserva.mangaId}
              onChange={(e) =>
                setNovaReserva({ ...novaReserva, mangaId: e.target.value })
              }
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              required
            >
              <option value="">Selecione um volume</option>

              {mangas.map((manga) => (
                <option key={manga.id} value={manga.id}>
                  {manga.titulo} — Volume {manga.volume}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-5 py-3 text-sm text-white transition hover:bg-gray-700"
            >
              Registrar reserva
            </button>
          </form>

          {mensagemReserva && (
            <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
              {mensagemReserva}
            </p>
          )}

          {reservas.length > 0 && (
            <div className="mt-6 border-t border-gray-200 pt-4 dark:border-gray-700">
              <h4 className="mb-3 font-semibold">
                Reservas registradas
              </h4>

              {reservas.map((reserva) => (
                <div key={reserva.id} className="mb-2 text-sm text-gray-600 dark:text-gray-300">
                  <p><strong>{reserva.nome}</strong> — {reserva.manga}</p>
                  <p>{reserva.email}</p>
                </div>
              ))}
            </div>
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
            className="w-full max-w-lg rounded-lg bg-white p-6 dark:bg-gray-900 dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">Detalhes do volume</h3>
              <button
                onClick={() => setSelecionado(null)}
                className="text-xl text-gray-500 dark:text-gray-400"
              >
                ×
              </button>
            </div>

            
<div className="flex flex-col gap-5 sm:flex-row sm:items-start">

  {/* Capa do mangá */}
<div className="flex min-h-64 justify-center rounded-lg bg-gray-100 dark:bg-gray-800 p-3 sm:w-1/2">
  {selecionado.capa ? (
    <img
      src={selecionado.capa}
      alt={`Capa de ${selecionado.titulo}`}
      className="max-h-72 w-auto object-contain"
    />
  ) : (
    <div className="flex flex-col items-center justify-center p-5 text-center">
      <p className="text-xs uppercase tracking-widest text-gray-400">
        {selecionado.autor}
      </p>

      <h4 className="mt-3 text-lg font-bold">
        {selecionado.titulo}
      </h4>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Volume {selecionado.volume}
      </p>
    </div>
  )}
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
  onClick={() => excluirManga(selecionado.id)}
  className="mt-4 w-full rounded-md border border-red-300 py-3 text-sm text-red-600 transition hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"
>
  Excluir volume
</button>

            <button
              onClick={() => setSelecionado(null)}
              className="mt-7 w-full rounded-md bg-gray-900 py-3 text-sm text-white hover:bg-gray-700"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <footer className="mt-16 border-t border-gray-200 bg-white px-6 py-6 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
  Biblioteca Digital — Projeto acadêmico
</footer>

    </div>
  )
}

export default App
