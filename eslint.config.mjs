import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['node_modules', 'reports'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  { rules: { 'no-undef': 'off' } }, // TypeScript already checks undefined names
  {
    files: ['src/**/*.ts', 'features/**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      // Guardrail: GraphQL documents must use variables, never string building.
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'TemplateLiteral[expressions.length>0][quasis.0.value.raw=/\\b(query|mutation)\\b/]',
          message: 'Do not interpolate values into GraphQL documents. Use variables.',
        },
      ],
    },
  },
);
