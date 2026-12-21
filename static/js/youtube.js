document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".video-card");
    const modal = document.getElementById("videoModal");
    const closeBtn = document.getElementById("closeModal");
    const player = document.getElementById("playerContainer");

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            const videoURL = card.dataset.video;

            modal.style.display = "flex";

            player.innerHTML = `
                <video controls autoplay>
                    <source src="${videoURL}" type="video/mp4">
                </video>
            `;
        });
    });

    closeBtn.addEventListener("click", function () {
        modal.style.display = "none";
        player.innerHTML = "";
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.style.display = "none";
            player.innerHTML = "";
        }
    });

});