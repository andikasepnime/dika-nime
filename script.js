document.addEventListener('DOMContentLoaded', function() {
    console.log("AnimeStream Gold Edition Script Loaded.");

    // --- Data Simulasi Anime & Video ---
    // PENTING: Ganti link video di sini dengan file MP4/M3U8 Anda sendiri!
    const animeData = [
        { 
            id: 1, 
            title: "Jujutsu Kaisen Season 2 - Episode 1 (Hidden Inventory)", 
            rating: 9.0, 
            episodes: 1, 
            genre: "Supernatural, Action", 
            description: "Go.jo dan Get.o dalam misi penting yang mengubah masa depan dunia Jujutsu Kaisen, awal dari arc yang legendaris.",
            img: "https://via.placeholder.com/120x100?text=JJK+S2",
            video_url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_10mb.mp4" 
        },
        { 
            id: 2, 
            title: "Frieren: Beyond Journey's End - Episode 1", 
            rating: 9.3, 
            episodes: 1, 
            genre: "Fantasy, Slice of Life", 
            description: "Elf penyihir Frieren memulai perjalanan baru setelah kematian pahlawannya, mempelajari arti dari hidup manusia.",
            img: "https://via.placeholder.com/120x100?text=Frieren",
            video_url: "https://www.w3schools.com/html/mov_bbb.mp4" 
        },
        { 
            id: 3, 
            title: "One Piece - Episode 1125 (Wano Arc)", 
            rating: 9.1, 
            episodes: 1125, 
            genre: "Adventure, Shounen", 
            description: "Pertarungan epik di Wano mencapai klimaksnya! Luffy menunjukkan kekuatan barunya melawan Kaido.",
            img: "https://via.placeholder.com/120x100?text=OP+Wano",
            video_url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_10mb.mp4" 
        },
        { 
            id: 4, 
            title: "Chainsaw Man - Episode 1 (Pilot)", 
            rating: 8.7, 
            episodes: 1, 
            genre: "Dark Fantasy, Horror", 
            description: "Denji dan Pochita memulai hidup baru sebagai pemburu iblis setelah tragedi yang brutal dan berdarah.",
            img: "https://via.placeholder.com/120x100?text=CSM+Pilot",
            video_url: "https://www.w3schools.com/html/movie.mp4" 
        },
        { 
            id: 5, 
            title: "Spy x Family Season 2 - Episode 1", 
            rating: 8.5, 
            episodes: 1, 
            genre: "Comedy, Action, Slice of Life", 
            description: "Keluarga Forger kembali dengan misi baru yang lucu dan menegangkan. Anya harus berjuang di sekolah elit.",
            img: "https://via.placeholder.com/120x100?text=SxK+S2",
            video_url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_10mb.mp4" 
        },
        { 
            id: 6, 
            title: "Solo Leveling - Episode 1 (The Gate)", 
            rating: 9.1, 
            episodes: 1, 
            genre: "Fantasy, Action", 
            description: "Sung Jinwoo, Hunter terlemah di dunia, menghadapi tantangan yang mengubah hidupnya di Double Dungeon.",
            img: "https://via.placeholder.com/120x100?text=SL+EP1",
            video_url: "https://www.w3schools.com/html/mov_bbb.mp4" 
        }
    ];

    // --- DOM Elements ---
    const animeGridContainer = document.getElementById('anime-grid-container');
    const mainVideoPlayer = document.getElementById('main-video-player');
    const playerTitle = document.getElementById('player-title');
    const playerRating = document.getElementById('player-rating');
    const playerGenre = document.getElementById('player-genre');
    const playerEpisode = document.getElementById('player-episode');
    const playerDescription = document.getElementById('player-description');
    const searchInput = document.getElementById('search-input');


    // --- Fungsi Pembantu: Membuat HTML Card ---
    function createAnimeCard(anime) {
        return `
            <div class="anime-card" 
                 data-id="${anime.id}"
                 data-title="${anime.title}" 
                 data-video-url="${anime.video_url}">
                <div class="anime-card-image">
                    <img src="${anime.img}" alt="Poster ${anime.title}">
                </div>
                <div class="anime-info">
                    <h3>${anime.title}</h3>
                    <div class="card-meta">
                        <span class="gold-text"><i class="fas fa-star"></i> ${anime.rating}</span>
                        <span>| ${anime.genre}</span>
                        <span>| Ep. ${anime.episodes}</span>
                    </div>
                </div>
            </div>
        `;
    }

    // --- Fungsi Streaming: Mengatur Player Utama ---
    function setupStreaming(anime) {
        // Update Metadata
        playerTitle.textContent = anime.title;
        playerRating.innerHTML = `<i class="fas fa-star gold-text"></i> ${anime.rating}`;
        playerGenre.textContent = anime.genre;
        playerEpisode.textContent = `Ep. ${anime.episodes}`;
        playerDescription.textContent = anime.description;
        
        // Update Player Source
        mainVideoPlayer.src = anime.video_url;
        mainVideoPlayer.poster = anime.img; // Gunakan gambar card sebagai poster
        mainVideoPlayer.load(); 
        mainVideoPlayer.play().catch(error => {
            console.warn('Autoplay diblokir, silakan klik play manual.', error);
        });
        
        // Scroll ke player utama (pengalaman pengguna lebih baik)
        document.getElementById('hero-player-section').scrollIntoView({ behavior: 'smooth' });
    }

    // --- Fungsi Interaksi: Menambahkan Event Listener ---
    function addCardEventListeners() {
        document.querySelectorAll('.anime-card').forEach(card => {
            card.addEventListener('click', function() {
                const animeId = parseInt(this.getAttribute('data-id'));
                // Mengambil data lengkap berdasarkan ID
                const selectedAnime = animeData.find(a => a.id === animeId); 
                
                if (selectedAnime) {
                    setupStreaming(selectedAnime);
                }
            });
        });
    }

    // --- Fungsi Rendering Utama ---
    function renderAnimeList(data) {
        if (!animeGridContainer) return;

        animeGridContainer.innerHTML = ''; 
        
        if (data.length === 0) {
             animeGridContainer.innerHTML = `<p style="text-align:center; width:100%; color:#FFD700; font-size:1.2em;">Anime tidak ditemukan. Coba kata kunci lain.</p>`;
             return;
        }

        const cardsHTML = data.map(createAnimeCard).join('');
        animeGridContainer.innerHTML = cardsHTML;
        addCardEventListeners();
    }
    
    // --- Fungsionalitas Pencarian ---
    searchInput.addEventListener('keyup', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        const filteredData = animeData.filter(anime => 
            anime.title.toLowerCase().includes(searchTerm) || anime.genre.toLowerCase().includes(searchTerm)
        );

        renderAnimeList(filteredData);
    });

    // Inisialisasi: Render semua data saat loading dan putar anime pertama
    renderAnimeList(animeData);

    if (animeData.length > 0) {
        setupStreaming(animeData[0]);
    }
});