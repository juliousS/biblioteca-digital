
import BookCard from './BookCard'

function BookGrid({ mangas, consultas, onSelecionar, onConsultar }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mangas.map((manga) => (
          <BookCard
            key={manga.id}
            manga={manga}
            consultas={consultas}
            onSelecionar={onSelecionar}
            onConsultar={onConsultar}
          />
        ))}
      </div>

      {mangas.length === 0 && (
        <p className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
          Nenhum mangá encontrado.
        </p>
      )}
    </>
  )
}

export default BookGrid
