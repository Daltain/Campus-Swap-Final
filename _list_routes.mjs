import { createApp } from './src/app.js'

const app = createApp()

// List all routes
function listRoutes(layer, path = '') {
  if (layer.route) {
    const methods = Object.keys(layer.route.methods).join(', ')
    console.log(`${methods.padEnd(10)} ${path}${layer.route.path}`)
  } else if (layer.name === 'router' && layer.handle) {
    layer.handle.stack.forEach((l) => listRoutes(l, path + (layer.regexp ? '' : '')))
  }
}

app._router.stack.forEach((layer) => listRoutes(layer))

console.log('--- All routes listed ---')
