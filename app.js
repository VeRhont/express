export default function createApp(express, bodyParser, createReadStream, crypto, http) {
    const app = express();

    app.use((req, res, next) => { 
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "*");
        res.setHeader("Access-Control-Allow-Headers", "Access-Control-Allow-Headers, Content-Type, x-author, ngrok-skip-browser-warning");

        if (!req.path.endsWith("/")) {
            res.redirect(301, req.path + "/");
            return;
        }
        next();
    });

    app.use(bodyParser.urlencoded({ extended: true }));
    app.use(bodyParser.json());

    app.get("/login/", (req, res) => {
        res.send("semyon_ivanov");
    });

    app.get('/code/', (req, res) => {
        const filePath = import.meta.url.substring(7);
        const readStream = createReadStream(filePath);
        res.setHeader('Content-Type', 'text/plain');
        readStream.pipe(res);
        readStream.on('error', (err) => {
            res.status(500).send('Error reading file');
        });
    });

    app.get('/sha1/:input/', (req, res) => {
        const hash = crypto.createHash('sha1').update(req.params.input).digest('hex');
        res.send(hash);
    });

    app.route('/req/')
        .get((req, res) => {
            const addr = req.query.addr;
            if (!addr) return res.status(400).send('addr parameter required');
            http.get(addr, (clientRes) => clientRes.pipe(res))
               .on('error', () => res.status(500).send('Failed to fetch address'));
        })
        .post((req, res) => {
            const addr = req.body.addr;
            if (!addr) return res.status(400).send('addr parameter required');
            http.get(addr, (clientRes) => clientRes.pipe(res))
               .on('error', () => res.status(500).send('Failed to fetch address'));
        });

    app.all('/{*any}', (req, res) => {
        res.send("semyon_ivanov");
    });

    return app;
}
