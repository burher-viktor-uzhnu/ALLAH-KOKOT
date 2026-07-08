export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="bg-red-700 text-white py-20">
        <div className="max-w-5xl mx-auto text-center px-5">
          <h1 className="text-5xl font-bold mb-5">
            SportFit Gym
          </h1>

          <p className="text-xl mb-8">
            Сучасний спортивний зал для тренувань та здорового способу життя.
          </p>

          <button className="bg-white text-red-700 px-6 py-3 rounded-lg font-bold">
            Почати тренування
          </button>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-4xl font-bold text-center mb-10">
            Наші можливості
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white shadow rounded-xl p-6">
              <div className="text-5xl">🏋️</div>
              <h3 className="text-2xl font-bold mt-3">
                Тренажерний зал
              </h3>
              <p className="mt-3">
                Сучасне обладнання для ефективних тренувань.
              </p>
            </div>

            <div className="bg-white shadow rounded-xl p-6">
              <div className="text-5xl">🤸</div>
              <h3 className="text-2xl font-bold mt-3">
                Фітнес
              </h3>
              <p className="mt-3">
                Групові заняття для будь-якого рівня підготовки.
              </p>
            </div>

            <div className="bg-white shadow rounded-xl p-6">
              <div className="text-5xl">💪</div>
              <h3 className="text-2xl font-bold mt-3">
                Персональний тренер
              </h3>
              <p className="mt-3">
                Індивідуальна програма тренувань.
              </p>
            </div>

          </div>
        </div>
      </section>

      <footer className="bg-black text-white text-center py-8">
        © 2025 SportFit Gym
      </footer>
    </main>
  );
}