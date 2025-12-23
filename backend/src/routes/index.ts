import { Router } from 'express'
import { exampleController } from '../controllers/index.js'
// Import middleware here as needed
// import { exampleMiddleware } from '../middleware/index.js'

const router = Router()

// Example routes - replace with your actual routes
// Routes define endpoints and connect them to controllers
router.get('/', exampleController.getExample.bind(exampleController))
router.get('/db', exampleController.getExampleFromDb.bind(exampleController))

export default router

