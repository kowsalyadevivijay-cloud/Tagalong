export default function Footer() {
  return (
    <footer className="hero-gradient mt-20 text-white/75">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm">
        <p className="text-lg font-extrabold text-white">Tagalong</p>
        <p>
          Built with React and React Router. Product catalog powered by the{" "}
          <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer" className="font-semibold text-gold underline underline-offset-4">
            Fake Store API
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
