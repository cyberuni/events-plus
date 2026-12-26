// TypeDoc cannot read TypeScript 7 yet, so it alone gets TypeScript 6. Build, type check and tests keep TypeScript 7.
// Remove this file once TypeDoc supports TypeScript 7.
function readPackage(pkg) {
	if (pkg.name === 'typedoc') {
		delete pkg.peerDependencies?.typescript
		pkg.dependencies = { ...pkg.dependencies, typescript: '~6.0.3' }
	}
	return pkg
}

module.exports = { hooks: { readPackage } }
