const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const gameSchema = new Schema({
  sport: {
    type: String,
    require: true,
  },
  area: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    require: true,
  },
  time: {
    type: String,
    require: true,
  },
  activityAccess: {
    type: String,
    default: 'public',
  },
  totalPlayers: {
    type: Number,
    require: true,
  },
  instruction: {
    type: String,
  },
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    require: true,
  },
  players: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
  queries: [
    {
      question: {
        type: String,
      },
      answer: {
        type: String,
      },
    },
  ],
  request: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,
      },
      comment: {
        type: String,
      },
    },
  ],
  isBooked: {
    type: Boolean,
    default: false,
  },
  matchFull: {
    type: Boolean,
    default: false,
  },
  courtNumbar: {
    type: String,
  },
});

module.exports = mongoose.model('Game', gameSchema);
