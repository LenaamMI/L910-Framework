const http = require('http');
const EventEmitter = require('events');

class TheaterFramework {
    constructor() {
        this.emitter = new EventEmitter();
        this.middlewares = [];
    }

    use(middleware) { this.middlewares.push(middleware); }

    get(path, handler) { this._addRoute('GET', path, handler); }
    post(path, handler) { this._addRoute('POST', path, handler); }
    put(path, handler) { this._addRoute('PUT', path, handler); }
    delete(path, handler) { this._addRoute('DELETE', path, handler); }

    _addRoute(method, path, handler) {
        this.emitter.on(`${method}:${path}`, (req, res) => handler(req, res));
    }

    listen(port, callback) {
        http.createServer((req, res) => {
            res.json = (data) => {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(data));
            };
            res.status = (code) => { res.statusCode = code; return res; };

            const url = new URL(req.url, `http://${req.headers.host}`);
            req.query = Object.fromEntries(url.searchParams);

            let index = 0;
            const next = () => {
                if (index < this.middlewares.length) {
                    this.middlewares[index++](req, res, next);
                } else {
                    const emitted = this.emitter.emit(`${req.method}:${url.pathname}`, req, res);
                    if (!emitted) res.status(404).json({ error: "Not Found" });
                }
            };
            next();
        }).listen(port, callback);
    }
}
module.exports = TheaterFramework;