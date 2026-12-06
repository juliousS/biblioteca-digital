import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

function ReservationForm({
  mangas,
  novaReserva,
  setNovaReserva,
  reservas,
  mensagemReserva,
  onRegistrar,
}) {
  return (
    <section className="mt-12 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <h3 className="text-xl font-bold">
        Reservar um volume
      </h3>

      <p className="mt-1 mb-5 text-sm text-gray-500 dark:text-gray-400">
        Preencha os dados para registrar uma reserva.
      </p>

      <form onSubmit={onRegistrar} className="space-y-4">
        <Input
          type="text"
          placeholder="Seu nome"
          value={novaReserva.nome}
          onChange={(e) =>
            setNovaReserva({ ...novaReserva, nome: e.target.value })
          }
          className="w-full"
          required
        />

        <Input
          type="email"
          placeholder="Seu e-mail"
          value={novaReserva.email}
          onChange={(e) =>
            setNovaReserva({ ...novaReserva, email: e.target.value })
          }
          className="w-full"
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

        <Button type="submit" size="lg">
          Registrar reserva
        </Button>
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
  )
}

export default ReservationForm