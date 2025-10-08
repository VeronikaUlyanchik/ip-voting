module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    project: './tsconfig.json',
  },
  env: {
    node: true,
    es2022: true,
  },
  plugins: ['@typescript-eslint', 'import', 'simple-import-sort', 'no-relative-import-paths', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'plugin:prettier/recommended',
  ],
  ignorePatterns: ['.eslintrc.js'],
  rules: {
    // Formatting & Prettier
    'prettier/prettier': ['error', { tabWidth: 2, useTabs: false }],
    'indent': 'off',
    'semi': ['error', 'always'],
    'quotes': ['error', 'single', { avoidEscape: true }],
    'comma-dangle': ['error', 'always-multiline'],
    'object-curly-spacing': ['error', 'always'],

    // Console & logging
    'no-console': ['error', { allow: ['warn', 'error'] }],

    // Imports
    'import/first': 'error',
    'import/newline-after-import': 'error',
    'import/no-duplicates': 'error',
    'import/extensions': 'off',
    'import/no-extraneous-dependencies': 'off',
    'import/prefer-default-export': 'off',
    'import/no-default-export': 'off',
    'import/no-anonymous-default-export': 'off',
    '@typescript-eslint/no-unused-expressions': 'off',
    'no-unused-expressions': 'error',

    // TypeScript-specific
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-empty-function': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-use-before-define': [
      'error',
      { functions: false, classes: true, variables: true, typedefs: true },
    ],

    // Code style
    'no-param-reassign': 'off',
    'max-classes-per-file': 'off',
    'no-underscore-dangle': 'off',
    'class-methods-use-this': 'off',
    'no-use-before-define': 'off',
    'no-restricted-syntax': ['error', 'ForInStatement', 'LabeledStatement', 'WithStatement'],

    // Async & promises
    'no-return-await': 'error',
    'no-promise-executor-return': 'error',
    'max-nested-callbacks': 'error',

    // Relative import paths
    'no-relative-import-paths/no-relative-import-paths': [
      'warn',
      {
        allowSameFolder: true,
        allowedDepth: 1,
        rootDir: './src',
        prefix: '',
      },
    ],

    // Restricted imports
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: ['app-types'],
            message: "Please use import from 'types' module instead.",
          },
        ],
      },
    ],

    // Sorting imports
    'simple-import-sort/imports': 'error',
    'simple-import-sort/exports': 'error',
  },
  overrides: [
    {
      files: ['*.js', '*.ts'],
      rules: {
        'simple-import-sort/imports': [
          'error',
          {
            groups: [
              ['^module-alias'],
              ['^\\dotenv/config'],
              ['^@?\\w'],
              ['^resources'],
              ['^middlewares', '^services', '^utils', '^routes'],
              ['^migrator', '^scheduler'],
              ['^config'],
              ['^db', '^io-emitter', '^redis-client'],
              ['^logger'],
              ['^app-constants', '^schemas', '^types'],
              ['^\\.\\.(?!/?$)', '^\\.\\./?$', '^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
              ['^.+\\.?(css|scss|sass)$'],
              ['^\\u0000'],
            ],
          },
        ],
      },
    },
    {
      files: ['**/types.ts'],
      rules: {
        'no-restricted-imports': 'off',
      },
    },
  ],
};
