<template>
  <div ref="reactRoot"></div>
</template>

<script setup>
import { onMounted, ref, onBeforeUnmount } from 'vue'
import React from 'react'
import ReactDOM from 'react-dom/client'
import ReactApp from '../react/ReactApp.jsx'

const reactRoot = ref(null)
let root = null

onMounted(() => {
  if (reactRoot.value) {
    root = ReactDOM.createRoot(reactRoot.value)
    root.render(React.createElement(ReactApp))
  }
})

onBeforeUnmount(() => {
  if (root) root.unmount()
})
</script>
