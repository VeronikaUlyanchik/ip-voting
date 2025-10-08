module.exports = {
  root: true,
  extends: ['custom/node'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
};
