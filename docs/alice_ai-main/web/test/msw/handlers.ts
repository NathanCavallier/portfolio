import { http, HttpResponse } from 'msw';

// Utiliser la même variable d'environnement que l'app (par défaut fallback localhost)
const apiBase = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'http://localhost:5002';

export const handlers = [
    // Auth: /auth/login
    http.post(`${apiBase}/auth/login`, async ({ request }) => {
        const body = await request.json();
        if (
            typeof body === 'object' &&
            body !== null &&
            'email' in body &&
            'password' in body &&
            (body as Record<string, any>).email === 'user@test.com' &&
            (body as Record<string, any>).password === 'secret'
        ) {
            return HttpResponse.json({
                token: 'mock-jwt',
                _id: 'u1',
                username: 'TestUser',
                email: 'user@test.com'
            });
        }
        return new HttpResponse(JSON.stringify({ message: 'Invalid credentials' }), { status: 401 });
    }),

    // Auth: /auth/register
    http.post(`${apiBase}/auth/register`, async ({ request }) => {
        const body = await request.json();
        if (
            typeof body === 'object' &&
            body !== null &&
            'email' in body &&
            'password' in body &&
            'username' in body
        ) {
            return HttpResponse.json({
                token: 'mock-jwt',
                _id: 'u2',
                username: (body as Record<string, any>).username,
                email: (body as Record<string, any>).email
            });
        }
        return new HttpResponse(JSON.stringify({ message: 'Invalid payload' }), { status: 400 });
    }),

    // Auth: /auth/me
    http.get(`${apiBase}/auth/me`, () => {
        return HttpResponse.json({ _id: 'u1', username: 'TestUser', email: 'user@test.com' });
    })
];
