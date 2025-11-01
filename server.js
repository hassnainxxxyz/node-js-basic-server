/**
 * integrating mediasoup server with a node.js application
 */

/* Please follow mediasoup installation requirements */
/* https://mediasoup.org/documentation/v3/mediasoup/installation/ */
const express = require('express');
const app = express();

const https = require('httpolyglot');
const fs = require('fs');




const path = require('path');




// const __dirname = path.resolve()





app.get('/', (req, res) => {
  res.send('Hello from mediasoup app!')
})

// app.use('/sfu', express.static(path.join(__dirname, 'public')))

// SSL cert for HTTPS access




app.use(express.json());











const options = {
    key: fs.readFileSync("./server/ssl/cert.key", 'utf-8'),
    cert: fs.readFileSync("./server/ssl/cert.crt", 'utf-8'),

};






const httpsServer = https.createServer(options, app)
httpsServer.listen(5000, () => {
  console.log('listening on port: ' + 5000)
})




