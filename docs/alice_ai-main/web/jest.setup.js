import '@testing-library/jest-dom';

// Fallback: garantir que fetch existe (les tests peuvent ensuite le surcharger au besoin)
if (!global.fetch) {
	// @ts-ignore
	global.fetch = () => Promise.reject(new Error('fetch non mocké'));
}
