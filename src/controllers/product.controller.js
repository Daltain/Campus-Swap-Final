import {
  getProducts as getProductsService,
  getProductById as getProductByIdService,
  createProduct as createProductService,
  updateProduct as updateProductService,
  deleteProduct as deleteProductService,
  markProductSold as markProductSoldService,
} from '../services/product.service.js'

export async function getProducts(req, res, next) {
  try {
    const { search, category, condition, sort, page, limit } = req.query

    const result = await getProductsService({
      search,
      category,
      condition,
      sort,
      page,
      limit,
    })

    res.status(200).json({
      success: true,
      message: 'Products retrieved successfully.',
      data: {
        products: result.products,
        pagination: result.pagination,
      },
    })
  } catch (error) {
    next(error)
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await getProductByIdService(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Product retrieved successfully.',
      data: { product },
    })
  } catch (error) {
    next(error)
  }
}

export async function createProduct(req, res, next) {
  try {
    const { title, description, price, condition, image, categoryId } = req.body
    const userId = req.user.userId

    const product = await createProductService({
      title,
      description,
      price,
      condition,
      image,
      categoryId,
      userId,
    })

    res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: { product },
    })
  } catch (error) {
    next(error)
  }
}

export async function updateProduct(req, res, next) {
  try {
    const updates = req.body
    const userId = req.user.userId

    const product = await updateProductService(req.params.id, updates, userId)

    res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      data: { product },
    })
  } catch (error) {
    next(error)
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const userId = req.user.userId

    await deleteProductService(req.params.id, userId)

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
      data: { id: req.params.id },
    })
  } catch (error) {
    next(error)
  }
}

export async function markProductSold(req, res, next) {
  try {
    const userId = req.user.userId

    const product = await markProductSoldService(req.params.id, userId)

    res.status(200).json({
      success: true,
      message: 'Product marked as sold.',
      data: { product },
    })
  } catch (error) {
    next(error)
  }
}
