import { Header } from '@/components/Header'
import { CreateJar } from '@/components/CreateJar'
import { JarView } from '@/components/JarView'
import { useJarAddress } from '@/lib/jar'

export default function App() {
  const { jar, setJar } = useJarAddress()

  return (
    <div className="relative min-h-dvh overflow-hidden" style={{ background: 'linear-gradient(180deg, #f9f9fc 0%, #fffcf7 52%, #fbf7f2 100%)' }}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div style={{ position: 'absolute', top: '8%', left: '5%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(133,177,237,0.22) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '8%', right: '8%', width: 260, height: 260, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,205,131,0.20) 0%, transparent 70%)', filter: 'blur(58px)' }} />
      </div>
      <div className="relative z-10 mx-auto max-w-md px-4 pb-24 pt-6">
        <Header />
        <main>{jar ? <JarView jar={jar} onLeave={() => setJar(undefined)} /> : <CreateJar onReady={setJar} />}</main>
      </div>
    </div>
  )
}
