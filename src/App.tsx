import { useState }      from 'react'
import OrbitalMenu       from './components/OrbitalMenu'
import DetailPanel       from './components/DetailPanel'
import type { PortfolioItem } from './data/portfolioData'

export default function App() {
  const [activeItem,   setActiveItem]   = useState<PortfolioItem | null>(null)
  const [panelVisible, setPanelVisible] = useState(false)

  function handleItemOpen(item: PortfolioItem) {
    setActiveItem(item)
    setPanelVisible(true)
  }

  function handleClose() {
    setPanelVisible(false)
    setTimeout(() => setActiveItem(null), 400)
  }

  return (
    <div style={{
      width: '100vw', height: '100vh', background: '#161616',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
    }}>
      <DetailPanel item={activeItem} visible={panelVisible} onClose={handleClose} />
      <div style={{ marginLeft: 'auto', paddingRight: '12%' }}>
        <OrbitalMenu onItemOpen={handleItemOpen} />
      </div>
    </div>
  )
}