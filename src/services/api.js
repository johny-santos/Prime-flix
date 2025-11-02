import axios from "axios";
// Base da URL:  https://api.themoviedb.org/3/
// URL DA API:  movie/now_playing?api_key=89b15a1b279fe73177a759b1c5d54867&language=pt-BR

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/'

});

export default api;
