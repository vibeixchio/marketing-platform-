import { create } from "zustand";

interface CmdkState {
  open: boolean;
  setOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
}

export const useCmdkStore = create<CmdkState>((set) => ({
  open: false,
  setOpen: (open) => set((state) => ({ open: typeof open === "function" ? open(state.open) : open })),
}));
