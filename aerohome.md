---
layout: page
sidebar: false
title: Aero Home - The classic glass desktop for Android
description: Aero Home turns your Android home screen into a classic glass desktop, with a Start menu, taskbar, File Explorer and windows you can move. Free, with no ads.
image: /assets/aerohome-og.png
pageClass: aerohome
head:
  - - link
    - rel: preload
      href: /assets/fonts/selawik-light.woff2
      as: font
      type: font/woff2
      crossorigin: anonymous
---

<script setup lang="ts">
import IndexPage from '@components/misc/aerohome/index/IndexPage.vue';
</script>

<IndexPage />

<style>
.aerohome .VPLocalNav,
.aerohome .VPSkipLink {
  display: none;
}
</style>
