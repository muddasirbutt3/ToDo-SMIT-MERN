import mongoose from 'mongoose'

async function connection() {
    try {
        await mongoose.connect(process.env.MONGODB_URI,{
            dbName:'SMIT'
        })
        console.log('DB connected....');
        
    } catch (err) {
        console.log(err.message);
        process.exit(1)
    }
}

export default connection