"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServer = exports.createApp = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = __importDefault(require("http"));
const path_1 = __importDefault(require("path"));
const auth_1 = __importDefault(require("./routes/auth"));
const thread_1 = __importDefault(require("./routes/thread"));
const reply_1 = __importDefault(require("./routes/reply"));
const like_1 = __importDefault(require("./routes/like"));
const profile_1 = __importDefault(require("./routes/profile"));
const follows_1 = __importDefault(require("./routes/follows"));
const search_1 = __importDefault(require("./routes/search"));
const websocket_1 = require("./config/websocket");
const openapi_1 = require("./docs/openapi");
require("./config/queue");
dotenv_1.default.config();
const createApp = () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)({ origin: 'http://localhost:5173', credentials: true }));
    app.use(express_1.default.json());
    app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
    app.get('/api-docs.json', (_req, res) => {
        res.json(openapi_1.openApiDocument);
    });
    app.get('/api-docs', (_req, res) => {
        res.type('html').send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Circle API Docs</title>
          <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css" />
        </head>
        <body>
          <div id="swagger-ui"></div>
          <script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
          <script>
            window.onload = () => {
              window.SwaggerUIBundle({
                url: '/api-docs.json',
                dom_id: '#swagger-ui'
              });
            };
          </script>
        </body>
      </html>
    `);
    });
    app.use('/api/v1/auth', auth_1.default);
    app.use('/api/v1/thread', thread_1.default);
    app.use('/api/v1/reply', reply_1.default);
    app.use('/api/v1/like', like_1.default);
    app.use('/api/v1/profile', profile_1.default);
    app.use('/api/v1/follows', follows_1.default);
    app.use('/api/v1/search', search_1.default);
    return app;
};
exports.createApp = createApp;
const createServer = () => {
    const app = (0, exports.createApp)();
    const server = http_1.default.createServer(app);
    (0, websocket_1.initWebSocket)(server);
    return { app, server };
};
exports.createServer = createServer;
if (require.main === module) {
    const PORT = Number(process.env.PORT || 3000);
    const { server } = (0, exports.createServer)();
    server.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}
//# sourceMappingURL=app.js.map