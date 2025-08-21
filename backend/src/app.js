import express from 'express'
import { postsRoutes } from './routes/posts.js'
import cors from 'cors'
import bodyParser from 'body-parser'
const app = express()
app.use(cors())
app.use(bodyParser.json())
// app.get('/',(req,res)=>{
//     res.send("this is nodejs app built using express js")
// })
postsRoutes(app)
export {app}