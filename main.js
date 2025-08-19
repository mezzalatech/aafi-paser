document.addEventListener('DOMContentLoaded', () => {

    // --- SELEKSI SEMUA ELEMEN ---
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const filterLinks = document.querySelectorAll('.portfolio-nav a');
    const showMoreBtn = document.getElementById('show-more-btn');
    const showLessBtn = document.getElementById('show-less-btn');
    const portfolioNav = document.querySelector('.portfolio-nav');
    const itemsToShowInitially = 6;

    // Variabel untuk menyimpan state saat ini
    let currentFilter = 'all';
    let isExpanded = false;

    // --- FUNGSI UTAMA UNTUK MENG-UPDATE TAMPILAN GALERI ---
    function updateGallery() {
        let visibleItemCount = 0;

        // Loop melalui setiap item
        portfolioItems.forEach(item => {
            const itemCategory = item.dataset.category;
            const matchesFilter = currentFilter === 'all' || itemCategory === currentFilter;
            
            let withinLimit = true;
            // Terapkan batas 6 item HANYA jika galeri tidak expanded DAN filter adalah 'all'
            if (!isExpanded && currentFilter === 'all') {
                withinLimit = visibleItemCount < itemsToShowInitially;
            }

            if (matchesFilter && withinLimit) {
                item.style.display = '';
                setTimeout(() => { item.classList.remove('hide'); }, 10);
                visibleItemCount++;
            } else {
                item.classList.add('hide');
                setTimeout(() => { item.style.display = 'none'; }, 400);
            }
        });
        
        // --- LOGIKA BARU YANG DIPERBAIKI UNTUK MENGATUR TOMBOL ---
        const totalItems = portfolioItems.length;

        // Pertama, sembunyikan kedua tombol jika jumlah item total 6 atau kurang.
        if (totalItems <= itemsToShowInitially) {
            showMoreBtn.style.display = 'none';
            showLessBtn.style.display = 'none';
            return; // Hentikan fungsi di sini
        }

        // Jika filter BUKAN 'all', sembunyikan kedua tombol.
        if (currentFilter !== 'all') {
            showMoreBtn.style.display = 'none';
            showLessBtn.style.display = 'none';
        } else {
            // Jika filter adalah 'all', atur visibilitas berdasarkan isExpanded.
            if (isExpanded) {
                showMoreBtn.style.display = 'none';  // Sembunyikan Show More
                showLessBtn.style.display = 'block'; // Tampilkan Show Less
            } else {
                showMoreBtn.style.display = 'block'; // Tampilkan Show More
                showLessBtn.style.display = 'none';  // Sembunyikan Show Less
            }
        }
    }

    // --- EVENT LISTENER (TIDAK ADA PERUBAHAN) ---
    filterLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            currentFilter = this.dataset.filter;
            isExpanded = true;
            filterLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            updateGallery();
        });
    });

    showMoreBtn.addEventListener('click', () => {
        isExpanded = true;
        updateGallery();
    });
    
    showLessBtn.addEventListener('click', () => {
        isExpanded = false;
        updateGallery();
        portfolioNav.scrollIntoView({ behavior: 'smooth' });
    });
    
    // --- INISIALISASI ---
    updateGallery();
});

function onFormSubmit(e) {
    e.preventDefault()
    const email = $("#inp_email")
    const subject = $("#inp_subject")
    const message = $("#inp_message")

    if(!$(email).val()) {
        alert("Email diperlukan")
    } else if (!$(subject).val()) {
        alert("isi subject dong")
    } else if (!$(message).val()) {
        alert("mana pesannya")
    }    else {
            alert("Form Submitted")
            $(email).val("")
            $(subject).val("")
            $(message).val("")
    }
    
}