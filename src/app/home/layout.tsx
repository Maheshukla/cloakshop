import HeroSliderWrapper from '../components/HeroSliderWrapper'

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* extra gap between category strip and hero slider */}
      <div className="h-6 md:h-10" />
      <div className="relative z-10 -mb-2.5 md:-mb-7.5">
        <HeroSliderWrapper />
      </div>

      <main>
        {children}
      </main>
    </>
  )
}
