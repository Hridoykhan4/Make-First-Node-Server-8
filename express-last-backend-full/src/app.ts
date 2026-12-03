import express from 'express'

const app = express();

app.get('/', async(req, res) => {
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "HRK"
    })
})

export default app