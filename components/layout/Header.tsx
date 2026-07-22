export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <h1 className="text-3xl font-black tracking-[0.35em]">
          EXYN
        </h1>

        <nav className="hidden gap-10 font-medium md:flex">
          <a href="#">Inicio</a>
          <a href="#">Camisetas</a>
          <a href="#">Shorts</a>
          <a href="#">Buzos</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-xl">🔍</button>
          <button className="text-xl">❤️</button>
          <button className="text-xl">🛒</button>
        </div>
      </div>
    </header>
  );
}