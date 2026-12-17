module.exports = [
  { ignores: ["node_modules/**"] },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        module: "writable",
        console: "readonly",
        process: "readonly",
      },
    },
    rules: {
      "no-var": "error",
      eqeqeq: "error",
      "no-console": "warn",
      "no-unused-vars": "error",
      "prefer-const": "error",
      "max-lines-per-function": ["warn", 40],
      complexity: ["warn", 8],
      "max-depth": ["warn", 3],
      "id-length": ["warn", { min: 3, exceptions: ["i", "j"] }],
    },
  },
  {
    files: ["test/**/*.js"],
    rules: { "id-length": "off", "max-lines-per-function": "off" },
  },
];
