export function AboutPage() {
  return (
    <section className="about-page">
      <h1>About</h1>
      <p>
        Учебный SPA-каталог персонажей на React + TypeScript + React Router. Сделан в рамках курса
        RS School React.
      </p>

      <div className="about-card">
        <h2>Автор</h2>
        <p>
          <strong>Kirill Olesik</strong> — студент RS School, ветка{' '}
          <code>routing_KirillOlesik</code>.
        </p>
      </div>

      <div className="about-card">
        <h2>Стек</h2>
        <ul>
          <li>Vite + React 19 + TypeScript</li>
          <li>React Router (Declarative mode, вложенный Outlet)</li>
          <li>Rick &amp; Morty API</li>
          <li>Vitest + React Testing Library</li>
          <li>Playwright (E2E)</li>
          <li>Oxlint + Oxfmt + Husky</li>
        </ul>
      </div>

      <p>
        <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
          RS School React course →
        </a>
      </p>
    </section>
  );
}
