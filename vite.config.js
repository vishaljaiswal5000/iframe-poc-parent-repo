export default {
    server: {
        proxy: {
            '/embedded': {
                target: 'http://localhost:5173',
                changeOrigin: true,
            },
        },
    },
};