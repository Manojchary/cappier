import { v4 as uuidv4 } from 'uuid';

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  compilationError: string;
  exitCode: number | null;
  time: number;
}

const PISTON_URL = 'https://emkc.org/api/v2/piston/execute';

export async function runCppCode(code: string, stdin: string): Promise<ExecutionResult> {
  const startTime = Date.now();

  try {
    const response = await fetch(PISTON_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: 'cpp',
        version: '10.2.0',
        files: [
          {
            name: 'main.cpp',
            content: code
          }
        ],
        stdin: stdin,
      })
    });

    if (!response.ok) {
      throw new Error(`Piston API failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Piston returns separate objects for compile and run stages if needed, 
    // but usually combines them in the 'run' or 'compile' fields depending on failure.
    const stdout = data.run?.output || '';
    const stderr = data.run?.stderr || '';
    const compileError = data.compile?.stderr || data.compile?.output || '';
    const exitCode = data.run?.code !== undefined ? data.run.code : (data.compile?.code || 0);

    return {
      stdout: stdout,
      stderr: stderr,
      compilationError: compileError,
      exitCode: exitCode,
      time: Date.now() - startTime
    };

  } catch (error: any) {
    console.error('Execution failed:', error);
    return {
      stdout: '',
      stderr: `Internal execution error: ${error.message}. The backend service might be experiencing high load.`,
      compilationError: '',
      exitCode: 1,
      time: Date.now() - startTime
    };
  }
}
