// src/components/TableDisplay.jsx
import './TableDisplay.css'

const TableDisplay = ({ table }) => {
  if (!table) return <div>Aucun tableau sélectionné</div>

  // Trouver la valeur pour une période spécifique
  const getValeurForPeriode = (rubrique, periodeId) => {
    const valeurObj = rubrique.valeurs.find(v => v.periode_id === periodeId)
    return valeurObj ? valeurObj.valeur : '-'
  }

  return (
    <div className="table-display">
      <h2>Tableau {table.id}. {table.nom}</h2>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>{table.entete[0]}</th>
            {table.periodes.map(periode => (
              <th key={periode.id}>{periode.valeur}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rubriques.map((rubrique) => (
            <tr key={rubrique.id}>
              <td className="description-cell">{rubrique.description}</td>
              {table.periodes.map(periode => (
                <td key={periode.id} className="value-cell">
                  {getValeurForPeriode(rubrique, periode.id)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      <p className="source">Source : LF 2025</p>
    </div>
  )
}

export default TableDisplay