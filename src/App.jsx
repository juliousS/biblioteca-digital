import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { subscribe, emit } from './events/eventBus'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import BookGrid from './components/BookGrid'
import FilterBar from './components/FilterBar'
import BookModal from './components/BookModal'
import ReservationForm from './components/ReservationForm'
import ActivityPanel from './components/ActivityPanel'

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
const [consultas, setConsultas] = useState({})
const [atividades, setAtividades] = useState([])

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

useEffect(() => {
  const registrarAtividade = (mensagem) => {
    setAtividades((lista) => [
      {
        id: Date.now() + Math.random(),
        mensagem,
      },
      ...lista,
    ])
  }

  const cancelarEmprestimo = subscribe('manga:emprestado', ({ id }) => {
    const manga = mangas.find((item) => item.id === id)

    if (manga) {
      registrarAtividade(
        `${manga.titulo} — Volume ${manga.volume} foi emprestado.`
      )
    }
  })

  const cancelarDevolucao = subscribe('manga:devolvido', ({ id }) => {
    const manga = mangas.find((item) => item.id === id)

    if (manga) {
      registrarAtividade(
        `${manga.titulo} — Volume ${manga.volume} foi devolvido.`
      )
    }
  })

  const cancelarExclusao = subscribe('manga:excluido', ({ id }) => {
    const manga = mangas.find((item) => item.id === id)

    if (manga) {
      registrarAtividade(
        `${manga.titulo} — Volume ${manga.volume} foi excluído.`
      )
    }
  })

  const cancelarCadastro = subscribe('manga:adicionado', ({ manga }) => {
    registrarAtividade(
      `${manga.titulo} — Volume ${manga.volume} foi cadastrado.`
    )
  })

  const cancelarReserva = subscribe('reserva:registrada', ({ reserva }) => {
    registrarAtividade(
      `Reserva registrada por ${reserva.nome}: ${reserva.manga}.`
    )
  })

  return () => {
    cancelarEmprestimo()
    cancelarDevolucao()
    cancelarExclusao()
    cancelarCadastro()
    cancelarReserva()
  }
}, [mangas])

const emprestarManga = (id) => {
  setMangas((listaAtual) =>
    listaAtual.map((manga) =>
      manga.id === id
        ? { ...manga, status: 'Emprestado' }
        : manga
    )
  )

  emit('manga:emprestado', { id })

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

  emit('manga:devolvido', { id })

  setSelecionado((atual) => ({
    ...atual,
    status: 'Disponível',
  }))
}

const consultarDisponibilidade = (id) => {
  const manga = mangas.find((item) => item.id === id)

  if (!manga) return

  setConsultas((atual) => ({
    ...atual,
    [id]: {
      carregando: true,
      resultado: '',
    },
  }))

  new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        manga.status === 'Disponível'
          ? 'Este volume está disponível.'
          : 'Este volume está emprestado.'
      )
    }, 1500)
  }).then((resultado) => {
    setConsultas((atual) => ({
      ...atual,
      [id]: {
        carregando: false,
        resultado,
      },
    }))
  })
}

const excluirManga = (id) => {
  const confirmar = window.confirm(
    'Tem certeza de que deseja excluir este volume?'
  )

  if (!confirmar) return

  emit('manga:excluido', { id })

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

  emit('manga:adicionado', { manga })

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

  emit('reserva:registrada', { reserva })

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
    <div className={temaEscuro ? 'dark min-h-screen bg-neutral-900 text-white' : 'min-h-screen bg-[#f5f5f2] text-[#262626]'}>

      {/* Cabeçalho */}
      <Header
  temaEscuro={temaEscuro}
  setTemaEscuro={setTemaEscuro}
/>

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
<StatsCards mangas={mangas} />

        {/* Catálogo */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
  <div>
    <h3 className="text-xl font-bold">Catálogo</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400">
      Todos os volumes da coleção
    </p>
  </div>

  <Button
    onClick={() => setMostrarFormulario(!mostrarFormulario)}
    variant="default"
  >
    {mostrarFormulario ? 'Cancelar' : 'Adicionar volume'}
  </Button>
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

    <Button
  type="submit"
  className="mt-4"
>
  Salvar volume
</Button>
  </form>
)}

          <FilterBar
  pesquisa={pesquisa}
  setPesquisa={setPesquisa}
  filtro={filtro}
  setFiltro={setFiltro}
  generos={generos}
  generoAtivo={generoAtivo}
  setGeneroAtivo={setGeneroAtivo}
  quantidade={catalogoFiltrado.length}
/>

          {/* Lista de mangás */}
          <BookGrid
  mangas={catalogoFiltrado}
  consultas={consultas}
  onSelecionar={setSelecionado}
  onConsultar={consultarDisponibilidade}
/>
        </section>


        {/* Reservas */}
       <ReservationForm
  mangas={mangas}
  novaReserva={novaReserva}
  setNovaReserva={setNovaReserva}
  reservas={reservas}
  mensagemReserva={mensagemReserva}
  onRegistrar={registrarReserva}
/>

{/* Atividades recentes */}
<ActivityPanel atividades={atividades} />

      </main>

      {/* Detalhes do mangá */}
      <BookModal
  manga={selecionado}
  onFechar={() => setSelecionado(null)}
  onEmprestar={emprestarManga}
  onDevolver={devolverManga}
  onExcluir={excluirManga}
/>

      <footer className="mt-16 border-t border-gray-200 bg-white px-6 py-6 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
  Biblioteca Digital — Projeto acadêmico
</footer>

    </div>
  )
}

export default App
