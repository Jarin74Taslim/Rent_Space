import mongoos from "mongoose"

const connectDB = async() =>{
    const connecticons = await mongoos.connect(process.env.MONGODB_URL)
    console.log(`mongodb cannected:${connecticons.connection.host}`)
}
export default connectDB;