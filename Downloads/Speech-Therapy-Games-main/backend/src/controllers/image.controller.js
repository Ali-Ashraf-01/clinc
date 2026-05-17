const asyncHandler = require('../utils/asyncHandler');
const imageService = require('../services/image.service');
const { StatusCodes } = require('http-status-codes'); //

const searchImages = asyncHandler(async (req, res) => {
  const { query, provider } = req.query; // تفكيك معلمات البحث (Query Parameters)
  
  // التحقق من أن المستخدم أرسل كلمة للبحث عنها
  if (!query) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: 'Search query parameter is required.',
    });
  }

  const results = await imageService.searchImages(query, provider);
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Images searched successfully.',
    data: results,
  });
});
const saveImage = asyncHandler(async (req, res) => {
  const image = await imageService.saveImage(req.body);
  res.status(StatusCodes.CREATED).json({
    success: true,
    data: image,
  });
});

const getLibrary = asyncHandler(async (req, res) => {
  const images = await imageService.listLibrary(req.query);
  res.status(StatusCodes.OK).json({
    success: true,
    count: images.length,
    data: images,
  });
});

const deleteImage = asyncHandler(async (req, res) => {
  const image = await imageService.deleteImage(req.params.id);
  res.json({
    success: true,
    data: image,
  });
});

module.exports = {
  searchImages,
  saveImage,
  getLibrary,
  deleteImage,
};

