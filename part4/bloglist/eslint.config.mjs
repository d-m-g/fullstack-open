import globals from "globals"
import js from "@eslint/js"
import stylisticJs from "@stylistic/eslint-plugin"

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node },
      ecmaVersion: "latest",
    },
    plugins: {
      "@stylistic/js": stylisticJs,
    },
    rules: {
      "@stylistic/js/linebreak-style": ["error", "unix"],
      "@stylistic/js/quotes": ["error", "double", { avoidEscape: true }],
      "@stylistic/js/semi": ["error", "never"],
      eqeqeq: "error",
      "@stylistic/js/no-trailing-spaces": "error",
      "@stylistic/js/arrow-spacing": [
        "error",
        { before: true, after: true },
      ],
      "no-console": "off",
    },
  },
  {
    ignores: ["dist/**"],
  },
]
