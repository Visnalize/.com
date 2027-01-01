import { useNavbarVisibility } from "@composables/useNavbar";
import { useEventListener } from "@vueuse/core";
import { onMounted, Ref, ref } from "vue";

/** Ignores tiny scroll moves, like the bounce of a touch screen. */
const MIN_MOVE = 6;

/** Hides the site's navbar while the visitor scrolls down between the end of `intro` and the end of `page`. */
export const useNavbarOnScroll = (
  intro: Ref<HTMLElement | null>,
  page: Ref<HTMLElement | null>,
) => {
  const isHidden = ref(false);
  let lastY = 0;

  useEventListener(
    "scroll",
    () => {
      if (!intro.value || !page.value) return;
      const isPastPage = page.value.getBoundingClientRect().bottom <= window.innerHeight;
      const move = window.scrollY - lastY;
      if (Math.abs(move) < MIN_MOVE && !isPastPage) return;
      lastY = window.scrollY;
      const isPastIntro = intro.value.getBoundingClientRect().bottom <= 0;
      isHidden.value = move > 0 && isPastIntro && !isPastPage;
    },
    { passive: true },
  );
  onMounted(() => (lastY = window.scrollY));

  useNavbarVisibility([isHidden]);
};
