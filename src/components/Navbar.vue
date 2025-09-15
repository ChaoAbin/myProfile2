<template>
  <nav class="navbar navbar-dark bg-dark navbar-expand-lg">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/">MyVueApp</RouterLink>

      <!-- 漢堡按鈕：僅在 < lg 出現 -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#mainMenu"
        aria-controls="mainMenu"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- 手機是 offcanvas；到 lg 以上自動變成「內嵌常駐」 -->
      <div
        class="offcanvas offcanvas-end offcanvas-lg"
        tabindex="-1"
        id="mainMenu"
        aria-labelledby="mainMenuLabel"
      >
        <div class="offcanvas-header border-bottom d-lg-none">
          <h5 class="offcanvas-title" id="mainMenuLabel">選單</h5>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>

        <div class="offcanvas-body">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <RouterLink class="nav-link" :class="{ active: isActive('/') }" to="/">Home</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" :class="{ active: isActive('/about') }" to="/about">About</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" :class="{ active: isActive('/projects') }" to="/projects">projects</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" :class="{ active: isActive('/experience') }" to="/experience">experience</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const isActive = (path) => route.path === path

// 導頁後在手機自動關閉 offcanvas
const closeOffcanvasOnNavigate = () => {
  const el = document.getElementById('mainMenu')
  const inst = el && window.bootstrap?.Offcanvas.getInstance(el)
  if (inst) inst.hide()
}
onMounted(() => router.afterEach(closeOffcanvasOnNavigate))
</script>

<style scoped>
/* 桌機時不需要 offcanvas 頁首那條：用 d-lg-none 隱藏了 */
.nav-link.active { font-weight: 600; }
</style>

<style lang="scss" scoped>
/* Mobile */
@media (max-width: 991.98px) {
  .offcanvas {
    background-color: gray;
  }
}

/* PC */
@media (min-width: 992px) {
  .offcanvas {
    background-color: gray;
  }
}
</style>
