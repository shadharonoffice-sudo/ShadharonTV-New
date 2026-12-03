import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {DashboardTool} from './dashboard/DashboardTool'

export default defineConfig({
  name: 'default',
  title: 'Shadharon TV',

  projectId: 'ivltg9o7',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  // ড্যাশবোর্ড সবার আগে (প্রথম ট্যাব) থাকবে
  tools: (prev) => [{name: 'dashboard', title: 'ড্যাশবোর্ড', component: DashboardTool}, ...prev],

  schema: {
    types: schemaTypes,
  },
})
