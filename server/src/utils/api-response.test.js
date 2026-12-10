
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  sendSuccess,
  sendError
} from './api-response.js';

// Mock Express response object
function createMockResponse() {
  return {
    statusCode: null,
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(payload) {
      this.body = payload;
      return this;
    }
  };
}

// Test 1: Success response
test('sendSuccess returns a standard success response', () => {
  const res = createMockResponse();

  sendSuccess(res, {
    message: 'User fetched successfully',
    data: { id: 1, name: 'John' }
  });

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    success: true,
    message: 'User fetched successfully',
    data: { id: 1, name: 'John' }
  });
});

// Test 2: Custom success status
test('sendSuccess supports custom status codes', () => {
  const res = createMockResponse();

  sendSuccess(res, {
    message: 'User created',
    data: { id: 2 },
    statusCode: 201
  });

  assert.equal(res.statusCode, 201);
});

// Test 3: Error response
test('sendError returns a standard error response', () => {
  const res = createMockResponse();

  sendError(res, {
    message: 'User not found',
    statusCode: 404
  });

  assert.equal(res.statusCode, 404);
  assert.deepEqual(res.body, {
    success: false,
    message: 'User not found'
  });
});

// Test 4: Default success response
test('sendSuccess uses default values', () => {
  const res = createMockResponse();

  sendSuccess(res);

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    success: true,
    message: 'Request successful',
    data: null
  });
});

// Test 5: Default error response
test('sendError uses default values', () => {
  const res = createMockResponse();

  sendError(res);

  assert.equal(res.statusCode, 500);
  assert.deepEqual(res.body, {
    success: false,
    message: 'Something went wrong'
  });
});
