import { createApp } from './app.js'
import { env } from './config/env.js'
import { checkDatabaseConnection } from './config/db.js'

const app = createApp()

checkDatabaseConnection()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`CampusSwap server listening on port ${env.port}`)
    })
  })
  .catch((error) => {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  })

