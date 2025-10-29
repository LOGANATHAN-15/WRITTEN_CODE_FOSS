<template>
  <div class="app">
    <h1>Vue.js Image Gallery</h1>
    <Gallery :images="imageList" />
  </div>
</template>

<script>
import Gallery from "./components/Gallery.vue";

export default {
  name: "App",
  components: { Gallery },
  
     data() {
  return {
    imageList: [
      { id: 1, src: "https://picsum.photos/id/1015/400/300", title: "Nature" },
      { id: 2, src: "https://picsum.photos/id/1025/400/300", title: "Dog" },
      { id: 3, src: "https://picsum.photos/id/1035/400/300", title: "Mountains" },
      { id: 4, src: "https://picsum.photos/id/1045/400/300", title: "River" },
      { id: 5, src: "https://picsum.photos/id/1055/400/300", title: "Sky" },
      { id: 6, src: "https://picsum.photos/id/1065/400/300", title: "Forest" },
      { id: 7, src: "https://picsum.photos/id/1075/400/300", title: "Beach" },
      { id: 8, src: "https://picsum.photos/id/1085/400/300", title: "Sunset" },
      // { id: 9, src: "https://picsum.photos/id/1095/400/300", title: "Bridge" },
      // { id: 10, src: "https://picsum.photos/id/1105/400/300", title: "City" },
      // { id: 11, src: "https://picsum.photos/id/1115/400/300", title: "Desert" },
      // { id: 12, src: "https://picsum.photos/id/1125/400/300", title: "Lake" },
      // { id: 13, src: "https://picsum.photos/id/1135/400/300", title: "Flowers" },
      // { id: 14, src: "https://picsum.photos/id/1145/400/300", title: "Snow" },
      // { id: 15, src: "https://picsum.photos/id/1155/400/300", title: "Waterfall" },
      // { id: 16, src: "https://picsum.photos/id/1165/400/300", title: "Castle" },
      // { id: 17, src: "https://picsum.photos/id/1175/400/300", title: "Temple" },
      // { id: 18, src: "https://picsum.photos/id/1185/400/300", title: "Bridge 2" },
      // { id: 19, src: "https://picsum.photos/id/1195/400/300", title: "Island" },
      // { id: 20, src: "https://picsum.photos/id/1205/400/300", title: "Boats" },
    ],
  };
}
}

    
</script>

<style>
.app {
  text-align: center;
  padding: 20px;
  font-family: Arial, sans-serif;
}
</style>
