const express = require('express');
const router = express.Router();
const { upload } = require('../utils/cloudinary');
const {
  getBoard,
  createCard,
  updateCard,
  deleteCard,
  moveCard,
  uploadImage
} = require('../controllers/boardController');


router.get('/', getBoard);

router.post('/cards', createCard);


router.put('/cards/move', moveCard);


router.put('/cards/:id', updateCard);


router.delete('/cards/:id', deleteCard);


router.post('/upload', upload.single('image'), uploadImage);

module.exports = router;