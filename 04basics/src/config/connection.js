import mongoose from 'mongoose'



const DbConnect = async () => {
   const conn =  await mongoose.connect(process.env.MONGODB_URI);
   return conn;
}

export default DbConnect

