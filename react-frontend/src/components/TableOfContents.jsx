// src/components/TableOfContents.jsx
import './TableOfContents.css'

const TableOfContents = ({ tables, activeTable, onTableSelect }) => {
  return (
    <nav className="table-of-contents">
      <h2>Liste des tableaux</h2>
      <ul>
        {Object.entries(tables).map(([key, table]) => (
          <li key={key}>
            <button
              className={activeTable === key ? 'active' : ''}
              onClick={() => onTableSelect(key)}
            >
              Tableau {table.id}. {table.nom}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default TableOfContents