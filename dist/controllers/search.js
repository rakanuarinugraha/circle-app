"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchUsers = void 0;
const search_1 = require("../services/search");
const searchUsers = async (req, res) => {
    try {
        const keyword = String(req.query.keyword ?? req.query.q ?? '');
        const users = await (0, search_1.searchUsersService)(keyword, req.userId);
        res.status(200).json({
            status: 'success',
            data: { users }
        });
    }
    catch (err) {
        res.status(500).json({
            status: 'error',
            message: err.message || 'Failed to fetch user data. Please try again later.'
        });
    }
};
exports.searchUsers = searchUsers;
//# sourceMappingURL=search.js.map