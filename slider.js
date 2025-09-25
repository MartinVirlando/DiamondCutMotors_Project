let index = 0;
const images = ["pic/AMG GT 63 Brabus.jpg", "pic/LamboAve.jpg", "pic/Pagani Huayra.jpg"];
const titles = ["AMG GT 63 S", "Lamborghini Aventador", "Pagani Huayra"];
const descs = ["The AMG GT 63  S Brabus is a modified version of the Mercedes-AMG GT 63, enhanced by Brabus with a more powerful 4.0-liter twin-turbo V8 engine, upgraded suspension, and improved exhaust system. It features an exclusive body kit and premium interior, delivering high performance with a more aggressive and luxurious appearance.", 
    "The Lamborghini Aventador is an Italian super sports car known for its extreme design, powerful V12 engine, and outstanding performance. Launched in 2011, the Aventador has become an icon of speed and sophistication in the automotive world.", 
    "The Pagani Huayra is an Italian hypercar renowned for its exquisite craftsmanship, advanced aerodynamics, and breathtaking performance. Introduced in 2012, the Huayra features a twin-turbo V12 engine delivering unparalleled power and acceleration. Its carbon fiber construction and innovative design elements make it a masterpiece of automotive engineering, embodying the pinnacle of luxury and performance."];

function slide(move) {
    const carsImage = document.getElementById("cars-image");
    const carsTitle = document.getElementById("cars-title");
    const carsDesc = document.getElementById("cars-desc");

    carsImage.classList.add("fade");
    carsTitle.classList.add("fade");
    carsDesc.classList.add("fade");

    setTimeout(() => {
        index += move;

        if (index >= images.length) {
            index = 0;
        } else if (index < 0) {
            index = images.length - 1;
        }

        // Tambahkan class fade-out untuk memicu transisi keluar
        carsImage.classList.add("fade-out");
        carsTitle.classList.add("fade-out");
        carsDesc.classList.add("fade-out");

        setTimeout(() => {
            // Setelah transisi keluar selesai, lakukan perubahan konten
            carsImage.src = images[index];
            carsTitle.innerText = titles[index];
            carsDesc.innerText = descs[index];

            // Hapus class fade-out dan tambahkan class fade-in untuk memicu transisi masuk
            carsImage.classList.remove("fade-out");
            carsTitle.classList.remove("fade-out");
            carsDesc.classList.remove("fade-out");

            carsImage.classList.add("fade-in");
            carsTitle.classList.add("fade-in");
            carsDesc.classList.add("fade-in");

            // Hapus class fade-in setelah transisi masuk selesai
            setTimeout(() => {
                carsImage.classList.remove("fade-in");
                carsTitle.classList.remove("fade-in");
                carsDesc.classList.remove("fade-in");
            }, 500);
        }, 500);
    }, 500);
}
