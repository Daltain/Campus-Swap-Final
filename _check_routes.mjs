const checks = [
  './src/routes/health.routes.js',
  './src/routes/auth.routes.js',
  './src/routes/product.routes.js',
  './src/routes/favorites.routes.js',
  './src/routes/inquiries.routes.js',
  './src/app.js',
]

for (const path of checks) {
  try {
    await import(path)
    console.log(`${path}: OK`)
  } catch (e) {
    console.log(`${path}: ERROR - ${e.message.slice(0, 100)}`)
  }
}
console.log('--- Done ---')
