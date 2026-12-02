import ArrowIcon from '../icons/ArrowIcon.jsx'
import './PagePlaceholder.css'

function PagePlaceholder({ page, onNavigate }) {
  return (
    <main className="placeholder-main">
      <section className="placeholder-card" aria-labelledby="page-title">
        <p className="eyebrow">A little more patience</p>
        <h1 id="page-title">{page.title}</h1>
        <p>{page.description}</p>
        <a href="/" onClick={(event) => onNavigate(event, '/')}>
          Back to home <ArrowIcon />
        </a>
      </section>
    </main>
  )
}

export default PagePlaceholder
