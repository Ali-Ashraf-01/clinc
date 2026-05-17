const asyncHandler = require('../utils/asyncHandler');
const gameService = require('../services/game.service');
const { StatusCodes } = require('http-status-codes'); //


const getGames = asyncHandler(async (_req, res) => {
  const games = await gameService.listGames();
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Games retrieved successfully.',
    data: games,
  });
});

const getGame = asyncHandler(async (req, res) => {
  const { id } = req.params; // تفكيك المعاملات (Destructuring) لزيادة الوضوح
  const game = await gameService.getGameById(id);
  
  // التحقق من وجود اللعبة في قاعدة البيانات قبل إرجاعها
  if (!game) {
    return res.status(StatusCodes.NOT_FOUND).json({
      success: false,
      message: `Game with ID ${id} not found.`,
    });
  }
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Game retrieved successfully.',
    data: game,
  });
});

const createGame = asyncHandler(async (req, res) => {
  // تفكيك الحقول المطلوبة فقط من req.body لحماية السيرفر (تعديلها بناءً على حقول اللعبة لديك)
  const { title, genre, price, description } = req.body; 
  
  const game = await gameService.createGame({ title, genre, price, description });
  
  res.status(StatusCodes.CREATED).json({ // استخدام حالة 201 Created بشكل صريح
    success: true,
    message: 'Game created successfully.',
    data: game,
  });
});


const updateGame = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, genre, price, description } = req.body; // تمرير البيانات المسموح بتعديلها فقط
  
  const game = await gameService.updateGame(id, { title, genre, price, description });
  
  if (!game) {
    return res.status(StatusCodes.NOT_FOUND).json({
      success: false,
      message: `Cannot update. Game with ID ${id} not found.`,
    });
  }
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Game updated successfully.',
    data: game,
  });
});


const deleteGame = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const game = await gameService.getGameById(id); // خطوة أمان إضافية للتأكد من وجودها قبل الحذف
  
  if (!game) {
    return res.status(StatusCodes.NOT_FOUND).json({
      success: false,
      message: `Cannot delete. Game with ID ${id} not found.`,
    });
  }
  
  await gameService.deleteGame(id);
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Game deleted successfully.',
  });
});

module.exports = {
  getGames,
  getGame,
  createGame,
  updateGame,
  deleteGame,
};