window.addEventListener("DOMContentLoaded", () => {

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const description = document.querySelector(".description");
    const startButton = document.getElementById("startJourney");

  const targetDate = Date.now() + 15000;

    function updateCountdown() {

        const now = Date.now();
        const distance = targetDate - now;

        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        daysElement.textContent = String(d).padStart(2, "0");
        hoursElement.textContent = String(h).padStart(2, "0");
        minutesElement.textContent = String(m).padStart(2, "0");
        secondsElement.textContent = String(s).padStart(2, "0");

        if (distance <= 0) {

            clearInterval(interval);

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (description) {
                description.textContent = "المفاجأة جاهزة ❤️";
            }

            if (startButton) {
                startButton.disabled = false;
                startButton.textContent = "ابدأ الرحلة ❤️";
            }

        }
    }

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

});