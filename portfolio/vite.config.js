import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

<<<<<<< HEAD
export default defineConfig({
  plugins: [react()],
  base: "",  // repo name here
});
=======
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    port : 1080
  }
})
>>>>>>> af34b9c (seventh commit)
