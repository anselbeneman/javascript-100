process.env.GENERATE_SOURCEMAP = process.env.GENERATE_SOURCEMAP || 'false';

// Do not allow deployment environments to silently disable CRA's ESLint plugin.
delete process.env.DISABLE_ESLINT_PLUGIN;

require('react-scripts/scripts/build');
