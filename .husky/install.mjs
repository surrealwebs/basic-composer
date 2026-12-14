// Skip Husky install on Production and in CI environments
// For more information see: https://typicode.github.io/husky/how-to.html
if (process.env.NODE_ENV === 'production' || process.env.CI === 'true') {
	process.exit(0)
}
const husky = (await import('husky')).default
console.log(husky())
