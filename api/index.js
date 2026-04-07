const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const moment = require('moment');
const crypto = require('crypto');
const app = express();
const port = 8000;
const cors = require('cors');

// cors
app.use(cors({credentials: true}));

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

const jwt = require('jsonwebtoken');

const User = require('./model/user');
const Game = require('./model/game');
const Venue = require('./model/venue');

mongoose
  .connect('mongodb://127.0.0.1:27017/playo')
  .then(() => {
    console.log('Connected to DataBase');
  })
  .catch(err => {
    console.log('Error Connecting to Data Base', err);
  });

app.listen(port, () => {
  console.log('Server running on port 8000');
});

app.get('/', async (req, res) => {
  res.send('hello world');
});
app.post('/register', async (req, res) => {
  try {
    const userData = req.body;
    console.log(userData);
    const newUser = new User(userData);

    await newUser.save();

    const secretKey = crypto.randomBytes(32).toString();

    const token = jwt.sign({userId: newUser._id}, secretKey);

    res.status(200).json({token});
  } catch (error) {
    console.log('Error creating user', error);
    res.status(500).json({error: 'Internal Server Error'});
  }
});

app.post('/login', async (req, res) => {
  try {
    const {email, password} = req.body;
    console.log(email, password);

    const user = await User.findOne({email});
    if (!user) {
      return res.status(401).json({message: 'Invalid Email'});
    }

    if (user.password !== password) {
      return res.status(401).json({message: 'Invalid Password'});
    }

    const secretKey = crypto.randomBytes(32).toString();

    const token = jwt.sign({userId: user._id}, secretKey);

    res.status(200).json({token});
  } catch (error) {
    console.log('Error logging in', error);
  }
});

const venues = [
  {
    name: '147 One Four Seven Snooker, Billiards and Pool Sports Academy',
    rating: 4,
    deferLink: 'https://playo.page.link/ry8TT',
    fullLink:
      'https://playo.co/venue/?venueId=4ec5b58f-d58f-4ce1-8c84-2caa63007ecc',
    avgRating: 4,
    ratingCount: 3,
    lat: 12.9341796,
    lng: 77.6101537,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/FIGURINEFITNESSINDIRANAGAR/SnookerRoom1652349575145.jpeg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address: 'AVS Compound, 1st Floor, 1st Cross',
    bookings: [],
  },
  {
    name: 'OvalNet Badminton Academy - Sahakar Nagar',
    rating: 4,
    deferLink: 'https://z34v4.app.goo.gl/MAAX',
    fullLink:
      'https://playo.co/venue/?venueId=afbe7186-2f86-4215-8715-4b967f166b09',
    avgRating: 4,
    ratingCount: 3,
    lat: 13.059883,
    lng: 77.582389,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/OVALNETBADMINTONACADEMY/OvalNetBadmintonAcademy6.jpg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address: 'No. 3/1, Kodigehalli Main Road, Adjacent to Cauvery College',
    bookings: [],
  },
  {
    name: 'OvalNet Badminton Academy - Sahakar Nagar',
    rating: 4,
    deferLink: 'https://z34v4.app.goo.gl/MAAX',
    fullLink:
      'https://playo.co/venue/?venueId=afbe7186-2f86-4215-8715-4b967f166b09',
    avgRating: 4,
    ratingCount: 3,
    lat: 13.059883,
    lng: 77.582389,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/OVALNETBADMINTONACADEMY/OvalNetBadmintonAcademy6.jpg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address: 'No. 3/1, Kodigehalli Main Road, Adjacent to Cauvery College',
    bookings: [],
  },
  {
    name: 'Play Zone - Sahakarnagar (Shree Vayu Badminton Arena)',
    rating: 4,
    fullLink:
      'https://playo.co/venue?venueId=6bb450c0-318b-49e5-b7c0-c02a37d34ef8',
    deferLink: 'https://z34v4.app.goo.gl/4Kqo',
    avgRating: 4,
    ratingCount: 3,
    lat: 13.053750730700056,
    lng: 77.57626923775621,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/PLAYZONESAHAKARNAGARSHREEVAYUBADMINTONARENA20231206074712995440/PlayZoneSahakarnagarShreeVayuBadmintonArena1701880566748.jpeg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address:
      'Sahakar Nagar road, Adjacent to AMCO layout and Tata Nagar, Hebbal',
    bookings: [],
  },
  {
    name: 'VIN Badminton',
    rating: 4,
    deferLink: 'https://z34v4.app.goo.gl/RTF4',
    fullLink:
      'https://playo.co/venue/?venueId=37f3675b-dfd2-4f30-8506-a3883abef902',
    avgRating: 4,
    ratingCount: 3,
    lat: 13.071497063988476,
    lng: 77.58706385591489,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/VINI5BADMINTONARENA20240226042742110513/Vini5BadmintonArena1709376498394.jpg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address: 'Vini5 badminton arena, 5th main road, Canara bank layout',
    bookings: [],
  },
  {
    name: 'Serve & Smash Badminton Academy',
    rating: 4,
    fullLink:
      'https://playo.co/venue?venueId=a0c6ceb4-d09b-4fcf-bafd-6c949a55590c',
    deferLink: 'https://z34v4.app.goo.gl/3k9a',
    avgRating: 4,
    ratingCount: 3,
    lat: 13.045735,
    lng: 77.572929,
    icon: 'https://maps.google.com/mapfiles/kml/paddle/4-lv.png',
    filter_by: ['Pool', 'Snooker'],
    sportsAvailable: [
      {
        id: '10',
        name: 'Badminton',
        icon: 'badminton',
        price: 500,
        courts: [
          {
            id: '10',
            name: 'Standard synthetic court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Standard synthetic court 2',
            number: 2,
          },
          {
            id: '12',
            name: 'Standard synthetic court 3',
            number: 3,
          },
        ],
      },

      {
        id: '11',
        name: 'Cricket',
        icon: 'cricket',
        price: 1100,
        courts: [
          {
            id: '10',
            name: 'Full Pitch 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Full Pitch 2',
            number: 2,
          },
        ],
      },
      {
        id: '12',
        name: 'Tennis',
        icon: 'tennis',
        price: 900,
        courts: [
          {
            id: '10',
            name: 'Court 1',
            number: 1,
          },
          {
            id: '11',
            name: 'Court 2',
            number: 2,
          },
        ],
      },
    ],
    image:
      'https://playo.gumlet.io/SERVESMASH20191003055000886885/ServeSmash0.jpeg?mode=crop&crop=smart&h=200&width=450&q=75',
    location:
      'No. 27, Museum Rd, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka',
    address: '1st Cross, RMV 2nd Stage, Nagashettihalli bangalore',
    bookings: [],
  },
  // Add more venues as need
];

async function addVenues() {
  for (const venueData of venues) {
    const existingVenue = await Venue.findOne({name: venueData?.name});
    if (existingVenue) {
      console.log(`Venue ${venueData.name} already exists. Skipping`);
    } else {
      const newVenue = new Venue(venueData);
      await newVenue.save();
      console.log(`Venue ${venueData.name} added successfully`);
    }
  }
}

// addVenues().catch(err => {
//   console.log('Error adding venues', err);
// });

app.get('/venues', async (req, res) => {
  try {
    const venues = await Venue.find({});
    res.status(200).json(venues);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to fetch venues'});
  }
});

// Create Game
app.post('/creategame', async (req, res) => {
  try {
    const {sport, area, date, time, admin, totalPlayers} = req.body;
    console.log(sport, area, date, time, admin, totalPlayers);
    const activityAccess = 'Public';
    const newGame = new Game({
      sport,
      area,
      date,
      time,
      admin,
      activityAccess,
      totalPlayers,
      players: [admin],
    });

    const savedGame = newGame.save();
    res.status(200).json(savedGame);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to create game'});
  }
});

// Get Games
app.get('/games', async (req, res) => {
  try {
    const games = await Game.find({})
      .populate('admin')
      .populate('players', 'image firstName lastName');

    const currentDate = moment();

    const filteredGames = games?.filter(game => {
      const gameDate = moment(game.date, 'Do MMMM');
      console.log(gameDate);

      const gameTime = game.time.split(' - ')[0];
      console.log('game time', gameTime);
      const gameDateTime = moment(
        `${gameDate.format('YYYY-MM-DD')} ${gameTime}`,
        'YYYY-MM-DD h:mm A',
      );

      return gameDateTime.isAfter(currentDate);
    });

    const formattedGames = filteredGames.map(game => ({
      _id: game._id,
      sport: game.sport,
      date: game.date,
      area: game.area,
      time: game.time,
      players: game.players.map(player => ({
        _id: player._id,
        imageUrl: player.image,
        name: `${player.firstName} ${player.lastName}`,
      })),
      totalPlayers: game.totalPlayers,
      queries: game.queries,
      request: game.request,
      isBooked: game.isBooked,
      adminName: `${game.admin.firstName} ${game.admin.lastName}`,
      adminUrl: game.admin.image,
      matchFull: game.matchFull,
    }));
    res.status(200).json(formattedGames);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to Fetch game'});
  }
});

// Up comming games
app.get('/upcoming', async (req, res) => {
  try {
    const userId = req.query.userId;

    const games = await Game.find({
      $or: [{admin: userId}, {players: userId}],
    })
      .populate('admin')
      .populate('players', 'image firstName lastName');
    console.log(games);
    const formattedGames = games.map(game => ({
      _id: game._id,
      sport: game.sport,
      date: game.date,
      area: game.area,
      time: game.time,
      players: game.players.map(player => ({
        _id: player._id,
        imageUrl: player.image,
        name: `${player.firstName} ${player.lastName}`,
      })),
      totalPlayers: game.totalPlayers,
      queries: game.queries,
      request: game.request,
      isBooked: game.isBooked,
      courtNumber: game.courtNumbar,
      adminName: `${game.admin.firstName} ${game.admin.lastName}`,
      isUserAdmin: game.admin._id.toString() === userId,
      adminUrl: game.admin.image,
      matchFull: game.matchFull,
    }));
    res.status(200).json(formattedGames);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to fetch games'});
  }
});

// Sent Request to a game
app.post('/game/:gameId/request', async (req, res) => {
  try {
    const {userId, comment} = req.body;

    const {gameId} = req.params;

    const game = await Game.findById(gameId);

    if (!game) {
      return res.status(400).json({message: 'Game not Found'});
    }

    const existingRequest = game.request.find(
      reques => reques?.userId?.toString() === 'userId',
    );

    if (existingRequest) {
      return res.status(400).json({message: 'Request already sent'});
    }

    game.request.push({userId, comment});

    await game.save();

    res.status(200).json({message: 'Request sent successfully'});
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to send request'});
  }
});

// Get all of the request
app.get('/game/:gameId/requests', async (req, res) => {
  try {
    const {gameId} = req.params;

    const game = await Game.findById(gameId).populate({
      path: 'request.userId',
      select: 'email firstName lastName image skill noOfGames playpals sports',
    });

    if (!game) {
      return res.status(404).json({message: 'Game not found'});
    }

    const requestsWithUserInfo = game.request.map(request => ({
      userId: request.userId._id,
      email: request.userId.email,
      firstName: request.userId.firstName,
      lastName: request.userId.lastName,
      image: request.userId.image,
      skill: request.userId.skill,
      noOfGames: request.userId.noOfGames,
      playpals: request.userId.playpals,
      sports: request.userId.sports,
      comment: request.comment,
    }));
    res.status(200).json(requestsWithUserInfo);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to get the requests'});
  }
});

// Get the user with userId

app.get('/user/:userId', async (req, res) => {
  try {
    const {userId} = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(200).json({message: 'User not found'});
    }
    return res.status(200).json({user});
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to get the user'});
  }
});
// Accept the request
app.post('/accept', async (req, res) => {
  try {
    const {gameId, userId} = req.body;

    const game = await Game.findById(gameId);

    if (!game) {
      return res.status(404).json({message: 'Game not found'});
    }
    game.players.push(userId);

    await Game.findByIdAndUpdate(
      gameId,
      {$pull: {request: {userId: userId}}},
      {new: true},
    );

    await game.save();

    res.status(200).json({message: 'Request accepted', game});
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to accept request'});
  }
});
app.get('/game/:gameId/players', async (req, res) => {
  try {
    const {gameId} = req.params;

    const game = await Game.findById(gameId).populate('players');

    if (!game) {
      return res.status(404).json({message: 'Game not found'});
    }
    res.status(200).json(game.players);
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to fetch players'});
  }
});

app.post('/book', async (req, res) => {
  try {
    const {courtNumber, date, time, userId, game, name} = req.body;

    const venue = await Venue.findOne({name: name});
    if (!venue) {
      return res.status(404).json('Venue not found');
    }
    const bookingConflict =
      venue.bookings &&
      venue.bookings.find(
        booking =>
          booking.courtNumber === courtNumber &&
          booking.date === date &&
          booking.time === time,
      );
    if (bookingConflict) {
      return res.status(400).json({message: 'Slot already booked'});
    }
    // Add new booking
    venue.bookings.push({courtNumber, date, time, user: userId, game});

    await venue.save();

    await Game.findByIdAndUpdate(game, {
      isBooked: true,
      courtNumber: courtNumber,
    });
    res.status(200).json({message: 'Booking successful', venue});
  } catch (error) {
    console.log('Error', error);
    res.status(500).json({message: 'Failed to Book'});
  }
});

app.post('/toggle-match-full', async (req, res) => {
  try {
    const {gameId} = req.body;

    // Find the game by its ID
    const game = await Game.findById(gameId);
    if (!game) {
      return res.status(404).json({message: 'Game not found'});
    }

    // Toggle the matchFull status
    game.matchFull = !game.matchFull;
    await game.save();

    res.json({message: 'Match full status updated', matchFull: game.matchFull});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: 'Failed to update match full status'});
  }
});
