const PISTON_URL = 'https://emkc.org/api/v2/piston/execute';

exports.handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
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
      throw new Error(`Piston API Error: ${response.statusText}`);
    }

    const data = await response.json();

    // Map Piston output back to our frontend's expected format
    const stdout = data.run?.output || '';
    const stderr = data.run?.stderr || '';
    const compileError = data.compile?.stderr || data.compile?.output || '';
    const exitCode = data.run?.code !== undefined ? data.run.code : (data.compile?.code || 0);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*' // Enable CORS for the IDE
      },
      body: JSON.stringify({
        stdout,
        stderr,
        compilationError: compileError,
        exitCode,
        time: 0 // We don't track time in the function currently
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
