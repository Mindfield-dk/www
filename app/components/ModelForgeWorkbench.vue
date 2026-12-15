<template>
  <!-- A stylised ModelForge window: model browser, a view, a console line and a broken rule. Pure markup, no images. -->
  <div
    class="overflow-hidden rounded-xl bg-default/90 text-left shadow-2xl ring ring-default backdrop-blur-md"
    role="img"
    aria-label="Sketch of the ModelForge workbench: a model browser, a view with connected elements, one flagged by a rule, and a script console"
  >
    <div class="flex items-center gap-3 border-b border-default bg-elevated/60 px-4 py-2.5">
      <div class="flex gap-1.5">
        <span class="size-2.5 rounded-full bg-error/70" />
        <span class="size-2.5 rounded-full bg-warning/70" />
        <span class="size-2.5 rounded-full bg-success/70" />
      </div>
      <span class="flex-1 truncate text-center font-mono text-xs text-muted">Web shop — Order handling</span>
      <span class="w-12" />
    </div>

    <div class="flex">
      <!-- Model browser -->
      <aside class="hidden w-44 shrink-0 space-y-1 border-r border-default bg-elevated/30 p-3 text-xs sm:block" aria-hidden="true">
        <p class="mb-2 font-semibold tracking-wide text-muted uppercase">Model</p>
        <p v-for="item in tree" :key="item.name" class="flex items-center gap-1.5 truncate" :class="item.indent ? 'pl-4 text-toned' : 'text-highlighted'">
          <UIcon :name="item.icon" class="size-3.5 shrink-0" :class="item.color" />
          {{ item.name }}
          <span v-if="item.mark" class="ml-auto font-mono text-warning">{{ item.mark }}</span>
        </p>
      </aside>

      <!-- View -->
      <div class="relative min-w-0 flex-1 bg-[radial-gradient(var(--ui-border)_1px,transparent_1px)] [background-size:16px_16px]">
        <svg viewBox="0 0 480 270" class="h-auto w-full" aria-hidden="true">
          <defs>
            <marker id="mf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10" class="fill-none stroke-(--ui-text-muted)" stroke-width="1.5" />
            </marker>
          </defs>

          <g class="stroke-(--ui-text-muted)" stroke-width="1.5" fill="none">
            <line x1="150" y1="45" x2="188" y2="45" marker-end="url(#mf-arrow)" />
            <line x1="255" y1="110" x2="255" y2="72" marker-end="url(#mf-arrow)" />
            <line x1="350" y1="135" x2="322" y2="135" marker-end="url(#mf-arrow)" />
            <line x1="255" y1="215" x2="255" y2="162" stroke-dasharray="4 3" marker-end="url(#mf-arrow)" />
          </g>

          <g v-for="box in boxes" :key="box.label">
            <rect
              :x="box.x"
              :y="box.y"
              :width="box.w"
              height="50"
              rx="6"
              :class="box.fill"
              stroke-width="1.25"
            />
            <text :x="box.x + 10" :y="box.y + 20" class="fill-(--ui-text-highlighted) text-[12px] font-medium">{{ box.label }}</text>
            <text :x="box.x + 10" :y="box.y + 37" class="fill-(--ui-text-muted) text-[10px]">{{ box.kind }}</text>
          </g>

          <!-- The broken rule -->
          <rect x="346" y="106" width="118" height="58" rx="9" class="fill-none stroke-(--ui-error)" stroke-width="2" stroke-dasharray="5 3" />
          <circle cx="462" cy="108" r="9" class="fill-(--ui-error)" />
          <text x="462" y="112" text-anchor="middle" class="fill-white text-[12px] font-bold">!</text>
        </svg>

        <div class="absolute right-3 bottom-3 max-w-56 rounded-md bg-default/95 px-3 py-2 text-xs shadow-lg ring ring-error/40">
          <p class="flex items-center gap-1.5 font-semibold text-error">
            <UIcon name="i-lucide-circle-x" class="size-3.5" />
            Order API has no owner
          </p>
          <p class="mt-0.5 text-muted">Rule: every application has an owner</p>
        </div>
      </div>
    </div>

    <!-- Console -->
    <div class="border-t border-default bg-elevated/40 px-4 py-2.5 font-mono text-xs" aria-hidden="true">
      <p class="truncate text-toned">
        <span class="text-primary">›</span>
        findElementsByType('ApplicationComponent').filter((app) =&gt; !app.properties?.some((p) =&gt; p.key === 'owner'))
      </p>
      <p class="truncate text-muted">← [ Order API ] · 1 element</p>
    </div>

    <!-- Status bar -->
    <div class="flex items-center gap-4 bg-primary/10 px-4 py-1.5 text-[11px] text-toned" aria-hidden="true">
      <span class="flex items-center gap-1"><UIcon name="i-lucide-git-branch" class="size-3" />main</span>
      <span class="flex items-center gap-1"><UIcon name="i-lucide-circle-dot" class="size-3" />2 changes</span>
      <span class="ml-auto flex items-center gap-1 text-error"><UIcon name="i-lucide-circle-x" class="size-3" />1 rule broken</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const tree = [
  { name: 'Business', icon: 'i-lucide-folder', color: 'text-amber-500' },
  { name: 'Customer', icon: 'i-lucide-user', color: 'text-amber-500', indent: true },
  { name: 'Place order', icon: 'i-lucide-arrow-right-circle', color: 'text-amber-500', indent: true },
  { name: 'Application', icon: 'i-lucide-folder', color: 'text-sky-500' },
  { name: 'Web shop', icon: 'i-lucide-app-window', color: 'text-sky-500', indent: true, mark: 'M' },
  { name: 'Order API', icon: 'i-lucide-app-window', color: 'text-sky-500', indent: true, mark: 'A' },
  { name: 'Technology', icon: 'i-lucide-folder', color: 'text-emerald-500' },
  { name: 'Cloud runtime', icon: 'i-lucide-server', color: 'text-emerald-500', indent: true },
  { name: 'Views', icon: 'i-lucide-folder', color: 'text-muted' },
  { name: 'Order handling', icon: 'i-lucide-layout-dashboard', color: 'text-muted', indent: true }
]

const business = 'fill-amber-100 stroke-amber-400 dark:fill-amber-400/15 dark:stroke-amber-400/60'
const application = 'fill-sky-100 stroke-sky-400 dark:fill-sky-400/15 dark:stroke-sky-400/60'
const technology = 'fill-emerald-100 stroke-emerald-400 dark:fill-emerald-400/15 dark:stroke-emerald-400/60'

const boxes = [
  { label: 'Customer', kind: 'Business actor', x: 20, y: 20, w: 130, fill: business },
  { label: 'Place order', kind: 'Business process', x: 190, y: 20, w: 130, fill: business },
  { label: 'Web shop', kind: 'Application component', x: 190, y: 110, w: 130, fill: application },
  { label: 'Order API', kind: 'Application component', x: 350, y: 110, w: 110, fill: application },
  { label: 'Cloud runtime', kind: 'Node', x: 190, y: 215, w: 130, fill: technology }
]
</script>
