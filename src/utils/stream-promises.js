// Polyfill for stream/promises
export function pipeline(...args) {
  return new Promise((resolve, reject) => {
    // Simple implementation for browser compatibility
    try {
      // For browser environment, we'll provide a minimal implementation
      if (args.length < 2) {
        reject(new Error('pipeline requires at least 2 arguments'));
        return;
      }
      
      // Just resolve immediately for browser compatibility
      // This is a minimal polyfill - real stream processing would need more complex implementation
      resolve();
    } catch (error) {
      reject(error);
    }
  });
}

export default { pipeline };
