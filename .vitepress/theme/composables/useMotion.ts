import { useResizeObserver } from "@vueuse/core";
import {
  transform,
  Transition,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  Variant,
} from "motion-v";
import { ref, Ref, watch } from "vue";

interface ScrollProgressOptions {
  /** Reference to the element that will be used to calculate the scroll progress. */
  element: Ref<HTMLElement | null>;
  /** Value between 0 and 1 that determines the start offset from the top. This is relative size of the viewport. Useful for triggering the end of the animation before the element leaves viewport. */
  startOffset?: number;
  /** Value between 0 and 1 that determines the ending offset from the bottom. This is relative size of the viewport. Useful for triggering the end of the animation before the element leaves viewport. */
  endOffset?: number;
}

export const useScrollProgress = ({
  element,
  startOffset = 0,
  endOffset = 0,
}: ScrollProgressOptions) => {
  const scrollProgress = useMotionValue(0);
  const scrollProgressRef = ref(0);
  const { scrollY } = useScroll();

  const computeBounds = () => {
    const { height } = element.value?.getBoundingClientRect() ?? { height: 0 };
    const top = element.value?.offsetTop ?? 0;
    const vh = window.innerHeight;
    const start = top - vh * startOffset;
    const end = top + height - vh * endOffset;
    return { start, end };
  };

  const setProgress = (value: number) => {
    scrollProgress.set(value);
    scrollProgressRef.value = value;
  };

  useMotionValueEvent(scrollY, "change", (value) => {
    const { start, end } = computeBounds();
    setProgress(transform(value, [start, end], [0, 1]));
  });

  useResizeObserver(element, () => {
    const { start, end } = computeBounds();
    const currentScroll = scrollY.get();
    const inView = currentScroll >= start && currentScroll <= end;
    if (inView) {
      setProgress(transform(currentScroll, [start, end], [0, 1]));
    } else {
      setProgress(currentScroll < start ? 0 : 1);
    }
  });

  return { scrollProgress, scrollProgressRef };
};

/** Turns true when the section scrolls in, and stays true, so its entrance plays once. */
export const useSectionInView = (element: Ref<HTMLElement>) => {
  const { scrollProgressRef } = useScrollProgress({
    element,
    startOffset: 0.5,
  });
  const isShown = ref(false);
  const stop = watch(scrollProgressRef, (progress) => {
    if (progress <= 0) return;
    isShown.value = true;
    stop();
  });
  return isShown;
};

export type Variants = Record<string, Variant>;

export const useHeadlineVariants = (transition: Transition = {}): Variants => {
  return {
    initial: {
      opacity: 0,
      scale: 1.1,
      filter: "blur(4px)",
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.4, ...transition },
    },
  };
};
