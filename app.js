/* ======================================
   app.js
   My Finance v1.1.0
====================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENT
    // ==========================
    const btnExportJson =
    document.getElementById("btnExportJson");
    const modal = document.getElementById("modal");
    const btnTambah = document.getElementById("btnTambah");
    const closeModal = document.getElementById("closeModal");
    const form = document.getElementById("transactionForm");

    const jenis = document.getElementById("jenis");
    const kategori = document.getElementById("kategori");
    const nominal = document.getElementById("nominal");
    const keterangan = document.getElementById("keterangan");
    const catatan = document.getElementById("catatan");
    const tanggal = document.getElementById("tanggal");
    const menuBtn = document.getElementById("menuBtn");
    const menuIcon = document.getElementById("menuIcon");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

// ==========================
// Sidebar
// ==========================

// ==========================
// Sidebar
// ==========================

function openSidebar(){

    sidebar.classList.add("show");

    overlay.classList.add("show");

    menuIcon.style.opacity="0";

    setTimeout(()=>{

        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");

        menuIcon.style.opacity="1";
        menuIcon.style.transform="rotate(180deg)";

    },120);

}

function closeSidebar(){

    sidebar.classList.remove("show");

    overlay.classList.remove("show");

    menuIcon.style.opacity="0";

    setTimeout(()=>{

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

        menuIcon.style.opacity="1";
        menuIcon.style.transform="rotate(0deg)";

    },120);

}

menuBtn.addEventListener("click",()=>{

    if(sidebar.classList.contains("show")){

        closeSidebar();

    }else{

        openSidebar();

    }

});

overlay.addEventListener("click",closeSidebar);

menuBtn.addEventListener("click",openSidebar);

overlay.addEventListener("click",closeSidebar);

    // ==========================
    // LOAD
    // ==========================

    tanggal.value = getToday();

    renderDashboard();

    // ==========================
    // BUKA MODAL
    // ==========================

    btnTambah.addEventListener("click", () => {

        resetFormV11();

        tanggal.value = getToday();

        modal.classList.add("active");

    });
    
    btnExportJson.addEventListener("click", () => {

    exportJSON();

});

    // ==========================
    // TUTUP MODAL
    // ==========================

    function closeForm() {

        modal.classList.remove("active");

        resetFormV11();

    }

    closeModal.addEventListener("click", closeForm);

    modal.addEventListener("click", (e) => {

        if (e.target === modal) {

            closeForm();

        }

    });

    // ==========================
    // GANTI KATEGORI
    // ==========================

    jenis.addEventListener("change", () => {

        loadKategori(jenis.value);

    });

    // ==========================
    // SUBMIT
    // ==========================

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        if (

            jenis.value === "" ||
            kategori.value === "" ||
            nominal.value === "" ||
            keterangan.value === "" ||
            tanggal.value === ""

        ) {

            showToast(
                "Lengkapi semua data.",
                "warning"
            );

            return;

        }
        
        const editID = document.getElementById("editID").value;

let berhasil = false;

// ======================
// MODE EDIT
// ======================

if (editID !== "") {

    berhasil = updateTransaksi(

        editID,
        jenis.value,
        kategori.value,
        nominal.value,
        keterangan.value,
        catatan.value,
        tanggal.value

    );

    if (berhasil) {

        showToast(
            "Transaksi berhasil diperbarui."
        );

    }

}

// ======================
// MODE TAMBAH
// ======================

else {

    berhasil = tambahTransaksi(

        jenis.value,
        kategori.value,
        nominal.value,
        keterangan.value,
        catatan.value,
        tanggal.value

    );

    if (berhasil) {

        showToast(
            "Transaksi berhasil ditambahkan."
        );

    }

}

// ======================
// REFRESH
// ======================

if (berhasil) {

    renderDashboard();

    closeForm();

}

    });

});