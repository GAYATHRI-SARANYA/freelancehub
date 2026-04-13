export default function SectionCard({ title, subtitle, children, actions }) {
  return (
    <section className="section-card">
      <div className="section-card-header">
        <div>
          <p className="eyebrow">{subtitle}</p>
          <h2>{title}</h2>
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

