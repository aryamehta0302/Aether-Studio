export function sanitizeInput(input: string): string {
  // Basic XSS sanitization stub
  return input.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function encodeOutput(output: string): string {
  // Output encoding stub for raw HTML rendering safely
  return output.replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
}
