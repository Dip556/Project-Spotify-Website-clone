document.addEventListener("DOMContentLoaded", () => {
    const leftPannelCloseIcon = document.querySelector(".left_pannel header .listHead h4 img");
    const leftPannelOpenIcon = document.querySelector(".small_left_pannel header .smallListHead .Pannel");
    const leftPannel = document.querySelector(".left_pannel");
    const smallLeftPannel = document.querySelector(".small_left_pannel");
    const rightPannel = document.querySelector(".right_pannel");

    // Set initial visibility and sizing: show left_pannel, hide small_left_pannel, set right_pannel width
    leftPannel.style.display = "flex";
    smallLeftPannel.style.display = "none";
    rightPannel.style.width = "73%";

    leftPannelCloseIcon.addEventListener("click", () => {
        leftPannel.style.display = "none";
        smallLeftPannel.style.display = "flex";
        rightPannel.style.width = "95%";
    });

    leftPannelOpenIcon.addEventListener("click", () => {
        smallLeftPannel.style.display = "none";
        leftPannel.style.display = "flex";
        rightPannel.style.width = "73%";
    });
});