import dotenv from 'dotenv'
import path from 'path'


dotenv.config({ path: path.join(process.cwd(), ".env") })
export default{
    database_url: process.env.DATABASE_URL,
    node: process.env.NODE_DEV,
    port: process.env.PORT,
    jwt_access_secrete: process.env.JWT_ACCESSTOKEN_SECRETE,
}