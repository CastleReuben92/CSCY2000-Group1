import {Dialog} from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

const dialogEl = document.getElementById("myDialog");
const paymentDialog = Dialog.getOrCreateInstance(dialogEl);
const form = document.querySelector(".donation-form");

form?.addEventListener("submit", (event) => {
    event.preventDefault();
    paymentDialog.show();
});

//for the sidebar images, i'm thinking we index all the animal photos into an array, pick 6 random indexes, and display those photos.