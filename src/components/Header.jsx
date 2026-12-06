
import { Switch } from '@/components/ui/switch'

function Header({ temaEscuro, setTemaEscuro }) {
  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
  )
}

export default Header
