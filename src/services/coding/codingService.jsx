async function runCode({ code, language }) {
    // Temporary mock response.
    // M3 will replace this with a real backend request later.
    return {
      status: 'success',
      message: 'Code execution service is connected.',
      output: 'Mock execution result',
      language,
      code,
    };
  }
  
  export { runCode };