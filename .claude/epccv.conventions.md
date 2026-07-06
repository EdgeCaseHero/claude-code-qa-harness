# EPCCV project conventions — claude-code-qa-harness

## Verify command
`npx tsc --noEmit --skipLibCheck`

## Source glob
`*.ts`

## Anti-patterns
- `console\.(log|debug)`
- `\.\./\.\./\.\./`
- `\.click\(\)`
- `\.fill\(\)`
- `\.check\(\)`
- `\.selectOption\(\)`
