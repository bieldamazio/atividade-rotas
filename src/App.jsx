import './App.css'
import Albuns from './paginas/Albuns/Albuns'
import Artistas from './paginas/Artistas/Artistas'
import Merch from './paginas/Merch/Merch'
import Menu from './components/Menu/Menu'
import { Route, Routes } from 'react-router'
import { BrowserRouter } from 'react-router'
import Inicio from './paginas/Inicio/Inicio'

function App() {
  return (
    <BrowserRouter>
    <Menu/>
    <Routes>
      <Route path='/' element={<Inicio/>}/>
      <Route path='/artistas' element={<Artistas/>}/>
      <Route path='/albuns' element={<Albuns/>}/>
      <Route path='/merch' element={<Merch/>}/>
      <Route path='*' element={<div>Erro 404 - Pàgina não encontrada</div>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
