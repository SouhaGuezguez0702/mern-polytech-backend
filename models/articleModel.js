const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    content: { type: String, required: [true, 'Le contenu est obligatoire'] },
    category: {
      type: String,
      enum: {
        values: ['Architecture', 'Front-End', 'Back-End', 'Cybersecurite'],
        message: "{VALUE} n'est pas une categorie autorisee"
      },
      default: 'Architecture'
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "L'auteur est obligatoire"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);