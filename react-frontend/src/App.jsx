// src/App.jsx
import { useState } from 'react'
import TableOfContents from './components/TableOfContents'
import TableDisplay from './components/TableDisplay'
import { tablesData } from './data/tablesData'
import './App.css'

function App() {
  const [activeTable, setActiveTable] = useState('table1')

  return (
    <div className="app">
      <header className="app-header">
        <h1>Budget des Citoyens 2025</h1>
        <p>Tableaux de la Loi de Finances</p>
      </header>
      
      <div className="app-container">
        <TableOfContents 
          tables={tablesData} 
          activeTable={activeTable} 
          onTableSelect={setActiveTable} 
        />
        
        <main className="table-container">
          <TableDisplay table={tablesData[activeTable]} />
        </main>
      </div>
    </div>
  )
}

export default App