<script setup lang="ts">
import { useTripDetails } from '@/functions/loaders'
import DetailView from '@/components/DetailView.vue'
import SGHeader from '@/components/SGHeader.vue'
import SGGallery from '@/components/SGGallery.vue'
import SGText from '@/components/SGText.vue'
const { data: geom } = useTripDetails()
</script>

<template>
  <DetailView>
    <!-- sg:b_mw7kln #9ca99a -->
    <SGHeader>First Post</SGHeader>
    <!-- sg:b_timrl7 #ad97fa -->
    <SGText>
      <p>Words here.</p>
    </SGText>
    <!-- sg:b_10gpb3 #ed0332 -->
    <SGGallery :list="['20260709_135416_dithered.png']" />
  </DetailView>
</template>
