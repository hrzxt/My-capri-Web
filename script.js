document.addEventListener("DOMContentLoaded", () => {
  // Tahun otomatis di footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toggle tema Light / Dark bawaan Bootstrap 5.3
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const THEME_KEY = "bs-portfolio-theme";

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-bs-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Helper Toast Bootstrap
  const toastEl = document.getElementById("liveToast");
  const toastMsg = document.getElementById("toast-message");
  const bsToast = toastEl && window.bootstrap ? new bootstrap.Toast(toastEl) : null;

  const showToast = (msg) => {
    if (!toastMsg || !bsToast) return;
    toastMsg.textContent = msg;
    bsToast.show();
  };

  // Filter Proyek
  const filterButtons = document.querySelectorAll("#project-filters .nav-link");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("d-none", !match);
      });
    });
  });

  // Modal Detail Proyek
  const projects = {
    taskflow: {
      title: "TaskFlow — Manajemen Tugas",
      category: "Web App",
      desc: "Aplikasi pencatat tugas harian berbasis web dengan filter status dan penyimpanan lokal di browser.",
      features: [
        "Filter tugas (Semua, Aktif, Selesai)",
        "Penyimpanan otomatis dengan LocalStorage",
        "Tampilan responsif untuk desktop dan mobile"
      ],
      tags: ["HTML5", "Bootstrap 5", "JavaScript"]
    },
    roblox: {
      title: "Roblox Development — Game & Scripting",
      category: "Roblox Dev",
      desc: "Pengembangan game, sistem gameplay, dan antarmuka pemain di Roblox Studio menggunakan bahasa Luau.",
      features: [
        "Scripting sistem gameplay & datastore dengan Luau",
        "Pembuatan UI/HUD interaktif untuk pemain",
        "Optimasi performa server & client-side events"
      ],
      tags: ["Roblox Studio", "Luau", "Game Dev"]
    },
    fintrack: {
      title: "FinTrack — Dashboard Keuangan",
      category: "UI/UX",
      desc: "Desain antarmuka dashboard keuangan pribadi untuk memantau pemasukan dan pengeluaran.",
      features: [
        "Ringkasan arus kas bulanan",
        "Kategori pengeluaran yang jelas",
        "Komponen UI konsisten"
      ],
      tags: ["Figma", "UI Design", "Prototype"]
    }
  };

  const modalEl = document.getElementById("projectModal");
  const bsModal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;

  document.querySelectorAll(".open-project-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projects[btn.dataset.project];
      if (!data || !bsModal) return;

      document.getElementById("projectModalLabel").textContent = data.title;
      document.getElementById("modal-category").textContent = data.category;
      document.getElementById("modal-desc").textContent = data.desc;
      document.getElementById("modal-features").innerHTML = data.features
        .map((f) => `<li>${f}</li>`)
        .join("");
      document.getElementById("modal-tags").innerHTML = data.tags
        .map((t) => `<span class="badge text-bg-secondary">${t}</span>`)
        .join("");

      bsModal.show();
    });
  });

  document.getElementById("modal-contact-btn")?.addEventListener("click", () => {
    bsModal?.hide();
  });

  // Salin Email
  document.getElementById("copy-email")?.addEventListener("click", async () => {
    const email = document.getElementById("email-text")?.textContent?.trim() || "haikalarifin.hardcore@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email ${email} berhasil disalin.`);
    } catch {
      showToast(`Silakan salin manual: ${email}`);
    }
  });

  // Validasi Form Kontak sebelum submit ke FormSubmit
  const contactForm = document.getElementById("contact-form");
  contactForm?.addEventListener("submit", (e) => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      e.preventDefault();
      showToast("Mohon lengkapi semua kolom terlebih dahulu.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.preventDefault();
      showToast("Format email tidak valid.");
      return;
    }

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Mengirim...";
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Kirim Pesan";
      }, 2000);
    }
    showToast("Membuka konfirmasi pengiriman pesan...");
  });

  // Karakter Pendamping Capri (Diam di pojok kanan bawah)
  const buddy = document.getElementById("buddy-companion");
  if (buddy) {
    // Chatbot Asisten Customer
    const chatBox = document.getElementById("buddy-chat");
    const chatClose = document.getElementById("buddy-chat-close");
    const chatMessages = document.getElementById("buddy-chat-messages");
    const chatForm = document.getElementById("buddy-chat-form");
    const chatInput = document.getElementById("buddy-chat-input");

    const toggleChat = (open) => {
      if (!chatBox) return;
      const shouldOpen = typeof open === "boolean" ? open : chatBox.classList.contains("d-none");
      chatBox.classList.toggle("d-none", !shouldOpen);
      if (shouldOpen) chatInput?.focus();
    };

    buddy.addEventListener("click", () => toggleChat(true));
    buddy.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleChat(true);
      }
    });
    chatClose?.addEventListener("click", () => toggleChat(false));

    const appendMsg = (text, sender) => {
      if (!chatMessages) return;
      const div = document.createElement("div");
      div.className = `chat-bubble ${sender}`;
      div.textContent = text;
      chatMessages.appendChild(div);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const getBotReply = (q) => {
      const text = q.toLowerCase();
      if (/^(halo|hai|hi|hello|pagi|siang|sore|malam)\b/.test(text)) {
        return "Halo! Saya Capri. Silakan tanya soal layanan website, Roblox Development, estimasi harga, atau kontak Haikal.";
      }
      if (text.includes("roblox") || text.includes("game") || text.includes("luau")) {
        return "Ya, Haikal mengerjakan Roblox Development di Roblox Studio menggunakan Luau scripting (sistem gameplay, UI/HUD, hingga datastore).";
      }
      if (text.includes("harga") || text.includes("biaya") || text.includes("tarif") || text.includes("bayar") || text.includes("budget")) {
        return "Biaya menyesuaikan fitur dan tingkat kesulitan proyek. Kirim detail kebutuhan Anda lewat formulir Kontak atau email ke haikalarifin.hardcore@gmail.com untuk estimasi gratis.";
      }
      if (text.includes("lama") || text.includes("waktu") || text.includes("kapan") || text.includes("durasi") || text.includes("deadline")) {
        return "Landing page sederhana umumnya selesai dalam 3–7 hari. Untuk web app atau sistem Roblox, durasi mengikuti jumlah fitur yang dibutuhkan.";
      }
      if (text.includes("layanan") || text.includes("jasa") || text.includes("bisa buat") || text.includes("kerja")) {
        return "Layanan meliputi pembuatan Landing Page, Company Profile, Web App & Dashboard responsif (HTML, CSS, Bootstrap 5, JS), serta Roblox Development.";
      }
      if (text.includes("kontak") || text.includes("hubungi") || text.includes("email") || text.includes("wa") || text.includes("discord") || text.includes("ig") || text.includes("instagram")) {
        return "Anda bisa menghubungi Haikal via email haikalarifin.hardcore@gmail.com, Instagram @kall_wz, Discord, atau langsung isi formulir di bagian Kontak.";
      }
      if (text.includes("proyek") || text.includes("portfolio") || text.includes("hasil")) {
        return "Beberapa karya pilihan di halaman ini antara lain TaskFlow (Web App), Roblox Development (Game & Scripting), dan FinTrack (UI/UX).";
      }
      return "Terima kasih atas pertanyaannya! Untuk detail lebih lanjut atau diskusi proyek, silakan hubungi Haikal lewat formulir Kontak atau email haikalarifin.hardcore@gmail.com.";
    };

    const handleQuestion = (question) => {
      const clean = question.trim();
      if (!clean) return;
      appendMsg(clean, "user");
      setTimeout(() => {
        appendMsg(getBotReply(clean), "bot");
      }, 280);
    };

    chatForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!chatInput) return;
      const val = chatInput.value;
      chatInput.value = "";
      handleQuestion(val);
    });

    document.querySelectorAll(".quick-ask").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleQuestion(btn.dataset.q || btn.textContent);
      });
    });
  }

  // Musik Latar (Play/Pause + Floating Player UI + Autoplay saat interaksi pertama)
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicPlayBtn = document.getElementById("music-play-btn");
  const musicPlayIcon = document.getElementById("music-play-icon");
  const musicStatus = document.getElementById("music-status");
  const musicEq = document.getElementById("music-eq");
  const musicVolume = document.getElementById("music-volume");

  if (bgMusic) {
    bgMusic.volume = musicVolume ? parseFloat(musicVolume.value) : 0.35;
    let userPaused = false;

    const updateMusicUI = (playing) => {
      if (musicIcon) {
        musicIcon.className = playing ? "bi bi-music-note-beamed text-celestial-cyan" : "bi bi-volume-mute-fill";
      }
      if (musicPlayIcon) {
        musicPlayIcon.className = playing ? "bi bi-pause-fill" : "bi bi-play-fill";
      }
      if (musicStatus) {
        musicStatus.textContent = playing ? "Sedang diputar..." : "Dijeda";
      }
      if (musicEq) {
        musicEq.classList.toggle("is-playing", playing);
      }
    };

    const togglePlay = () => {
      if (bgMusic.paused) {
        userPaused = false;
        bgMusic.play().then(() => updateMusicUI(true)).catch(() => {
          showToast("File assets/music.mp3 belum ditemukan.");
        });
      } else {
        userPaused = true;
        bgMusic.pause();
        updateMusicUI(false);
      }
    };

    musicToggle?.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });

    musicPlayBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });

    musicVolume?.addEventListener("input", (e) => {
      e.stopPropagation();
      bgMusic.volume = parseFloat(e.target.value);
    });

    const tryPlay = () => {
      if (userPaused || !bgMusic.paused) return;
      bgMusic.play().then(() => updateMusicUI(true)).catch(() => {});
    };

    const startOnFirstInteract = () => {
      tryPlay();
      document.removeEventListener("click", startOnFirstInteract);
      document.removeEventListener("keydown", startOnFirstInteract);
    };
    document.addEventListener("click", startOnFirstInteract);
    document.addEventListener("keydown", startOnFirstInteract);
  }
});
