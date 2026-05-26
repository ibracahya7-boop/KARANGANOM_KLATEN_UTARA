document.addEventListener("DOMContentLoaded", () => {
  // ======================
  // 1. PRELOADER
  // ======================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => preloader.remove(), 500);
    }, 800);
  }

  // ======================
  // 3. MOBILE MENU & STICKY NAV
  // ======================
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-links");
  const nav = document.querySelector(".navbar");

  menuToggle?.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // ======================
  // 4. BACK TO TOP BUTTON
  // ======================
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) backToTop?.classList.remove("hidden");
    else backToTop?.classList.add("hidden");
  });
  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ======================
  // 5. TOAST NOTIFICATION
  // ======================
  window.showToast = function(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}" style="color: ${type === 'success' ? '#22c55e' : '#3b82f6'}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  // ======================
  // 6. EVENT DOWNLOAD INSTAN (BLOB METHOD)
  // ======================
  const downloadBtns = document.querySelectorAll(".btn-download");
  
  if (downloadBtns.length > 0) {
    downloadBtns.forEach(btn => {
      btn.addEventListener("click", async function(e) {
        e.preventDefault();
        
        const fileUrl = this.getAttribute('data-file');
        const fileName = this.getAttribute('data-filename') || 'file_unduhan';
        
        if (!fileUrl || fileUrl === '#' || fileUrl === '') {
          alert("Maaf, file dokumen belum tersedia.");
          return;
        }

        if (typeof window.showToast === 'function') {
          window.showToast(`Menyiapkan unduhan ${fileName}...`, 'info');
        }

        const originalText = this.innerHTML;
        this.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Mengunduh...`;
        this.style.pointerEvents = 'none';

        try {
          const response = await fetch(fileUrl);
          if (!response.ok) throw new Error("Gagal mengambil file");
          
          const blob = await response.blob();
          const blobUrl = window.URL.createObjectURL(blob);
          
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          window.URL.revokeObjectURL(blobUrl);

          if (typeof window.showToast === 'function') {
            window.showToast(`Berhasil mengunduh dokumen!`, 'success');
          }
        } catch (error) {
          console.error("Gagal mengunduh dengan Blob, mencoba fallback:", error);
          const fallbackLink = document.createElement('a');
          fallbackLink.href = fileUrl;
          fallbackLink.download = fileName;
          fallbackLink.target = '_blank';
          document.body.appendChild(fallbackLink);
          fallbackLink.click();
          document.body.removeChild(fallbackLink);
        } finally {
          this.innerHTML = originalText;
          this.style.pointerEvents = 'auto';
        }
      });
    });
  }

  // ======================
  // 7. DYNAMIC IMAGE LOADER
  // ======================
  const dynamicAssetsContainer = document.getElementById('dynamic-assets');
  if (dynamicAssetsContainer) {
    // Pastikan path folder sesuai (misal 'asset/' atau 'assets/')
    const assetImages = ['hero.jpg', 'layanan1.jpg', 'layanan2.jpg']; 
    
    assetImages.forEach(img => {
      const imgElement = document.createElement('img');
      imgElement.src = `asset/${img}`;
      imgElement.alt = "Asset Kelurahan";
      imgElement.style.width = "100%";
      imgElement.style.height = "150px";
      imgElement.style.objectFit = "cover";
      imgElement.style.borderRadius = "0.75rem";
      imgElement.className = "hover-lift";
      imgElement.onerror = () => { imgElement.style.display = 'none'; };
      dynamicAssetsContainer.appendChild(imgElement);
    });
  }

  // ======================
  // 8. FAQ ACCORDION
  // ======================
  const faqBtns = document.querySelectorAll('.faq-btn');
  faqBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('i');
      content.classList.toggle('show');
      icon.classList.toggle('fa-chevron-down');
      icon.classList.toggle('fa-chevron-up');
    });
  });

  // ======================
  // 9. FITUR PENCARIAN LAYANAN
  // ======================
  const searchInput = document.getElementById('searchInput');
  const noResultsMsg = document.getElementById('noResults');

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const keyword = this.value.toLowerCase().trim();
      const serviceCards = document.querySelectorAll('.grid > .glass.card');
      let anyCardVisible = false;

      serviceCards.forEach(card => {
        const cardTitle = card.querySelector('.title-sm').textContent.toLowerCase();
        const listItems = card.querySelectorAll('ul li');
        let cardHasMatch = false;

        listItems.forEach(li => {
          const itemText = li.textContent.toLowerCase();
          if (itemText.includes(keyword) || cardTitle.includes(keyword)) {
            li.style.display = ''; 
            cardHasMatch = true;
          } else {
            li.style.display = 'none'; 
          }
        });

        if (cardHasMatch) {
          card.style.display = '';
          anyCardVisible = true;
        } else {
          card.style.display = 'none';
        }
      });

      if (noResultsMsg) {
        if (!anyCardVisible && keyword !== '') {
          noResultsMsg.classList.remove('hidden');
        } else {
          noResultsMsg.classList.add('hidden');
        }
      }
    });
  }

  // ======================
  // 10. FITUR FILTER EVENT
  // ======================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const eventGrid = document.getElementById('event-grid');

  if (filterBtns.length > 0 && eventGrid) {
    const eventCards = eventGrid.querySelectorAll('.event-card');
    
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Reset class active
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        eventCards.forEach(card => {
          const badge = card.querySelector('.category-badge'); 
          if (badge) {
            const category = badge.textContent.toLowerCase().trim();
            
            if (filterValue === 'semua' || category === filterValue) {
              card.style.display = '';
              card.style.animation = 'fadeUp 0.4s ease forwards';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  }
});