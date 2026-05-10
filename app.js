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

        app.get("/login/", (req, res) => {
            res.send("semyon_ivanov");
        });

        app.use(bodyParser.urlencoded({ extended: true }));
        app.use(bodyParser.json());

        app.all('*', (req, res) => {
            res.send("semyon_ivanov");
        });
    })

    return app;
}