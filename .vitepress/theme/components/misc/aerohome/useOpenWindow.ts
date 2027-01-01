import { nextTick } from "vue";
import { useDesktop, WindowId } from "./desktop";

/** Opens a window of the page, also one that was closed, and scrolls to it. */
export const useOpenWindow = () => {
  const { closed, minimized, isStartOpen } = useDesktop();

  return async (id: WindowId) => {
    closed.delete(id);
    minimized.delete(id);
    isStartOpen.value = false;
    await nextTick();
    const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: isReduced ? "auto" : "smooth" });
  };
};
