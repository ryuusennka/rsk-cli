<template>
  <div
    class="cute-404 flex min-h-screen flex-col items-center justify-center bg-sky-50 p-6 text-center font-sans dark:bg-neutral-950"
  >
    <!-- 背景装饰：漂浮的小星星 -->
    <div class="stars-container pointer-events-none absolute inset-0 overflow-hidden">
      <div v-for="i in 15" :key="i" class="star absolute opacity-20" :style="getStarStyle()">
        <svg class="h-4 w-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"
          />
        </svg>
      </div>
    </div>

    <!-- 核心区域 -->
    <div class="relative z-10 flex flex-col items-center">
      <!-- 可爱的小幽灵/云朵吉祥物 -->
      <div class="mascot-wrapper mb-8">
        <div class="mascot-animation relative h-48 w-48">
          <!-- 阴影 -->
          <div
            class="mascot-shadow absolute -bottom-4 left-1/2 h-4 w-24 -translate-x-1/2 rounded-full bg-blue-200/50 blur-md dark:bg-blue-900/30"
          ></div>

          <!-- 小幽灵主体 -->
          <svg
            class="mascot h-full w-full drop-shadow-xl"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M40 80C40 35.8172 75.8172 0 120 0C164.183 0 200 35.8172 200 80V160C200 171.046 191.046 180 180 180H60C48.9543 180 40 171.046 40 160V80Z"
              fill="white"
              class="dark:fill-neutral-800"
            />
            <path
              d="M40 160L53.3333 146.667L66.6667 160L80 146.667L93.3333 160L106.667 146.667L120 160L133.333 146.667L146.667 160L160 146.667L173.333 160L186.667 146.667L200 160"
              stroke="white"
              stroke-width="2"
              class="dark:stroke-neutral-800"
            />

            <!-- 眼睛 -->
            <circle cx="90" cy="80" r="8" fill="#1E293B" class="dark:fill-blue-400" />
            <circle cx="150" cy="80" r="8" fill="#1E293B" class="dark:fill-blue-400" />

            <!-- 脸颊 -->
            <circle cx="75" cy="100" r="6" fill="#FED7E2" opacity="0.8" />
            <circle cx="165" cy="100" r="6" fill="#FED7E2" opacity="0.8" />

            <!-- 嘴巴 -->
            <path
              d="M110 100C110 100 115 110 120 110C125 110 130 100 130 100"
              stroke="#1E293B"
              stroke-width="3"
              stroke-linecap="round"
              class="dark:stroke-blue-400"
            />
          </svg>
        </div>
      </div>

      <!-- 404 文本 -->
      <h1
        class="mb-2 text-9xl font-black tracking-tighter text-blue-500 drop-shadow-sm dark:text-blue-400"
      >
        404
      </h1>
      <h2 class="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-200">
        哎呀！页面好像迷路了...
      </h2>
      <p class="mb-10 max-w-md text-lg text-slate-500 dark:text-slate-400">
        我们没能找到你请求的页面，也许它正在宇宙的某个角落吃着棉花糖。
      </p>

      <!-- 操作按钮 -->
      <div class="flex flex-col gap-4 sm:flex-row">
        <button
          @click="goBack"
          class="group flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 font-bold text-blue-600 shadow-lg transition-all hover:bg-blue-50 active:scale-95 dark:bg-neutral-900 dark:text-blue-400 dark:hover:bg-neutral-800"
        >
          <svg
            class="h-5 w-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          回到刚才的地方
        </button>

        <button
          @click="router.push('/')"
          class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-blue-500 px-8 py-4 font-bold text-white shadow-lg transition-all hover:bg-blue-600 hover:shadow-blue-200 active:scale-95 dark:shadow-none dark:hover:bg-blue-700"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          返回首页
        </button>
      </div>
    </div>

    <!-- 底部装饰 -->
    <div class="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
      <svg
        class="relative block h-[150px] w-[calc(100%+1.3px)]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,105,119,101.46,174.45,84.14,229.89,66.82,263.39,67.23,321.39,56.44Z"
          fill="white"
          opacity="0.5"
          class="dark:fill-blue-900/10"
        ></path>
        <path
          d="M985.66,92.83c-78.99-20.83-161.88-61.83-241.82-78.63-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86-58,10.79-91.5,10.38-146.94,27.7s-116,20.86-174.45,11.66V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
          fill="white"
          class="dark:fill-neutral-900"
        ></path>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const getStarStyle = () => {
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
    transform: `scale(${0.5 + Math.random()})`,
  };
};

const goBack = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push("/");
  }
};
</script>

<style scoped>
.mascot-animation {
  animation: float 4s ease-in-out infinite;
}

.mascot-shadow {
  animation: shadow-scale 4s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes shadow-scale {
  0%,
  100% {
    transform: translateX(-50%) scale(1);
    opacity: 0.5;
  }
  50% {
    transform: translateX(-50%) scale(0.8);
    opacity: 0.2;
  }
}

.star {
  animation: twinkle infinite;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}
</style>
