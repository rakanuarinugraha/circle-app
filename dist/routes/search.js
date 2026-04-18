"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middlewares/auth");
const search_1 = require("../controllers/search");
const router = (0, express_1.Router)();
router.get('/', auth_1.authMiddleware, search_1.searchUsers);
exports.default = router;
//# sourceMappingURL=search.js.map