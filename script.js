// Data Owner (Nomor WA)
    const ownerName = "M Andika Rustiwa";
    const ownerContact = "628981920277";

    // --- Data Produk ---
    const products = [
        {
            name: "CAPCUT PRO",
            subtitle: "(Editing Video Profesional)",
            details: [
                { type: "Sharing (3 User)", duration: "1 Bulan", price: "Rp15.000", notes: "Full Garansi (Fullgar)" },
                { type: "Private", duration: "7 Hari", price: "Rp12.000", notes: "Garansi 7 Hari" },
                { type: "Private", duration: "1 Bulan", price: "Rp18.000", notes: "Garansi 7 Hari" },
                { type: "Private", duration: "1 Bulan", price: "Rp30.000", notes: "FULL GARANSI" },
            ]
        },
        {
            name: "NETFLIX PREMIUM",
            subtitle: "(Streaming Tanpa Batas)",
            details: [
                { type: "1 Profile 1 User (1p1u)", duration: "7 Hari", price: "Rp20.000", notes: "Max 1 device" },
                { type: "1 Profile 1 User (1p1u)", duration: "1 Bulan", price: "Rp29.000", notes: "Max 1 device" },
                { type: "1 Profile 2 User (1p2u)", duration: "1 Bulan", price: "Rp25.000", notes: "Max 1 device" },
                { type: "Semi Private", duration: "1 Bulan", price: "Rp40.000", notes: "Max 2 device" },
                { type: "PRIVATE (Premium)", duration: "", price: "Rp225.000", notes: "Max 10 device, Fixing Max 3-7 Days" },
                { type: "PRIVATE (Standar)", duration: "", price: "Rp85.000", notes: "Max 10 device, Fixing Max 3-7 Days" },
            ]
        },
        {
            name: "IQIYI PREMIUM",
            subtitle: "(Drama & Film Asia Terbaik)",
            details: [
                { type: "Sharing (Plan Premium)", duration: "1 Bulan", price: "Rp16.000", notes: "Garansi sesuai SnK" },
                { type: "Sharing (AntiLimit Premium)", duration: "1 Bulan", price: "Rp26.000", notes: "Garansi sesuai SnK" },
                { type: "Sharing (Plan Standar)", duration: "1 Tahun", price: "Rp29.000", notes: "Garansi sesuai SnK" },
                { type: "Private (Plan Standar)", duration: "1 Bulan", price: "Rp40.000", notes: "Garansi sesuai SnK" },
            ]
        },
        {
            name: "AI & STORAGE",
            subtitle: "(Gemini PRO & Google Drive 2TB)",
            details: [
                { type: "Private via Invite", duration: "1 Tahun", price: "Rp20.000", notes: "Storage Gmail 2TB. Garansi 1 bulan backfree" },
                { type: "Via Email Sendiri", duration: "12 Bulan", price: "Rp40.000", notes: "Harus dicek dulu. Garansi 1 bulan backfree" },
                { type: "Akun dari Admin", duration: "15 Bulan", price: "Rp37.000", notes: "Private. Garansi 1 bulan backfree" },
            ]
        }
    ];

    // --- Fungsi Rendering JavaScript untuk Kartu ---

    function renderProducts() {
        const productListElement = document.getElementById("product-list");
        let htmlContent = '';

        products.forEach(product => {
            let listItems = '';
            product.details.forEach(detail => {
                const durationDisplay = detail.duration ? ` (${detail.duration})` : '';
                // Nama produk lengkap yang akan dikirim via WA
                const fullProductName = `${product.name} - ${detail.type}${durationDisplay} - ${detail.price}`;
                
                // Membuat pesan WA yang otomatis terisi (dengan encoding URL)
                const waMessage = encodeURIComponent(`Halo M. Andika Rustiwa, saya mau order produk: ${fullProductName}. Apakah stok tersedia?`);
                const waLink = `https://wa.me/${ownerContact}?text=${waMessage}`;

                listItems += `
                    <li>
                        <div class="card-type">${detail.type}${durationDisplay}</div>
                        <div class="card-note">${detail.notes}</div>
                        <div class="card-price-row">
                            <span class="card-price">${detail.price}</span>
                            <a href="${wa// Data Owner (Nomor WA)
    const ownerName = "M Andika Rustiwa";
    const ownerContact = "628981920277";

    // --- Data Produk ---
    const products = [
        {
            name: "CAPCUT PRO",
            subtitle: "(Editing Video Profesional)",
            details: [
                { type: "Sharing (3 User)", duration: "1 Bulan", price: "Rp15.000", notes: "Full Garansi (Fullgar)" },
                { type: "Private", duration: "7 Hari", price: "Rp12.000", notes: "Garansi 7 Hari" },
                { type: "Private", duration: "1 Bulan", price: "Rp18.000", notes: "Garansi 7 Hari" },
                { type: "Private", duration: "1 Bulan", price: "Rp30.000", notes: "FULL GARANSI" },
            ]
        },
        {
            name: "NETFLIX PREMIUM",
            subtitle: "(Streaming Tanpa Batas)",
            details: [
                { type: "1 Profile 1 User (1p1u)", duration: "7 Hari", price: "Rp20.000", notes: "Max 1 device" },
                { type: "1 Profile 1 User (1p1u)", duration: "1 Bulan", price: "Rp29.000", notes: "Max 1 device" },
                { type: "1 Profile 2 User (1p2u)", duration: "1 Bulan", price: "Rp25.000", notes: "Max 1 device" },
                { type: "Semi Private", duration: "1 Bulan", price: "Rp40.000", notes: "Max 2 device" },
                { type: "PRIVATE (Premium)", duration: "", price: "Rp225.000", notes: "Max 10 device, Fixing Max 3-7 Days" },
                { type: "PRIVATE (Standar)", duration: "", price: "Rp85.000", notes: "Max 10 device, Fixing Max 3-7 Days" },
            ]
        },
        {
            name: "IQIYI PREMIUM",
            subtitle: "(Drama & Film Asia Terbaik)",
            details: [
                { type: "Sharing (Plan Premium)", duration: "1 Bulan", price: "Rp16.000", notes: "Garansi sesuai SnK" },
                { type: "Sharing (AntiLimit Premium)", duration: "1 Bulan", price: "Rp26.000", notes: "Garansi sesuai SnK" },
                { type: "Sharing (Plan Standar)", duration: "1 Tahun", price: "Rp29.000", notes: "Garansi sesuai SnK" },
                { type: "Private (Plan Standar)", duration: "1 Bulan", price: "Rp40.000", notes: "Garansi sesuai SnK" },
            ]
        },
        {
            name: "AI & STORAGE",
            subtitle: "(Gemini PRO & Google Drive 2TB)",
            details: [
                { type: "Private via Invite", duration: "1 Tahun", price: "Rp20.000", notes: "Storage Gmail 2TB. Garansi 1 bulan backfree" },
                { type: "Via Email Sendiri", duration: "12 Bulan", price: "Rp40.000", notes: "Harus dicek dulu. Garansi 1 bulan backfree" },
                { type: "Akun dari Admin", duration: "15 Bulan", price: "Rp37.000", notes: "Private. Garansi 1 bulan backfree" },
            ]
        }
    ];

    // --- Fungsi Rendering JavaScript untuk Kartu ---

    function renderProducts() {
        const productListElement = document.getElementById("product-list");
        let htmlContent = '';

        products.forEach(product => {
            let listItems = '';
            product.details.forEach(detail => {
                const durationDisplay = detail.duration ? ` (${detail.duration})` : '';
                // Nama produk lengkap yang akan dikirim via WA
                const fullProductName = `${product.name} - ${detail.type}${durationDisplay} - ${detail.price}`;
                
                // Membuat pesan WA yang otomatis terisi (dengan encoding URL)
                const waMessage = encodeURIComponent(`Halo M. Andika Rustiwa, saya mau order produk: ${fullProductName}. Apakah stok tersedia?`);
                const waLink = `https://wa.me/${ownerContact}?text=${waMessage}`;

                listItems += `
                    <li>
                        <div class="card-type">${detail.type}${durationDisplay}</div>
                        <div class="card-note">${detail.notes}</div>
                        <div class="card-price-row">
                            <span class="card-price">${detail.price}</span>
                            <a href="${wa        if (data.length === 0) {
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
