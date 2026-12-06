
import {
  Card,
  CardContent,
} from '@/components/ui/card'

function StatsCards({ mangas }) {
  return (
    <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">

      <Card>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Volumes cadastrados
          </p>
          <p className="mt-2 text-2xl font-bold">
            {mangas.length}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Disponíveis
          </p>
          <p className="mt-2 text-2xl font-bold">
            {mangas.filter((manga) => manga.status === 'Disponível').length}
          </p>
        </CardContent>
      </Card>

      <Card className="col-span-2 sm:col-span-1">
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Títulos diferentes
          </p>
          <p className="mt-2 text-2xl font-bold">
            {new Set(mangas.map((m) => m.titulo)).size}
          </p>
        </CardContent>
      </Card>

    </section>
  )
}

export default StatsCards
