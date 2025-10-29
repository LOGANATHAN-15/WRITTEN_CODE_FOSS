<template>
  <div>
    <input 
      v-model="searchQuery" 
      placeholder="Search images..." 
      class="search-box"
    />
    
    <div class="gallery">
      <ImageCard 
        v-for="img in filteredImages" 
        :key="img.id" 
        :image="img" 
        @imageClick="handleImageClick"
      />
    </div>

    <div v-if="selectedImage" class="modal" @click="selectedImage=null">
      <img :src="selectedImage.src" :alt="selectedImage.title" />
    </div>
  </div>
</template>

<script>
import ImageCard from "./ImageCard.vue";

export default {
  name: "Gallery",
  components: { ImageCard },
  props: ["images"],
  data() {
    return {
      searchQuery: "",
      selectedImage: null,
    };
  },
  computed: {
    filteredImages() {
      return this.images.filter(img =>
        img.title.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
  },
  methods: {
    handleImageClick(image) {
      this.selectedImage = image;
    },
  },
};
</script>

<style>
.search-box {
  padding: 8px;
  margin-bottom: 15px;
  width: 60%;
  font-size: 16px;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 15px;
}

.modal {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0,0,0,0.8);
}
.modal img {
  max-width: 80%;
  border-radius: 10px;
}
</style>
