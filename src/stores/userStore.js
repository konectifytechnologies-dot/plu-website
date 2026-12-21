import { proxy } from "valtio";

export const userStore = proxy({
  user: null,
  account: null,

  setAccountId(id) {
    userStore.account = id;
  },
});