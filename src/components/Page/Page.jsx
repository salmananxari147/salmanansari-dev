export default function Page({ eyebrow, title, children }) {
  return (
    <main id="main" className="page">
      <div className="container">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {children ? <div className="page__body">{children}</div> : null}
      </div>
    </main>
  );
}
