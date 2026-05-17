const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/auth.service');
const { StatusCodes } = require('http-status-codes'); //

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body; // تفكيك البيانات لزيادة الأمان والوضوح
  
  const result = await authService.loginWithEmail({ email, password });
  
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Login successful.',
    data: result, // تجميع البيانات داخل كائن 'data' بدل فرشها مباشرة
  });
});

const studentLogin = asyncHandler(async (req, res) => {
  const { accessCode } = req.body;
  
  const result = await authService.loginWithAccessCode({ accessCode });
res.status(StatusCodes.OK).json({
    success: true,
    message: 'Student login successful.',
    data: result,
  });
});


const patientLogin = asyncHandler(async (req, res) => {
  const { accessCode } = req.body;
  
  const result = await authService.loginWithAccessCode({ accessCode });
 // التحقق من وجود البيانات لتجنب انهيار التطبيق (Crash) إذا كانت فارغة
  if (!result || !result.student) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: 'Invalid access code or patient not found.',
    });
  }

  res.status(StatusCodes.OK).json({
    token: result.token,
    patient: {
      id: result.student.id,
      name: result.student.name,
    },
    student: result.student,
  });
});

module.exports = {
  login,
  studentLogin,
  patientLogin,
};
