const http = require('http');
const url = require('url');
// Helper functions provided in assignment
function fetchUserData(userId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/users/${userId}`;
    http.get(apiUrl, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const userData = JSON.parse(data);
                const formattedData = {
                    id: userData.id,
                    name: userData.name,
                    username: userData.username,
                    email: userData.email,
                    city: userData.address?.city,
                    company: userData.company?.name
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null)
            }
        });
    }).on('error', error => callback(error, null));
}
function fetchPostData(postId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/posts/${postId}`;
    http.get(apiUrl, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const postData = JSON.parse(data);
                const formattedData = {
                    id: postData.id,
                    userId: postData.userId,
                    title: postData.title,
                    body: postData.body
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null);
            }
        });
    }).on('error', error => callback(error, null));
}
function fetchTodoData(todoId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/todos/${todoId}`;
    http.get(apiUrl, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const todoData = JSON.parse(data);
                const formattedData = {
                    id: todoData.id,
                    userId: todoData.userId,
                    title: todoData.title,
                    completed: todoData.completed
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null);
            }
        });
    }).on('error', error => callback(error, null));
}
// Create server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;
// 1. Welcome page
if (path === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <h1>Welcome to My Proxy API Server</h1>
        <p>Available Endpoints:</p>
        <ul>
        <li>GET /users?id=1</li>
        <li>GET /posts?id=1</li>
        <li>GET /todos?id=1</li>
        </ul>
    `);
}
// 2. /users endpoint
else if (path === '/users' && req.method === 'GET') {
    if (!query.id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing "id" query parameter' }));
    } else {
        fetchUserData(query.id, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to fetch user data' }));
            } else {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(data));
            }
        });
    }
}
// 3. /posts endpoint
else if (path === '/posts' && req.method === 'GET') {
    if (!query.id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing "id" query parameter' }));
    } else {
        fetchPostData(query.id, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to fetch post data' }));
            } else {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(data));
            }
        });
    }
}
// 4. /todos endpoint
else if (path === '/todos' && req.method === 'GET') {
    if (!query.id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing "id" query parameter' }));
    } else {
        fetchTodoData(query.id, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Failed to fetch todo data' }));
            } else {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(data));
            }
        });
    }
}
// 5. 404 handler
else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error: 'Route not found',
        availableEndpoints: [
            'GET /users?id=1',
            'GET /posts?id=1',
            'GET /todos?id=1'
        ]
    }));
}
});
// Listen on port 3000
server.listen(3000, () => console.log('Server running at http://localhost:3000/'));