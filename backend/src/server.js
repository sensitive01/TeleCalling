const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

// Route Imports
const authRoutes = require('./routes/authRoutes');
const leadRoutes = require('./routes/leadRoutes');
// const agentRoutes = require('./routes/agentRoutes'); // Commented out until created
// const queueRoutes = require('./routes/queueRoutes');
// const callRoutes = require('./routes/callRoutes');
// const recordingRoutes = require('./routes/recordingRoutes');

const ariService = require('./services/ariService');
const socketService = require('./services/socketService');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// Socket.io
const io = new Server(server, { cors: { origin: '*' } });
socketService.init(io);

// ARI
// ariService.connect(); // Uncomment when ARI is ready

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
