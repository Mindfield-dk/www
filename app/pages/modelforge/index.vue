<template>
  <UPage>
    <UPageHero
      title="Modelling that does the repetitive work for you"
      description="ModelForge is a fast, uncluttered architecture modelling tool you can script. Find things, change hundreds of elements at once, generate views and check your model against your own rules, on the desktop or in your browser."
      :links="heroLinks"
      :ui="{ container: 'py-16 sm:py-20 lg:py-24', description: 'text-default' }"
    >
      <template #headline>
        <span class="inline-flex items-center gap-2">
          <span class="font-semibold text-primary">ModelForge</span>
          <UBadge label="Early development · v0.1" color="neutral" variant="subtle" size="sm" />
        </span>
      </template>

      <ModelForgeWorkbench class="mx-auto max-w-4xl" />
    </UPageHero>

    <!-- Who it is for -->
    <UPageSection
      headline="Who it is for"
      title="Built for people who keep models alive"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0', description: 'text-default' }"
    >
      <UPageGrid>
        <UPageCard
          v-for="audience in audiences"
          :key="audience.title"
          v-bind="audience"
          variant="subtle"
          :ui="{ root: 'bg-default/90 backdrop-blur-md', description: 'text-toned' }"
        />
      </UPageGrid>
    </UPageSection>

    <!-- Feature grid -->
    <UPageSection
      headline="What it does"
      title="Everything in one quick workbench"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0' }"
    >
      <UPageGrid class="lg:grid-cols-4">
        <UPageCard
          v-for="feature in features"
          :key="feature.title"
          v-bind="feature"
          variant="subtle"
          :ui="{ root: 'bg-default/90 backdrop-blur-md', description: 'text-toned' }"
        />
      </UPageGrid>
    </UPageSection>

    <!-- Scripting spotlight -->
    <UPageSection
      icon="i-lucide-square-terminal"
      headline="Scripts"
      title="Write five lines instead of clicking through two hundred elements"
      description="Open the Console, type JavaScript and press Ctrl/Cmd+Enter. Scripts read and change the model, generate views and start from whatever you have selected."
      orientation="horizontal"
      :features="scriptFeatures"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0', description: 'text-default' }"
    >
      <div class="space-y-4">
        <div
          v-for="snippet in snippets"
          :key="snippet.title"
          class="overflow-hidden rounded-xl bg-default/90 shadow-lg ring ring-default backdrop-blur-md"
        >
          <p class="border-b border-default bg-elevated/60 px-4 py-2 text-xs text-muted">
            {{ snippet.title }}
          </p>
          <pre class="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-highlighted"><code>{{ snippet.code }}</code></pre>
        </div>
      </div>
    </UPageSection>

    <!-- Rules spotlight -->
    <UPageSection
      icon="i-lucide-list-checks"
      headline="Rules"
      title="Your modelling conventions, checked as you work"
      description="“Every application has an owner.” “A retired system has a retirement date.” Rules check the model whenever it changes, list what breaks them and mark it on the open views."
      orientation="horizontal"
      reverse
      :features="ruleFeatures"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0', description: 'text-default' }"
    >
      <div class="overflow-hidden rounded-xl bg-default/90 shadow-lg ring ring-default backdrop-blur-md">
        <div class="flex items-center justify-between border-b border-default bg-elevated/60 px-4 py-2 text-xs">
          <span class="font-semibold text-highlighted">Violations</span>
          <span class="text-muted">3 in this model</span>
        </div>
        <ul class="divide-y divide-default">
          <li v-for="violation in violations" :key="violation.message" class="flex items-start gap-3 px-4 py-3">
            <UBadge :label="violation.severity" :color="violation.color" variant="soft" size="sm" class="mt-0.5 w-16 justify-center" />
            <div class="min-w-0">
              <p class="text-sm text-highlighted">{{ violation.message }}</p>
              <p class="text-xs text-muted">{{ violation.rule }}</p>
            </div>
          </li>
        </ul>
        <div class="flex gap-2 border-t border-default px-4 py-2.5">
          <UBadge label="Export CSV" icon="i-lucide-file-spreadsheet" color="neutral" variant="outline" size="sm" />
          <UBadge label="Export JSON" icon="i-lucide-braces" color="neutral" variant="outline" size="sm" />
        </div>
      </div>
    </UPageSection>

    <!-- Compatibility: the one place it is spelled out -->
    <UPageSection
      icon="i-lucide-arrow-left-right"
      headline="Works with what you have"
      title="Your models, not locked in"
      description="ModelForge opens and saves standard ArchiMate files, written back the way they came, and exports whole models to the ArchiMate Exchange Format, so your models move freely between tools."
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0', description: 'text-default' }"
    >
      <div class="flex flex-wrap justify-center gap-2">
        <UBadge
          v-for="format in formats"
          :key="format.label"
          v-bind="format"
          color="neutral"
          variant="subtle"
          size="lg"
          class="bg-default/90 backdrop-blur-md"
        />
      </div>
    </UPageSection>

    <!-- Desktop or browser -->
    <UPageSection
      headline="Desktop or browser"
      title="Runs where you work"
      :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0' }"
    >
      <UPageGrid class="lg:grid-cols-2">
        <UPageCard
          icon="i-lucide-globe"
          title="In the browser"
          description="Chrome, Edge, Firefox and Safari. Nothing is uploaded: your models, scripts and backups stay in your browser and on your disk."
          to="https://modelforge.mindfield.dk/"
          target="_blank"
          variant="subtle"
          :ui="{ root: 'bg-default/90 backdrop-blur-md transition-colors hover:ring-primary/50', description: 'text-toned' }"
        />
        <UPageCard
          icon="i-lucide-monitor"
          title="On the desktop"
          description="One app for macOS, Windows and Linux. Saves straight back to the file, and keeps workspaces as folders on disk."
          to="/modelforge/download"
          variant="subtle"
          :ui="{ root: 'bg-default/90 backdrop-blur-md transition-colors hover:ring-primary/50', description: 'text-toned' }"
        >
          <template #footer>
            <div class="flex gap-3 text-muted">
              <UIcon name="i-simple-icons-apple" class="size-5" />
              <UIcon name="i-simple-icons-windows" class="size-5" />
              <UIcon name="i-simple-icons-linux" class="size-5" />
            </div>
          </template>
        </UPageCard>
      </UPageGrid>

      <div class="mt-8 overflow-x-auto rounded-xl bg-default/90 ring ring-default backdrop-blur-md">
        <table class="w-full text-left text-sm">
          <thead class="bg-elevated/60 text-highlighted">
            <tr>
              <th class="px-4 py-2.5 font-semibold" />
              <th class="px-4 py-2.5 font-semibold">Desktop</th>
              <th class="px-4 py-2.5 font-semibold">Chrome, Edge</th>
              <th class="px-4 py-2.5 font-semibold">Firefox, Safari</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-default text-toned">
            <tr v-for="row in differences" :key="row[0]">
              <th class="px-4 py-2.5 font-medium text-highlighted">{{ row[0] }}</th>
              <td v-for="(cell, i) in row.slice(1)" :key="i" class="px-4 py-2.5">{{ cell }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </UPageSection>

    <UPageSection :ui="{ container: 'pt-0 sm:pt-0 lg:pt-0' }">
      <UPageCTA
        title="Try it now"
        description="Open ModelForge in your browser: nothing to install, nothing uploaded. Or download the desktop app."
        :links="heroLinks"
        variant="subtle"
        :ui="{ root: 'bg-default/90 backdrop-blur-md', description: 'text-toned' }"
      />

      <p class="mt-8 text-center text-xs text-muted">
        ModelForge is open source under the MIT licence.
        ArchiMate® is a registered trademark of The Open Group. ModelForge is not affiliated with or endorsed by
        The Open Group.
      </p>
    </UPageSection>
  </UPage>
</template>

<script setup lang="ts">
import type { BadgeProps, ButtonProps, PageCardProps, PageFeatureProps } from '@nuxt/ui'

const description = 'ModelForge is a fast, scriptable architecture modelling tool for ArchiMate models. Script the repetitive work, check your conventions with rules and version everything, on the desktop or in your browser.'

useSeoMeta({
  title: 'ModelForge – scriptable architecture modelling',
  description,
  ogTitle: 'ModelForge – scriptable architecture modelling',
  ogDescription: description
})

const heroLinks: ButtonProps[] = [
  { label: 'Open in the browser', to: 'https://modelforge.mindfield.dk/', target: '_blank', trailingIcon: 'i-lucide-arrow-up-right' },
  { label: 'Download', to: '/modelforge/download', icon: 'i-lucide-download', color: 'neutral', variant: 'outline' }
]

const audiences: PageCardProps[] = [
  {
    icon: 'i-lucide-drafting-compass',
    title: 'Enterprise and solution architects',
    description: 'who keep models and want a quick, uncluttered editor that stays out of the way.'
  },
  {
    icon: 'i-lucide-users',
    title: 'Teams with conventions',
    description: 'who want “every application has an owner” checked as people work, not found in a review.'
  },
  {
    icon: 'i-lucide-code',
    title: 'Anyone with a little JavaScript',
    description: 'who would rather write five lines than click through two hundred elements.'
  }
]

const features: PageCardProps[] = [
  {
    icon: 'i-lucide-square-terminal',
    title: 'Scripts',
    description: 'JavaScript with completion, hover docs and a full API reference. Every change is previewed before it is applied.'
  },
  {
    icon: 'i-lucide-list-checks',
    title: 'Rules',
    description: 'No-code templates, JSONata or JavaScript. Violations show by severity in a panel and on your views.'
  },
  {
    icon: 'i-lucide-git-branch',
    title: 'Source control',
    description: 'Models and workspaces as git repositories: commits, branches, history and model comparison, built in.'
  },
  {
    icon: 'i-lucide-history',
    title: 'Backups',
    description: 'A hidden history of every model you open. Restore any point as a new model; the file on disk is never touched.'
  },
  {
    icon: 'i-lucide-boxes',
    title: 'Modelling',
    description: 'Create, link and organise by dragging. Only valid relationships are offered, and every change is one undo step.'
  },
  {
    icon: 'i-lucide-palette',
    title: 'Views',
    description: 'Box or figure shapes, groups, grid snapping, light and dark themes, and full control over colours, lines and labels.'
  },
  {
    icon: 'i-lucide-panels-top-left',
    title: 'Workbench',
    description: 'Movable panels, a split editor and a command palette that finds every command, script, view and element.'
  },
  {
    icon: 'i-lucide-shield-check',
    title: 'Private by design',
    description: 'Scripts run in a sandbox without access to files or network. In the browser, nothing leaves your machine.'
  }
]

const featureUi = { description: 'text-toned' }

const scriptFeatures: PageFeatureProps[] = [
  {
    icon: 'i-lucide-eye',
    title: 'You review every change',
    description: 'A script runs on a copy of the model. You see what was added, changed and removed, and nothing happens until you apply it, as one undo step.',
    ui: featureUi
  },
  {
    icon: 'i-lucide-shield',
    title: 'Safe to run',
    description: 'Scripts run in a sandbox with no access to your files, the network or the app, and can be cancelled at any time.',
    ui: featureUi
  },
  {
    icon: 'i-lucide-book-open',
    title: 'Help as you type',
    description: 'Completion and hover docs for the API, and a reference with an example for every function and ready-made scripts to start from.',
    ui: featureUi
  }
]

const snippets = [
  {
    title: 'Give every application component without an owner a placeholder',
    code: `findElementsByType('ApplicationComponent')
  .filter((app) => !app.properties?.some((p) => p.key === 'owner'))
  .forEach((app) => setProperty(app.id, 'owner', 'TBD'))`
  },
  {
    title: 'Draw a view of everything within two steps of the selected element',
    code: `const [start] = selection
views.generate({ name: \`Around \${start.name}\`, elements: reachable(start.id, 2), layout: 'hierarchical' })`
  }
]

const ruleFeatures: PageFeatureProps[] = [
  {
    icon: 'i-lucide-mouse-pointer-click',
    title: 'No code for the common cases',
    description: 'Templates for required properties, allowed values and properties of related elements.',
    ui: featureUi
  },
  {
    icon: 'i-lucide-braces',
    title: 'JSONata or JavaScript for the rest',
    description: 'One expression for most checks, a script for anything across the whole model.',
    ui: featureUi
  },
  {
    icon: 'i-lucide-tags',
    title: 'Property definitions',
    description: 'Give properties a type and allowed values; the Inspector offers a dropdown and flags what does not fit.',
    ui: featureUi
  },
  {
    icon: 'i-lucide-folder-git-2',
    title: 'One set of rules, many models',
    description: 'Rules, scripts and definitions live in a versioned workspace, separate from the model.',
    ui: featureUi
  }
]

const violations: { severity: string, color: BadgeProps['color'], message: string, rule: string }[] = [
  { severity: 'Error', color: 'error', message: 'Order API has no owner', rule: 'Every application has an owner' },
  { severity: 'Warning', color: 'warning', message: 'Legacy CRM is retired but has no retirement date', rule: 'A retired system has a retirement date' },
  { severity: 'Info', color: 'info', message: 'Web shop has no documentation', rule: 'Elements are documented' }
]

const formats: BadgeProps[] = [
  { label: 'draw.io', icon: 'i-lucide-shapes' },
  { label: 'PNG', icon: 'i-lucide-image' },
  { label: 'SVG', icon: 'i-lucide-pen-tool' },
  { label: 'PlantUML', icon: 'i-lucide-file-code' },
  { label: 'CSV & JSON reports', icon: 'i-lucide-file-spreadsheet' },
  { label: 'Zip import & export', icon: 'i-lucide-file-archive' }
]

const differences = [
  ['Save', 'Back to the file', 'Back to the file, after you allow it', 'Downloads the file'],
  ['Workspaces', 'A folder on disk', 'Stored in the browser; import and export as folder or zip', 'Same'],
  ['Backups', 'In the app’s own data folder', 'Stored in the browser, by file name', 'Same']
]
</script>
