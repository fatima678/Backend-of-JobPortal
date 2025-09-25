// // // import mongoose from "mongoose";

// // // // Function to connect to the MongoDB database
// // // const connectDB = async () => {
// // //   mongoose.connection.on('connected', () => console.log('Database Connected'));

// // //   await mongoose.connect(`${process.env.MONGODB_URI}/job-portal`);
// // // };

// // // export default connectDB;


// // import mongoose from "mongoose";

// // // Function to connect to the MongoDB database
// // const connectDB = async () => {
// //   mongoose.connection.on('connected', () => console.log('Database Connected'));

// //   await mongoose.connect(`${process.env.MONGODB_URI}/job-portal`);
// // };

// // export default connectDB;

// import mongoose from "mongoose";

// // Function to connect to the MongoDB database
// const connectDB = async () => {
//   mongoose.connection.on('connected', () => console.log('Database Connected'));

//  await mongoose.connect(process.env.MONGODB_URI);

// };

// export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Database Connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
