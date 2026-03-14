const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

/*
Endpoint used by Python agent
GET /env-config
*/

app.get("/env-config", (req, res) => {

    const config = {
        SYNC_INTERVAL: parseInt(process.env.SYNC_INTERVAL) || 30,
        CAMERA_MIN: parseInt(process.env.CAMERA_MIN) || 1200,
        CAMERA_MAX: parseInt(process.env.CAMERA_MAX) || 2400
    };

    res.status(200).json(config);

});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Env config server running on port ${PORT}`);
});