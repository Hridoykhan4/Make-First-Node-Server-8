import express from 'express'
import { userRoute } from "./modules/users/user.route";
const app = express();
app.use(express.json())
app.use(express.text());
app.use(express.urlencoded({extended: true}))


app.use('/api/v2/users', userRoute)

app.get('/', async(req, res) => {
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "HRK"
    })
})

export default app