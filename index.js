// "use strict"
// document.addEventListener("DOMContentLoaded", function () {
//     const droplist = document.getElementsByClassName("hide")[0];
//     const element = document.getElementsByClassName("into_country")[0];
//     const array = ["Ukraine", "Other country"]
//     droplist.addEventListener("click", function () {
//         const isOpen = element.classList.contains("animation_");
//         let el = document.querySelector(".into_country p")
//         let open_ = document.getElementById("open");
//         droplist.classList.add("hide_new")
//         if (isOpen) {
//             element.classList.remove("animation_");
//             droplist.style.borderRadius = "10px";
//             open_.classList.remove("open_rotate")
//             el.classList.remove("el")
//             element.classList.remove("hide_new");
//             droplist.classList.remove("hide_new");
//         } else {
//             element.classList.add("animation_");
//             droplist.style.borderRadius = "10px 10px 0px 0px";
//             el.classList.add('el');
//             open_.classList.add("open_rotate");
//             element.classList.add("hide_new");
//             droplist.classList.add("hide_new");
//         }

//     });
//     const f_item_list = document.querySelector(".droplist .hide #text");
//     const s_item_list = element.querySelector("p");

//     const isOpen_ = element.classList.contains("hide_new") & element.classList.contains("animation_");
//     element.addEventListener("click", function () {
//         if (f_item_list.textContent === array[0]) {
//             f_item_list.textContent = array[1];
//             s_item_list.textContent = array[0];
//         } else {
//             f_item_list.textContent = array[0];
//             s_item_list.textContent = array[1];
//         }
//     })

// });
