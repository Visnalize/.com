import { inject, InjectionKey, Ref, ref } from "vue";

/** How far the pinned track is through its scroll, from 0 to 1, and whether it has room to pin. */
export interface PinnedScroll {
  progress: Ref<number>;
  isPinning: Ref<boolean>;
}

export const PINNED_SCROLL: InjectionKey<PinnedScroll> = Symbol("aerohome-pinned-scroll");

export const useSceneProgress = () => inject(PINNED_SCROLL)?.progress ?? ref(1);

/** Progress of one part of a scene, which plays between `from` and `to`. */
export const getPart = (progress: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (progress - from) / (to - from)));
