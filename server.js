// // // // // // import cors from 'cors';
// // // // // // import 'dotenv/config';

// // // // // // // Initialize Express
// // // // // // const app = express();

// // // // // // // Middlewares
// // // // // // app.use(cors());
// // // // // // app.use(express.json());

// // // // // // // Routes
// // // // // // app.get('/', (req, res) => res.send("API Working"));

// // // // // // //Port
// // // // // // const PORT = process.env.PORT || 5000;
// // // // // // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// // // // // const cors = require('cors');
// // // // // require('dotenv/config');

// // // // // const express = require('express');
// // // // // const app = express();

// // // // // // Middlewares
// // // // // app.use(cors());
// // // // // app.use(express.json());

// // // // // // Routes
// // // // // app.get('/', (req, res) => res.send("API Working"));

// // // // // module.exports = app; // Optional, if exporting the app


// // // // const cors = require('cors');
// // // // require('dotenv/config');

// // // // const express = require('express');
// // // // const app = express();


// // // // // Middlewares
// // // // app.use(cors());
// // // // app.use(express.json());

// // // // // Routes
// // // // app.get('/', (req, res) => res.send("API Working"));

// // // // // Start the server
// // // // const PORT = process.env.PORT || 5000;
// // // // app.listen(PORT, () => {
// // // //   console.log(`Server is running on port ${PORT}`);
// // // // });

// // // // module.exports = app; // Optional, if exporting the app


// // // const cors = require('cors');
// // // require('dotenv/config');

// // // const express = require('express');
// // // const app = express();

// // // // Import the connectDB function
// // // import connectDB from './connectDB.js'; // Adjust the path based on where connectDB.js is located

// // // // Middlewares
// // // app.use(cors());
// // // app.use(express.json());

// // // // Routes
// // // app.get('/', (req, res) => res.send("API Working"));

// // // // Connect to the database
// // // connectDB().catch(err => console.error('Database connection error:', err));

// // // // Start the server
// // // const PORT = process.env.PORT || 5000;
// // // app.listen(PORT, () => {
// // //   console.log(`Server is running on port ${PORT}`);
// // // });

// // // module.exports = app; // Optional, if exporting the app






// // const cors = require('cors');
// // require('dotenv/config');

// // const express = require('express');
// // const app = express();

// // // Import the connectDB function
// // import connectDB from './connectDB.js'; // Adjust the path based on where connectDB.js is located

// // // Middlewares
// // app.use(cors());
// // app.use(express.json());

// // // Routes
// // app.get('/', (req, res) => res.send("API Working"));

// // // Connect to the database
// // connectDB().catch(err => console.error('Database connection error:', err));

// // // Start the server
// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`Server is running on port ${PORT}`);
// // });

// // module.exports = app; // Optional, if exporting the app


// import cors from 'cors';
// import 'dotenv/config';
// import express from 'express';
// import connectDB from './config/db.js'; // Updated path to include the config folder
// import { clerkWebhooks } from './controllers/webhooks.js';
// import connectCloudinary from './config/cloudinary.js';

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// app.get('/', (req, res) => res.send("API Working"));

// app.post('/webhooks', clerkWebhooks)

// // Connect to the database
// connectDB().catch(err => console.error('Database connection error:', err));
// connectCloudinary().catch(err => console.error('Cloudinary connection error:', err));

// // Start the server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

// export default app; // Optional, if exporting the app


import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import { clerkWebhooks } from './controllers/webhooks.js';
import connectCloudinary from './config/cloudinary.js';

// 👇 ADD THIS IMPORT
import companyRoutes from './routes/companyRoutes.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send("API Working"));
app.post('/webhooks', clerkWebhooks);

// 👇 ADD THIS LINE to mount company routes
app.use('/api/company', companyRoutes);

// Connect to the database
connectDB().catch(err => console.error('Database connection error:', err));
connectCloudinary().catch(err => console.error('Cloudinary connection error:', err));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
