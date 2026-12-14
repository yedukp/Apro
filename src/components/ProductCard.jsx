export default function ProductCard({ tag, title, description, tone, children }) {
  return (
    <article className={`card card-${tone}`}>
      <div className="card-visual">{children}</div>
      <span className="tag">{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}