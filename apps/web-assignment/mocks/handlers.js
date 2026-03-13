import { http, HttpResponse } from 'msw'

const API_URL = 'http://127.0.0.1:3000'

export const handlers = [
  // Login endpoint
  http.post(`${API_URL}/api/auth/login`, async ({ request }) => {
    const body = await request.json()
    
    if (body.email === 'test' && body.password === 'test') {
      return HttpResponse.json({ otp: 1 })
    }
    
    return HttpResponse.json(
      { message: 'Incorrect credentials' },
      { status: 401 }
    )
  }),

  // OTP endpoint
  http.post(`${API_URL}/api/auth/otp`, async ({ request }) => {
    const body = await request.json()
    
    if (body.id === '1' && body.pin === '111111') {
      return HttpResponse.json({
        access_token: 'mock_access_token',
        refresh_token: 'mock_refresh_token'
      })
    }
    
    return HttpResponse.json(
      { message: 'Error token wrong pin' },
      { status: 401 }
    )
  }),

  // Logout endpoint
  http.get(`${API_URL}/api/auth/logout`, () => {
    return HttpResponse.json({ message: 'Logged Out' })
  }),

  // Health check
  http.get(`${API_URL}/api/healthcheck`, () => {
    return HttpResponse.json({ status: 'ok' })
  }),

  // Categories endpoints
  http.get(`${API_URL}/api/app-assignment/categories/categories`, () => {
    return HttpResponse.json({
      results: [
        { id: 1, name: 'Category 1' },
        { id: 2, name: 'Category 2' },
        { id: 3, name: 'Category 3' }
      ],
      total: 3
    })
  }),

  http.get(`${API_URL}/api/app-assignment/categories/categories/:id`, ({ params }) => {
    return HttpResponse.json({
      id: params.id,
      name: `Category ${params.id}`
    })
  }),

  http.post(`${API_URL}/api/app-assignment/categories/categories`, async ({ request }) => {
    const body = await request.json()
    return HttpResponse.json(
      { id: 999, ...body },
      { status: 201 }
    )
  }),

  http.patch(`${API_URL}/api/app-assignment/categories/categories/:id`, async ({ params, request }) => {
    const body = await request.json()
    return HttpResponse.json({
      id: params.id,
      ...body
    })
  }),

  http.delete(`${API_URL}/api/app-assignment/categories/categories/:id`, () => {
    return HttpResponse.json({ message: 'Deleted' })
  }),
]
