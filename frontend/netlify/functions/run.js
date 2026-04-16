const PISTON_URL = 'https://emkc.org/api/v2/piston/execute';

exports.handler = async (event) => {
  // CORS Headers for all responses
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  // Handle Options pre-flight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Health Check - GET
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ status: 'ok', engine: 'Piston', timestamp: Date.now() })
    };
  }

  // Only allow POST for execution
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    const { code, stdin = '' } = JSON.parse(event.body);

    const response = await fetch(PISTON_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: 'cpp',
        version: '10.2.0',
        files: [{ name: 'main.cpp', content: code }],
        stdin: stdin,
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Execution Engine Error (${response.status}): ${errorText || response.statusText}`);
    }

    const data = await response.json();

    const stdout = data.run?.output || '';
    const stderr = data.run?.stderr || '';
    const compileError = data.compile?.stderr || data.compile?.output || '';
    const exitCode = data.run?.code !== undefined ? data.run.code : (data.compile?.code || 0);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        stdout,
        stderr,
        compilationError: compileError,
        exitCode,
        time: 0
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Execution Failed', 
        details: error.message,
        hint: 'This usually means the execution engine is temporarily overloaded. Please try again in a few seconds.'
      })
    };
  }
};
