function ActivityPanel({ atividades }) {
  return (
    <section className="mt-12 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <h3 className="text-xl font-bold">Atividades recentes</h3>

      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Histórico das ações realizadas na biblioteca.
      </p>

      {atividades.length === 0 ? (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Nenhuma atividade registrada ainda.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {atividades.slice(0, 10).map((atividade) => (
            <li
              key={atividade.id}
              className="border-b border-gray-100 pb-3 text-sm text-gray-700 last:border-0 dark:border-gray-800 dark:text-gray-300"
            >
              {atividade.mensagem}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default ActivityPanel