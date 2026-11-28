import { create } from "zustand";

let toastTimer = null;

export const useUI = create((set) => ({
  view: { name: "home", id: null },
  stack: [],
  query: "",
  toastMsg: null,
  connOpen: false,
  setConn: (connOpen) => set({ connOpen }),

  go: (name, id = null) =>
    set((s) => ({ view: { name, id }, stack: [...s.stack, s.view].slice(-30) })),
  back: () =>
    set((s) => {
      const stack = [...s.stack];
      const view = stack.pop() || { name: "home", id: null };
      return { view, stack };
    }),
  setQuery: (query) => set({ query }),
  toast: (m) => {
    set({ toastMsg: { m, k: Date.now() } });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => set({ toastMsg: null }), 2200);
  },
}));
