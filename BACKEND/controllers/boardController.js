const Card = require('../models/Card');
const Column = require('../models/Column');
const Board = require('../models/Board');
const { cloudinary } = require('../utils/cloudinary');

const getBoard = async (req, res) => {
  try {
    // Find the main board or create one if it doesn't exist
    let board = await Board.findOne().populate({
      path: 'columns',
      populate: {
        path: 'cardIds',
        model: 'Card'
      }
    });

    if (!board) {
     
      const todoColumn = new Column({
        title: 'TO DO',
        columnId: 'todo'
      });
      await todoColumn.save();

      const inProgressColumn = new Column({
        title: 'IN PROGRESS',
        columnId: 'in-progress'
      });
      await inProgressColumn.save();

      const inReviewColumn = new Column({
        title: 'IN REVIEW',
        columnId: 'in-review'
      });
      await inReviewColumn.save();

      const doneColumn = new Column({
        title: 'DONE',
        columnId: 'done'
      });
      await doneColumn.save();

      board = new Board({
        name: 'Main Board',
        columns: [todoColumn._id, inProgressColumn._id, inReviewColumn._id, doneColumn._id]
      });
      
      await board.save();
      board = await Board.findById(board._id).populate({
        path: 'columns',
        populate: {
          path: 'cardIds',
          model: 'Card'
        }
      });
    }

    
    const transformedColumns = board.columns.map(col => ({
      id: col.columnId,
      title: col.title,
      count: col.cardIds.length,
      cards: col.cardIds.map(card => ({
        id: card._id.toString(),
        title: card.title,
        description: card.description,
        level: card.level,
        attachments: card.attachments || [],
        assignee: card.assignee || 'ME'
      }))
    }));

    res.status(200).json(transformedColumns);
  } catch (error) {
    console.error('Error fetching board:', error);
    res.status(500).json({ message: 'Server error while fetching board', error: error.message });
  }
};

// Create a new card
const createCard = async (req, res) => {
  try {
    const { title, description, level, attachments = [], assignee = 'ME', columnId } = req.body;

    if (!title || !columnId) {
      return res.status(400).json({ message: 'Title and columnId are required' });
    }

    const newCard = new Card({
      title,
      description,
      level,
      attachments,
      assignee,
      columnId
    });

    await newCard.save();

    
    const column = await Column.findOne({ columnId });
    if (column) {
      column.cardIds.push(newCard._id);
      await column.save();
    }

   
    const cardResponse = {
      id: newCard._id.toString(),
      title: newCard.title,
      description: newCard.description,
      level: newCard.level,
      attachments: newCard.attachments || [],
      assignee: newCard.assignee || 'ME'
    };

    res.status(201).json(cardResponse);
  } catch (error) {
    console.error('Error creating card:', error);
    res.status(500).json({ message: 'Server error while creating card', error: error.message });
  }
};

// Update a card
const updateCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, level, attachments, assignee, columnId } = req.body;

    const updatedCard = await Card.findByIdAndUpdate(
      id,
      { 
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(level !== undefined && { level }),
        ...(attachments !== undefined && { attachments }),
        ...(assignee !== undefined && { assignee }),
        ...(columnId !== undefined && { columnId }),
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!updatedCard) {
      return res.status(404).json({ message: 'Card not found' });
    }

    res.status(200).json({
      id: updatedCard._id.toString(),
      title: updatedCard.title,
      description: updatedCard.description,
      level: updatedCard.level,
      attachments: updatedCard.attachments || [],
      assignee: updatedCard.assignee || 'ME'
    });
  } catch (error) {
    console.error('Error updating card:', error);
    res.status(500).json({ message: 'Server error while updating card', error: error.message });
  }
};

// Delete a card
const deleteCard = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCard = await Card.findByIdAndDelete(id);

    if (!deletedCard) {
      return res.status(404).json({ message: 'Card not found' });
    }

    // Remove the card from its column
    await Column.updateMany(
      { cardIds: id },
      { $pull: { cardIds: id } }
    );

    res.status(200).json({ message: 'Card deleted successfully' });
  } catch (error) {
    console.error('Error deleting card:', error);
    res.status(500).json({ message: 'Server error while deleting card', error: error.message });
  }
};

// Move a card between columns
const moveCard = async (req, res) => {
  try {
    const { cardId, fromColumnId, toColumnId } = req.body;

    if (!cardId || !fromColumnId || !toColumnId) {
      return res.status(400).json({ message: 'cardId, fromColumnId, and toColumnId are required' });
    }

    // Remove card from the old column
    await Column.updateOne(
      { columnId: fromColumnId },
      { $pull: { cardIds: cardId } }
    );

    // Add card to the new column
    await Column.updateOne(
      { columnId: toColumnId },
      { $push: { cardIds: cardId } }
    );

    // Update the card's columnId
    await Card.findByIdAndUpdate(cardId, { columnId: toColumnId, updatedAt: Date.now() });

    res.status(200).json({ message: 'Card moved successfully' });
  } catch (error) {
    console.error('Error moving card:', error);
    res.status(500).json({ message: 'Server error while moving card', error: error.message });
  }
};

// Upload image to Cloudinary
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    // The image is automatically uploaded to Cloudinary by multer-storage-cloudinary
    res.status(200).json({
      url: req.file.path,
      publicId: req.file.filename,
      message: 'Image uploaded successfully'
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ message: 'Server error while uploading image', error: error.message });
  }
};

module.exports = {
  getBoard,
  createCard,
  updateCard,
  deleteCard,
  moveCard,
  uploadImage
};