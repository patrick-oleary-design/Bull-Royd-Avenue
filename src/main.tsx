import { createRoot } from 'react-dom/client'
import { DefaultLoadingManager } from 'three'
import { App } from './App'
import './ui/ui.css'

// The one-file version (tools/single.mjs) carries its pictures with it
const packed = (window as unknown as { packed?: Record<string, string> }).packed
if (packed) DefaultLoadingManager.setURLModifier((url) => packed[url] ?? url)

createRoot(document.getElementById('root')!).render(<App />)
