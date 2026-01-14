import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
// import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  // skipFormatting,
  
  {
    name: 'app/custom-rules',
    rules: {
      // 格式：'规则名称': '级别'
      // 级别说明：
      // 'off' 或 0  -> 关闭规则
      // 'warn' 或 1 -> 警告 (黄色波浪线)
      // 'error' 或 2 -> 报错 (红色波浪线，会阻断 CI/CD)

      // === 常见示例 ===
      
      // 1. 允许使用 console.log (默认可能是 warn 或 error)
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      
      // 2. 允许使用 debugger (开发时允许，生产报错)
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',

      // 3. 关闭 "组件名必须由多个单词组成" 的限制 (Vue常见烦恼)
      'vue/multi-word-component-names': 'off',

      // 4. TypeScript 允许使用 any 类型
      '@typescript-eslint/no-explicit-any': 'warn',
      
      // 5. 定义未使用的变量报错级别
      '@typescript-eslint/no-unused-vars': 'error',
    }
  }
)
