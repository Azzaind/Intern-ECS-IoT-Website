document.addEventListener("DOMContentLoaded", () => {
  const baseUrl = "http://10.10.0.2";

  // Fungsi untuk toggle kontrol
  function setupToggle(toggleId, imgId, endpoint, onImg, offImg) {
    const toggle = document.getElementById(toggleId);
    const img = document.getElementById(imgId);

    if (!toggle || !img) {
      console.warn(` Elemen ${toggleId} atau ${imgId} tidak ditemukan`);
      return;
    }

    toggle.addEventListener("click", async () => {
      toggle.classList.toggle("active");
      const isActive = toggle.classList.contains("active");
      img.src = isActive ? onImg : offImg;

      try {
        const res = await fetch(`${baseUrl}/${endpoint}`, {
          method: "POST",
          mode: "cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        if (!res.ok) throw new Error(`Status ${res.status}`);
        console.log(`${endpoint.toUpperCase()} berhasil dikirim`);
      } catch (err) {
        console.error(`Gagal kirim ke ESP32 (${endpoint}):`, err);
        document.querySelector(".connectStatus h3").textContent =
          "Tidak terhubung ke ESP32 ";
      }
    });
  }

  // === Inisialisasi tombol sesuai HTML ===
  setupToggle(
    "toggleButtonKamar",
    "imgKamar",
    "kamar",
    "/assets/led-on.png",
    "/assets/led-off.png"
  );
  setupToggle(
    "toggleButtonDapur",
    "imgDapur",
    "dapur",
    "/assets/led-on.png",
    "/assets/led-off.png"
  );
  setupToggle(
    "toggleButtonAlarm",
    "imgAlarm",
    "buzzer",
    "/assets/buzzer-on.png",
    "/assets/buzzer-off.png"
  );
  setupToggle(
    "toggleButtonPintu",
    "imgPintu",
    "servo",
    "/assets/door-open.png",
    "/assets/door-close.png"
  );

  // === Update LDR ===
  async function updateLDR() {
    try {
      const res = await fetch(`${baseUrl}/ldr`, { mode: "cors" });
      const data = await res.json();

      const lux = data.lux ?? 0;
      const percent = data.percent ?? 0;

      document.getElementById("luxValue").textContent = lux.toFixed(1);
      document.getElementById("percentValue").textContent = percent.toFixed(0);

      document.querySelector(".connectStatus h3").textContent =
        "Terhubung ke ESP32 ";
    } catch (err) {
      document.querySelector(".connectStatus h3").textContent =
        "Tidak terhubung ke ESP32 ";
    }
  }

  setInterval(updateLDR, 2000);
  updateLDR();
});
