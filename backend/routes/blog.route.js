const BlogController = require('../controllers/blog.controller')
const upload = require('../utils/upload')

const routers = require('express').Router()

routers
.post('/', upload.single('b_image'), BlogController.store)
.get('/', BlogController.index)
.get('/:id', BlogController.show)
.put('/:id', upload.single('b_image'), BlogController.update)
.delete('/:id', BlogController.delete)

module.exports = routers