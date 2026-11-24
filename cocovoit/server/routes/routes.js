import EXPRESS from 'express';

const ROUTER = EXPRESS.Router();
const URL_PATH = '/api';

ROUTER.get(`${URL_PATH}/trajet`, (req, res) => {
    try {
        res.send('GET / TRAJETS').status(200);
    } catch (e) {
        console.error(e).send(400);
    }
})
