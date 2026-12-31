import { createRoot } from 'react-dom/client'
import { Curriculo } from './componentes/Curriculo'
import './estilos/fontes.css'
import './estilos/curriculo.css'

createRoot(document.getElementById('raiz')!).render(<Curriculo />)
