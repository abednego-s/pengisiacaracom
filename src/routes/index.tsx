import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <div>
      <h1>Bikin acaramu makin seru!</h1>
      <h2>
        Cari MC, pembicara, musisi, dancer, badut, dan berbagai talenta kreatif
        lainnya. Cuma disini tempatnya!
      </h2>
    </div>
  )
}
