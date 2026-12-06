
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. KHAI BÁO CÁC PHẦN TỬ
    // =================================

    const openButton = document.getElementById("openButton");
    const envelopeScreen = document.getElementById("envelopeScreen");
    const invitation = document.getElementById("invitation");

    const music = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");

    const coupleIntro = document.getElementById("coupleIntro");
    const groomScreen = document.getElementById("groomScreen");
    const brideScreen = document.getElementById("brideScreen");


    // =================================
    // 2. MỞ THIỆP CƯỚI
    // =================================

    if (
        openButton &&
        envelopeScreen &&
        invitation &&
        coupleIntro &&
        groomScreen &&
        brideScreen
    ) {

        // Ẩn thiệp và màn hình giới thiệu lúc đầu
        invitation.classList.remove("show", "visible");
        coupleIntro.classList.remove("show");

        groomScreen.classList.remove("active");
        brideScreen.classList.remove("active");

        openButton.addEventListener("click", async function () {

            // Không cho nhấn nhiều lần
            openButton.disabled = true;

            // Ẩn phong bì
            envelopeScreen.classList.add("hide");

            // Phát nhạc
            if (music) {
                music.volume = 0.5;

                try {
                    await music.play();

                    if (musicButton) {
                        musicButton.classList.add("playing");
                        musicButton.textContent = "♫";
                    }

                } catch (error) {
                    console.log("Không thể phát nhạc:", error);
                }
            }

            // Sau 0.7 giây hiện màn hình giới thiệu
            setTimeout(function () {

                coupleIntro.classList.add("show");

                // HIỆN CHÚ RỂ
                groomScreen.classList.add("active");

            }, 700);


            // Sau 3.7 giây chuyển sang cô dâu
            setTimeout(function () {

                groomScreen.classList.remove("active");

                // HIỆN CÔ DÂU
                brideScreen.classList.add("active");

            }, 3700);


            // Sau 6.7 giây hiện thiệp chính
            setTimeout(function () {

                brideScreen.classList.remove("active");

                coupleIntro.classList.remove("show");

                // HIỆN NỘI DUNG THIỆP
invitation.classList.add("show");

window.scrollTo({
    top: 0,
    behavior: "smooth"
});

// Đợi thiệp hiện hoàn toàn rồi tự động cuộn
setTimeout(function() {
    startAutoPageScroll();
}, 1500);

            }, 6700);

        });

    }


    // =================================
    // 3. NÚT BẬT / TẮT NHẠC
    // =================================

    if (musicButton && music) {

        musicButton.addEventListener("click", async function () {

            if (music.paused) {

                try {
                    await music.play();

                    musicButton.classList.add("playing");
                    musicButton.textContent = "♫";

                } catch (error) {
                    console.error("Lỗi phát nhạc:", error);
                }

            } else {

                music.pause();

                musicButton.classList.remove("playing");
                musicButton.textContent = "♪";

            }

        });

    }


    // =================================
    // 4. ĐẾM NGƯỢC NGÀY CƯỚI
    // =================================

    const weddingDate = new Date(
        "2026-12-27T10:00:00+07:00"
    ).getTime();

    function updateCountdown() {

        const now = Date.now();
        const distance = weddingDate - now;

        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");

        if (!daysElement || !hoursElement ||
            !minutesElement || !secondsElement) {
            return;
        }

        if (distance <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (distance / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (distance / 1000) % 60
        );

        daysElement.textContent = days;
        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;

    }

    updateCountdown();
    setInterval(updateCountdown, 1000);


    // =================================
    // 5. ALBUM ẢNH PHÓNG TO
    // =================================

    const galleryImages = document.querySelectorAll(
        ".gallery img, .slide img"
    );

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");

    if (lightbox && lightboxImage) {

        galleryImages.forEach(function (img) {

            img.addEventListener("click", function () {

                lightboxImage.src = img.src;
                lightbox.classList.add("active");

            });

        });

        if (closeLightbox) {

            closeLightbox.addEventListener("click", function () {
                lightbox.classList.remove("active");
            });

        }

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                lightbox.classList.remove("active");
            }

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                lightbox.classList.remove("active");
            }

        });

    }


    // =================================
    // 6. ALBUM ẢNH SLIDER
    // =================================

    const sliderTrack = document.getElementById("sliderTrack");
    const slides = document.querySelectorAll(".slide");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    const sliderDots = document.getElementById("sliderDots");
    const sliderContainer = document.querySelector(".slider-container");

    let currentSlide = 0;
    let autoSlide;

    const dots = [];

    if (
        sliderTrack &&
        sliderDots &&
        sliderContainer &&
        slides.length > 0
    ) {

        // Tạo chấm tròn
        slides.forEach(function (slide, index) {

            const dot = document.createElement("button");

            dot.className = "slider-dot";
            dot.setAttribute(
                "aria-label",
                "Xem ảnh " + (index + 1)
            );

            dot.addEventListener("click", function () {
                goToSlide(index);
                restartAutoSlide();
            });

            sliderDots.appendChild(dot);
            dots.push(dot);

        });


        // Chuyển ảnh
        function goToSlide(index) {

            currentSlide = (index + slides.length) % slides.length;

            sliderTrack.style.transform =
                `translateX(-${currentSlide * 100}%)`;

            dots.forEach(function (dot, i) {

                dot.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });

        }


        // Tự động chuyển ảnh
        function startAutoSlide() {

            stopAutoSlide();

            autoSlide = setInterval(function () {
                goToSlide(currentSlide + 1);
            }, 4000);

        }


        function stopAutoSlide() {
            clearInterval(autoSlide);
        }


        function restartAutoSlide() {
            startAutoSlide();
        }


        // Nút tiếp theo
        if (nextBtn) {

            nextBtn.addEventListener("click", function () {

                goToSlide(currentSlide + 1);
                restartAutoSlide();

            });

        }


        // Nút quay lại
        if (prevBtn) {

            prevBtn.addEventListener("click", function () {

                goToSlide(currentSlide - 1);
                restartAutoSlide();

            });

        }


        // Dừng khi rê chuột
        sliderContainer.addEventListener(
            "mouseenter",
            stopAutoSlide
        );

        sliderContainer.addEventListener(
            "mouseleave",
            startAutoSlide
        );


        // Vuốt ảnh trên điện thoại
        let touchStartX = 0;

        sliderContainer.addEventListener("touchstart", function (e) {

            touchStartX = e.changedTouches[0].screenX;

        }, { passive: true });


        sliderContainer.addEventListener("touchend", function (e) {

            const touchEndX = e.changedTouches[0].screenX;
            const distance = touchEndX - touchStartX;

            if (Math.abs(distance) > 50) {

                if (distance < 0) {
                    goToSlide(currentSlide + 1);
                } else {
                    goToSlide(currentSlide - 1);
                }

                restartAutoSlide();

            }

        }, { passive: true });


        // Khởi tạo
        goToSlide(0);
        startAutoSlide();

    }


    // =================================
    // 7. HIỆU ỨNG BAO LÌ XÌ
    // =================================

    const giftEnvelope = document.getElementById("giftEnvelope");
    const bankCard = document.getElementById("bankCard");
    const giftHint = document.getElementById("giftHint");

    if (giftEnvelope && bankCard) {

        giftEnvelope.addEventListener("click", function () {

            // Không mở lặp lại
            if (giftEnvelope.classList.contains("open")) {
                return;
            }

            giftEnvelope.classList.add("open");

            if (giftHint) {
                giftHint.textContent =
                    "Một chút yêu thương gửi đến chúng mình ♥";
            }

            setTimeout(function () {

                bankCard.classList.add("show");

                bankCard.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 650);

        });

    }


    // =================================
    
    // =================================
    // 8. SAO CHÉP SỐ TÀI KHOẢN
    // =================================

    const copyButtons = document.querySelectorAll(".copyAccount");

    copyButtons.forEach(function (button) {

        button.addEventListener("click", async function () {

            const accountNumberElement =
                button.parentElement.querySelector(".accountNumber");

            if (!accountNumberElement) return;

            const accountNumber =
                accountNumberElement.textContent.trim();

            try {

                // Sao chép bằng Clipboard API
                if (navigator.clipboard && window.isSecureContext) {

                    await navigator.clipboard.writeText(accountNumber);

                } else {

                    // Cách dự phòng khi không có HTTPS
                    const textarea = document.createElement("textarea");

                    textarea.value = accountNumber;
                    textarea.style.position = "fixed";
                    textarea.style.opacity = "0";

                    document.body.appendChild(textarea);

                    textarea.select();

                    const success = document.execCommand("copy");

                    document.body.removeChild(textarea);

                    if (!success) {
                        throw new Error("Copy thất bại");
                    }
                }

                const oldText = button.textContent;

                button.textContent = "ĐÃ COPY ✓";

                setTimeout(function () {
                    button.textContent = oldText;
                }, 2000);

            } catch (error) {

                alert(
                    "Không thể sao chép. Vui lòng sao chép thủ công: " +
                    accountNumber
                );

            }

        });

    });

// =================================
// 9. TỰ ĐỘNG CUỘN THIỆP TỪ TRÊN XUỐNG
// =================================

const animatedSections = document.querySelectorAll(
    "#invitation > section"
);

// Hiệu ứng từng phần xuất hiện
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("slide-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.05
    });

    animatedSections.forEach(function(section) {

        section.classList.add("slide-reveal");

        observer.observe(section);

    });

}

// Hàm tự động cuộn trang
let autoPageScroll = null;

function startAutoPageScroll() {

    // Tránh chạy nhiều lần
    if (autoPageScroll !== null) return;

    autoPageScroll = setInterval(function() {

        const currentPosition = window.scrollY;
        const maxPosition =
            document.documentElement.scrollHeight - window.innerHeight;

        // Dừng khi đến cuối trang
        if (currentPosition >= maxPosition - 2) {

            clearInterval(autoPageScroll);
            autoPageScroll = null;

            return;
        }

        // Tự động trượt xuống từ từ
        window.scrollBy(0, 1);

    }, 40);

}


});

const calendarDays = document.getElementById("calendarDays");

if (calendarDays) {
    const year = 2026;
    const month = 11; // Tháng 12 (JavaScript tính từ 0)

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Chuyển Chủ nhật về cuối tuần
    const startDay = (firstDay + 6) % 7;

    // Ô trống trước ngày đầu tiên
    for (let i = 0; i < startDay; i++) {
        const empty = document.createElement("span");
        empty.className = "empty";
        calendarDays.appendChild(empty);
    }

    // Tạo các ngày
    for (let day = 1; day <= totalDays; day++) {
        const date = document.createElement("span");

        date.textContent = day;

        if (day === 27) {
            date.classList.add("wedding-day");
            date.title = "Ngày cưới của chúng mình ♥";
        }

        calendarDays.appendChild(date);
    }
}
