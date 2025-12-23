const API_BASE_URL = 'https://itunes.apple.com/search';

document.addEventListener("DOMContentLoaded", () => {
    const musicInput = document.getElementById("musicInput");
    const searchBtn = document.getElementById("searchBtn");
    const musicResults = document.getElementById("musicResults");
    const loading = document.getElementById("loading");
    const errorMessage = document.getElementById("errorMessage");

        // تابع برای نمایش پیام خطا
        function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = "block";
        setTimeout(() => {
            errorMessage.style.display = "none";
        }, 5000);
    }

    // function for clearing error message
    function clearError() {
        errorMessage.style.display = "none";
    }

    // function for showing loading
    function showLoading() {
        loading.style.display = "block";
        musicResults.innerHTML = "";
    }

    // function for hiding loading
    function hideLoading() {
        loading.style.display = "none";
    }

    // function for searching music
    async function searchMusic(query) {
        if (!query.trim()) {
            showError("لطفاً نام آهنگ، هنرمند یا آلبوم را وارد کنید");
            return;
        }

        try {
            showLoading();
            clearError();

            const response = await fetch(
                `${API_BASE_URL}?term=${encodeURIComponent(query)}&media=music&limit=100`
            );
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();

            hideLoading();

            if (data.results && data.results.length > 0) {
                displayMusic(data.results, true);
            } else {
                showError("نتیجه‌ای یافت نشد. لطفاً نام دیگری را امتحان کنید.");
                musicResults.innerHTML = "";
            }
        } catch (error) {
            hideLoading();
            showError("خطا در اتصال به API. لطفاً اتصال اینترنت خود را بررسی کنید.");
            console.error("Error:", error);
        }
    }

    // function for automatically loading 100 random music
    async function loadRandomMusic() {
        try {
            showLoading();
            clearError();

            // list of keywords for searching different music
            const searchKeywords = [
                'pop', 'rock', 'jazz', 'classical', 'hip hop', 'country', 
                'electronic', 'blues', 'reggae', 'metal', 'folk', 'r&b',
                'edm', 'indie', 'alternative', 'rap', 'soul', 'latin',
                'taylor swift', 'the beatles', 'queen', 'michael jackson', 'adele',
                'coldplay', 'eminem', 'beyonce', 'drake', 'ariana grande'
            ];

            const allTracks = [];
            const uniqueTracks = new Set();

            // searching with different keywords
            for (const keyword of searchKeywords) {
                if (allTracks.length >= 100) break;

                try {
                    const response = await fetch(
                        `${API_BASE_URL}?term=${encodeURIComponent(keyword)}&media=music&limit=20`
                    );
                    
                    if (!response.ok) continue;
                    
                    const data = await response.json();

                    if (data.results && data.results.length > 0) {
                        for (const track of data.results) {
                            const trackId = track.trackId || track.collectionId;
                            if (!uniqueTracks.has(trackId) && allTracks.length < 100) {
                                uniqueTracks.add(trackId);
                                allTracks.push(track);
                            }
                        }
                    }

                    // short delay to prevent rate limiting
                    await new Promise(resolve => setTimeout(resolve, 200));
                } catch (error) {
                    console.error(`Error searching for ${keyword}:`, error);
                }
            }

            hideLoading();

            if (allTracks.length > 0) {
                // shuffling the order of music
                const shuffled = allTracks.sort(() => Math.random() - 0.5);
                displayMusic(shuffled.slice(0, 100));
            } else {
                showError("نتوانستیم آهنگی پیدا کنیم");
            }
        } catch (error) {
            hideLoading();
            showError("خطا در بارگذاری آهنگ‌ها. لطفاً کنسول مرورگر را بررسی کنید.");
            console.error("Error loading random music:", error);
        }
    }

    // function for displaying the list of music
    function displayMusic(tracks, clearFirst = true) {
        if (clearFirst) {
            musicResults.innerHTML = "";
        }

        tracks.forEach(track => {
            const trackCard = document.createElement("div");
            trackCard.className = "music-card";

            const artwork = track.artworkUrl100 
                ? track.artworkUrl100.replace('100x100', '300x300')
                : '';

            const poster = artwork 
                ? `<img src="${artwork}" alt="${track.trackName || track.collectionName}" class="music-artwork">`
                : `<div class="no-artwork">بدون تصویر</div>`;

            trackCard.innerHTML = `
                <div class="music-artwork-container">
                    ${poster}
                </div>
                <div class="music-info">
                    <h3 class="music-title">${track.trackName || track.collectionName || 'نامشخص'}</h3>
                    <p class="music-artist">🎤 هنرمند: ${track.artistName || 'نامشخص'}</p>
                    <p class="music-album">💿 آلبوم: ${track.collectionName || 'نامشخص'}</p>
                    <p class="music-year">📅 سال: ${new Date(track.releaseDate).getFullYear() || 'نامشخص'}</p>
                    ${track.previewUrl ? `<audio controls class="music-preview">
                        <source src="${track.previewUrl}" type="audio/mpeg">
                        مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
                    </audio>` : ''}
                    ${track.trackViewUrl ? `<a href="${track.trackViewUrl}" target="_blank" class="details-btn">مشاهده در iTunes</a>` : ''}
                </div>
            `;

            musicResults.appendChild(trackCard);
        });
    }

    // Event Listeners
    searchBtn.addEventListener("click", () => {
        searchMusic(musicInput.value);
    });

    musicInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            searchMusic(musicInput.value);
        }
    });

    // automatically loading random music when the page is loaded
    loadRandomMusic();
});

