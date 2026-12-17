<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  sections: { type: Array, required: true },
  projects: { type: Array, required: true },
  email: { type: String, required: true },
  resumeUrl: { type: String, required: true },
})

const dialog = ref(null)
const input = ref(null)
const query = ref('')
const activeIndex = ref(0)
const notice = ref('')
let noticeTimer

const items = computed(() => [
  ...props.sections.map((s) => ({ id: `section-${s.id}`, group: 'Sections', label: s.label, href: s.href })),
  ...props.projects.map((p) => ({ id: `project-${p.id}`, group: 'Projects', label: p.name, href: p.href })),
  { id: 'action-copy', group: 'Actions', label: 'Copy email address', run: copyEmail },
  { id: 'action-resume', group: 'Actions', label: 'Download résumé (PDF)', href: props.resumeUrl, download: true },
  { id: 'action-theme', group: 'Actions', label: 'Switch light or dark theme', run: toggleTheme },
])

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((item) => `${item.label} ${item.group}`.toLowerCase().includes(q))
})

const activeId = computed(() => (results.value[activeIndex.value] ? `qj-${results.value[activeIndex.value].id}` : undefined))

watch(query, () => { activeIndex.value = 0 })

function open() {
  if (!dialog.value || dialog.value.open) return
  query.value = ''
  activeIndex.value = 0
  notice.value = ''
  dialog.value.showModal()
  nextTick(() => input.value?.focus())
}

function close() {
  dialog.value?.close()
}

function say(message) {
  notice.value = message
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => { notice.value = '' }, 2000)
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.email)
    say('Email address copied')
  } catch {
    say(`Couldn’t copy. The address is ${props.email}`)
  }
}

function toggleTheme() {
  document.dispatchEvent(new CustomEvent('theme:toggle'))
  say('Theme switched')
}

function choose(item) {
  if (!item) return
  if (item.run) {
    item.run()
    return
  }
  close()
  if (item.download) {
    const link = document.createElement('a')
    link.href = item.href
    link.download = ''
    link.click()
    return
  }
  window.location.assign(item.href)
}

function onKeydown(event) {
  const count = results.value.length
  if (event.key === 'ArrowDown' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
  } else if (event.key === 'ArrowUp' && count) {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + count) % count
  } else if (event.key === 'Enter') {
    event.preventDefault()
    choose(results.value[activeIndex.value])
  }
}

watch(activeIndex, () => {
  nextTick(() => {
    if (activeId.value) document.getElementById(activeId.value)?.scrollIntoView({ block: 'nearest' })
  })
})

function onBackdrop(event) {
  if (event.target === dialog.value) close()
}

function onGlobalKeydown(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    dialog.value?.open ? close() : open()
  }
}

let triggers = []
onMounted(() => {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  triggers = [...document.querySelectorAll('[data-quickjump]')]
  triggers.forEach((button) => {
    button.hidden = false
    button.setAttribute('aria-keyshortcuts', isMac ? 'Meta+K' : 'Control+K')
    button.addEventListener('click', open)
  })
  document.querySelectorAll('[data-shortcut-label]').forEach((label) => {
    label.textContent = isMac ? '⌘K' : 'Ctrl K'
  })
  document.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  triggers.forEach((button) => button.removeEventListener('click', open))
  document.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
  <dialog ref="dialog" class="qj" aria-label="Quick jump" @click="onBackdrop">
    <div class="qj__search">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m21 21-6-6" /></svg>
      <input
        ref="input"
        v-model="query"
        type="text"
        role="combobox"
        aria-label="Search sections, projects and actions"
        aria-controls="qj-list"
        aria-expanded="true"
        aria-autocomplete="list"
        :aria-activedescendant="activeId"
        placeholder="Jump to a section, project or action"
        autocomplete="off"
        spellcheck="false"
        @keydown="onKeydown"
      />
      <span class="kbd">Esc</span>
    </div>

    <ul id="qj-list" class="qj__list" role="listbox" aria-label="Results">
      <template v-for="(item, index) in results" :key="item.id">
        <li v-if="index === 0 || results[index - 1].group !== item.group" class="qj__group" role="presentation">{{ item.group }}</li>
        <li
          :id="`qj-${item.id}`"
          class="qj__item"
          role="option"
          :aria-selected="index === activeIndex"
          @click="choose(item)"
          @mousemove="activeIndex = index"
        >
          <span>{{ item.label }}</span>
          <span v-if="index === activeIndex" class="qj__hint" aria-hidden="true">Enter ↵</span>
        </li>
      </template>
      <li v-if="!results.length" class="qj__empty" role="presentation">Nothing matches “{{ query }}”.</li>
    </ul>

    <div class="qj__foot">
      <span>↑ ↓ to move</span>
      <span>Enter to open</span>
      <span class="qj__notice" role="status">{{ notice }}</span>
    </div>
  </dialog>
</template>
