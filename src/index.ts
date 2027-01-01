export function getGreeting(name: string): string {
  return `Hello, ${name}! Welcome to GitHub Actions CI/CD.`;
}

console.log(getGreeting("Developer"));
