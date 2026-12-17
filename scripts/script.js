import {Dialog} from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

const dialogEl = document.getElementById("myDialog");
const paymentDialog = null;
const form = document.querySelector(".donation-form");

if(dialogEl) {
    paymentDialog = Dialog.getOrCreateInstance(dialogEl);
}

form?.addEventListener("submit", (event) => {
    event.preventDefault();
    paymentDialog.show();
});
