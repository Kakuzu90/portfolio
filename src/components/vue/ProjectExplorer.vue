<script setup>
import { computed, onMounted, ref } from 'vue'
import FlowDiagram from './FlowDiagram.vue'

const props = defineProps({
  skills: { type: Array, required: true },
  featured: { type: Array, required: true },
  others: { type: Array, required: true },
})

const hydrated = ref(false)
const active = ref(null)
onMounted(() => { hydrated.value = true })

const allProjects = computed(() => [...props.featured, ...props.others])
const usage = computed(() => {
  const counts = new Map()
  for (const project of allProjects.value) {
    for (const item of project.stack) counts.set(item, (counts.get(item) ?? 0) + 1)
  }
  return counts
})

const matches = (project) => !active.value || project.stack.includes(active.value)
const matchCount = computed(() => allProjects.value.filter(matches).length)

function state(project) {
  if (!active.value) return {}
  return matches(project) ? { 'is-match': true } : { 'is-dimmed': true }
}

function toggle(skill) {
  active.value = active.value === skill ? null : skill
}

function number(index) {
  return String(index + 1).padStart(2, '0')
}
</script>

<template>
  <section id="skills" class="section wrap" aria-labelledby="skills-title">
    <div class="section-label">
      <span class="section-label__index">01</span>
      <h2 id="skills-title">Skills</h2>
    </div>
    <p v-if="hydrated" class="section-intro">Select a skill with a count to highlight the projects that use it.</p>

    <div class="skill-groups">
      <div v-for="group in skills" :key="group.group" class="skill-group">
        <h3 class="skill-group__name">{{ group.group }}</h3>
        <ul class="chips" :aria-label="`${group.group} skills`">
          <li v-for="skill in group.items" :key="skill">
            <button
              v-if="hydrated && usage.has(skill)"
              class="chip"
              type="button"
              :aria-pressed="active === skill"
              @click="toggle(skill)"
            >
              {{ skill }}
              <span class="chip__count" :aria-label="`${usage.get(skill)} projects`">{{ usage.get(skill) }}</span>
            </button>
            <span v-else class="chip chip--static">{{ skill }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div v-if="hydrated" class="filter-status">
      <p aria-live="polite">
        <template v-if="active">{{ matchCount }} of {{ allProjects.length }} projects use {{ active }}.</template>
      </p>
      <button v-if="active" class="link-btn" type="button" @click="active = null">Show all projects</button>
    </div>
  </section>

  <section id="projects" class="section wrap" aria-labelledby="projects-title">
    <div class="section-label">
      <span class="section-label__index">02</span>
      <h2 id="projects-title">Projects</h2>
    </div>

    <ul class="project-list">
      <li v-for="(project, index) in featured" :key="project.id">
        <article class="project" :class="state(project)" :aria-labelledby="`project-${project.id}`">
          <div class="project__head">
            <span class="project__index">{{ number(index) }}</span>
            <span class="project__role">{{ project.role }}</span>
          </div>
          <h3 :id="`project-${project.id}`">{{ project.name }}</h3>
          <p class="project__summary">{{ project.summary }}</p>
          <ul class="stack" aria-label="Stack">
            <li v-for="item in project.stack" :key="item" :class="{ 'is-match': item === active }">{{ item }}</li>
          </ul>
          <FlowDiagram v-if="project.flow" :steps="project.flow" />
          <a class="project__more" :href="project.href">
            Read the case study<span class="sr-only">: {{ project.name }}</span>
            <span aria-hidden="true">→</span>
          </a>
        </article>
      </li>
    </ul>

    <h3 class="other-title">Other projects</h3>
    <ul class="project-rows">
      <li v-for="project in others" :key="project.id" class="project-row" :class="state(project)">
        <div>
          <h4>{{ project.name }}</h4>
          <p>{{ project.description }}</p>
        </div>
        <ul class="stack" aria-label="Stack">
          <li v-for="item in project.stack" :key="item" :class="{ 'is-match': item === active }">{{ item }}</li>
        </ul>
      </li>
    </ul>
  </section>
</template>
