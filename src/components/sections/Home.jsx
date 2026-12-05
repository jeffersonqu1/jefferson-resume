import { lazy, Suspense } from "react"

const HeroScene3D = lazy(() => import("../HeroScene3D"))

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 pb-12 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Hero copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs sm:text-sm font-medium tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Software Developer
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent leading-tight">
              Hi, I&apos;m Zhaopeng Qu
            </h1>

            <p className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
              Experienced in building scalable cloud applications, microservices, and full-stack web systems. Skilled in React, C#, Node.js, and SQL-based database systems with hands-on experience designing APIs and implementing CI/CD pipelines in Azure environments. Passionate about leveraging AI and large language models to build intelligent, user-centric applications.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => scrollToId("experience")}
                className="px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_0_24px_rgba(6,182,212,0.28)] hover:shadow-[0_0_32px_rgba(6,182,212,0.45)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore Career 3D
              </button>
              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="px-6 py-3 rounded-lg font-medium text-sm sm:text-base text-cyan-300 border border-cyan-400/30 bg-white/[0.02] hover:bg-cyan-500/10 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                About &amp; Skills
              </button>
            </div>
          </div>

          {/* Right: 3D Interactive Tech Core */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <div className="w-full h-[290px] sm:h-[360px] lg:h-[460px]">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full border border-cyan-400/30 bg-cyan-500/5 animate-pulse shadow-[0_0_50px_rgba(6,182,212,0.18)]" />
                  </div>
                }
              >
                <HeroScene3D />
              </Suspense>
            </div>
            <p className="text-xs tracking-widest uppercase text-gray-500 mt-1 select-none">
              Interactive 3D Core &middot; Move Cursor
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
