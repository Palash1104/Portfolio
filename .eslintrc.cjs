module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  ignorePatterns: ["dist", ".eslintrc.cjs"],
  parserOptions: { ecmaVersion: "latest", sourceType: "module" },
  settings: { react: { version: "18.2" } },
  plugins: ["react-refresh"],
  rules: {
    "react-refresh/only-export-components": [
      "warn",
      { allowConstantExport: true },
    ],
    "react/prop-types": "off",
    // three.js props on react-three-fiber elements aren't DOM attributes
    "react/no-unknown-property": [
      "error",
      {
        ignore: [
          "args",
          "attach",
          "depthWrite",
          "intensity",
          "position",
          "rotation",
          "sizeAttenuation",
          "transparent",
        ],
      },
    ],
  },
};
