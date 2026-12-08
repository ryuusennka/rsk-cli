import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    access_token: "",
    refresh_token: "",
    userInfo: null,
    isLoggedIn: false,
    aiChatSessionId: "",
  }),
  getters: {},
  actions: {
    logout() {
      this.access_token = "";
      this.refresh_token = "";
      this.userInfo = null;
      this.isLoggedIn = false;
      this.aiChatSessionId = "";
    },
  },
  persist: true,
});
