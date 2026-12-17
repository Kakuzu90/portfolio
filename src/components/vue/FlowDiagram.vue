<script setup>
import { computed, onMounted, ref, useId } from 'vue'

const props = defineProps({
  steps: { type: Array, required: true },
  label: { type: String, default: 'Workflow' },
})

const hydrated = ref(false)
const selected = ref(-1)
const noteId = useId()
const note = computed(() => props.steps[selected.value]?.note ?? '')

onMounted(() => { hydrated.value = true })

function number(index) {
  return String(index + 1).padStart(2, '0')
}

function onKeydown(event, index) {
  const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  if (!(event.key in keys)) return
  event.preventDefault()
  const next = (index + keys[event.key] + props.steps.length) % props.steps.length
  selected.value = next
  event.currentTarget.parentElement?.parentElement
    ?.querySelectorAll('.flow__step')[next]?.focus()
}
</script>

<template>
  <div class="flow">
    <p class="flow__label">{{ label }}<template v-if="hydrated"> · select a step</template></p>

    <template v-if="hydrated">
      <ol class="flow__steps" :aria-label="`${label} steps`">
        <template v-for="(step, index) in steps" :key="step.label">
          <li v-if="index" class="flow__arrow" aria-hidden="true">→</li>
          <li>
            <button
              class="flow__step"
              type="button"
              :aria-pressed="selected === index"
              :aria-controls="noteId"
              @click="selected = selected === index ? -1 : index"
              @keydown="onKeydown($event, index)"
            >
              <span class="flow__num">{{ number(index) }}</span>{{ step.label }}
            </button>
          </li>
        </template>
      </ol>
      <p :id="noteId" class="flow__note" :class="{ 'flow__note--hint': !note }" aria-live="polite">
        {{ note || 'Select a step to see what was built there.' }}
      </p>
      <ol class="flow__list flow-print">
        <li v-for="step in steps" :key="step.label"><span><strong>{{ step.label }}.</strong> {{ step.note }}</span></li>
      </ol>
    </template>

    <ol v-else class="flow__list">
      <li v-for="step in steps" :key="step.label"><span><strong>{{ step.label }}.</strong> {{ step.note }}</span></li>
    </ol>
  </div>
</template>
