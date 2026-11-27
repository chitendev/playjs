/**
 * JS HACKER - Secure Code Execution Sandbox
 */

class CodeRunner {
  constructor() {
    // Timeout in milliseconds to protect against infinite loops
    this.timeoutLimit = 2000;
  }

  run(code) {
    const logs = [];
    let result = null;
    let error = null;

    // Capture console.log outputs
    const mockConsole = {
      log: (...args) => {
        logs.push(args.map(arg => {
          if (typeof arg === 'object') {
            try { return JSON.stringify(arg); } catch (e) { return String(arg); }
          }
          return String(arg);
        }).join(' '));
      },
      error: (...args) => {
        logs.push('[ERROR] ' + args.join(' '));
      },
      warn: (...args) => {
        logs.push('[WARN] ' + args.join(' '));
      },
      info: (...args) => {
        logs.push('[INFO] ' + args.join(' '));
      }
    };

    try {
      // Wrap code in an async-capable Function constructor
      // We expose console and allow returning values
      const wrappedCode = `
        'use strict';
        return (async function() {
          const console = arguments[0];
          try {
            ${code}
          } catch (err) {
            throw err;
          }
        })(arguments[0]);
      `;

      const fn = new Function(wrappedCode);
      
      // Execute with timeout protection
      const executionPromise = fn(mockConsole);

      // We can await the promise (sync or async)
      // Since standard synchronous execution is expected for simple return values,
      // let's handle both Promise and direct values.
      return Promise.race([
        executionPromise,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Execution Timeout! Infinite loop detected (>2s).')), this.timeoutLimit))
      ]).then((res) => {
        return {
          success: true,
          result: res,
          logs
        };
      }).catch((err) => {
        return {
          success: false,
          error: err.message || String(err),
          logs
        };
      });

    } catch (err) {
      return Promise.resolve({
        success: false,
        error: err.message || String(err),
        logs
      });
    }
  }
}

window.codeRunner = new CodeRunner();
