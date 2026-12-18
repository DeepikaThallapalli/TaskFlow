// Quick API test script - run after starting the server
// Usage: node test-api.js

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('🧪 Running API Tests...\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const health = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', health.data);

    // Test 2: Register user (with unique email to avoid conflicts)
    console.log('\n2. Testing user registration...');
    const testEmail = `test${Date.now()}@example.com`;
    const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Test User',
      email: testEmail,
      password: 'password123'
    });
    console.log('✅ Registration successful:', {
      user: registerRes.data.user,
      token: registerRes.data.token.substring(0, 20) + '...'
    });
    const token = registerRes.data.token;

    // Test 3: Get current user
    console.log('\n3. Testing get current user...');
    const meRes = await axios.get(`${BASE_URL}/auth/me`, {
      headers: { 'x-auth-token': token }
    });
    console.log('✅ Get user successful:', meRes.data);

    // Test 4: Create task
    console.log('\n4. Testing task creation...');
    const taskRes = await axios.post(`${BASE_URL}/tasks`, {
      title: 'Test Task',
      description: 'This is a test task',
      priority: 'high',
      dueDate: new Date(Date.now() + 86400000).toISOString()
    }, {
      headers: { 'x-auth-token': token }
    });
    console.log('✅ Task created:', taskRes.data);
    const taskId = taskRes.data._id;

    // Test 5: Get all tasks
    console.log('\n5. Testing get all tasks...');
    const tasksRes = await axios.get(`${BASE_URL}/tasks`, {
      headers: { 'x-auth-token': token }
    });
    console.log('✅ Tasks retrieved:', tasksRes.data.length, 'task(s)');

    // Test 6: Update task
    console.log('\n6. Testing task update...');
    const updateRes = await axios.put(`${BASE_URL}/tasks/${taskId}`, {
      title: 'Updated Test Task',
      status: 'completed',
      priority: 'medium'
    }, {
      headers: { 'x-auth-token': token }
    });
    console.log('✅ Task updated:', updateRes.data);

    // Test 7: Delete task
    console.log('\n7. Testing task deletion...');
    const deleteRes = await axios.delete(`${BASE_URL}/tasks/${taskId}`, {
      headers: { 'x-auth-token': token }
    });
    console.log('✅ Task deleted:', deleteRes.data);

    console.log('\n🎉 All tests passed!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

runTests();