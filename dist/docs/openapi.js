"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openApiDocument = void 0;
exports.openApiDocument = {
    openapi: '3.0.3',
    info: {
        title: 'Circle API',
        version: '1.0.0',
        description: 'API documentation for the Circle social media backend.'
    },
    servers: [
        {
            url: 'http://localhost:3000/api/v1'
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        },
        schemas: {
            Thread: {
                type: 'object',
                properties: {
                    id: { type: 'integer' },
                    content: { type: 'string', nullable: true },
                    image: { type: 'string', nullable: true },
                    images: {
                        type: 'array',
                        items: { type: 'string' }
                    },
                    created_at: { type: 'string', format: 'date-time' }
                }
            },
            Profile: {
                type: 'object',
                properties: {
                    id: { type: 'integer' },
                    username: { type: 'string' },
                    fullName: { type: 'string', nullable: true },
                    bio: { type: 'string', nullable: true },
                    avatar: { type: 'string', nullable: true },
                    follower_count: { type: 'integer' },
                    following_count: { type: 'integer' }
                }
            }
        }
    },
    paths: {
        '/auth/login': {
            post: {
                summary: 'Login user'
            }
        },
        '/thread': {
            get: {
                summary: 'Get thread feed',
                security: [{ bearerAuth: [] }]
            },
            post: {
                summary: 'Create thread with up to 10 images',
                security: [{ bearerAuth: [] }]
            }
        },
        '/thread/{id}': {
            get: {
                summary: 'Get thread detail',
                security: [{ bearerAuth: [] }]
            }
        },
        '/profile': {
            get: {
                summary: 'Get current user profile or a profile by query param',
                security: [{ bearerAuth: [] }]
            },
            put: {
                summary: 'Update current user profile',
                security: [{ bearerAuth: [] }]
            }
        },
        '/profile/threads': {
            get: {
                summary: 'Get My Thread or a user thread list with Redis caching for My Thread',
                security: [{ bearerAuth: [] }]
            }
        },
        '/follows': {
            get: {
                summary: 'Get followers or following',
                security: [{ bearerAuth: [] }]
            },
            post: {
                summary: 'Follow a user',
                security: [{ bearerAuth: [] }]
            },
            delete: {
                summary: 'Unfollow a user',
                security: [{ bearerAuth: [] }]
            }
        },
        '/search': {
            get: {
                summary: 'Search user by name or username',
                security: [{ bearerAuth: [] }]
            }
        }
    }
};
//# sourceMappingURL=openapi.js.map