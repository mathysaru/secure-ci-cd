// .eslintrc.cjs
module.exports = {
  env: {
    node: true,
    es2021: true,
  },
  extends: ["eslint:recommended"],
  plugins: ["security"],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 12,
    sourceType: "module",
  },
  rules: {
    "security/detect-object-injection": "warn",
    "security/detect-eval-with-expression": "warn",
    "security/detect-non-literal-fs-filename": "warn",
    "security/detect-child-process": "warn",
  },
};