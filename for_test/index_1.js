"use strict";
// "use strict"
// document.addEventListener("DOMContentLoaded", function () {
//     const droplist = document.getElementsByClassName("hide")[0] as HTMLElement;
//     const element = document.getElementsByClassName("into_country")[0] as HTMLElement;
//     const global_list = document.getElementsByClassName("droplist")[0] as HTMLElement;
//     const array = ["Ukraine", "Other country"];
//     droplist.addEventListener("click", function () {
//         const isOpen = element.classList.contains("animation_");
//         let el = document.querySelector(".into_country p") as HTMLElement;
//         let open_ = document.getElementById("open") as HTMLElement;
//         droplist.classList.add("hide_new")
//         if (isOpen) {
//             element.classList.remove("animation_");
//             droplist.style.borderRadius = "10px";
//             open_.classList.remove("open_rotate")
//             el.classList.remove("el")
//             element.classList.remove("hide_new");
//             element.classList.remove("to_bottom");
//             el.classList.remove("style_for_p_into-country");
//             droplist.classList.remove("hide_new");
//             global_list.classList.remove("within_droplist");
//             //
//             global_list.classList.remove("droplist_clicked");
//         } else {
//             element.classList.add("animation_");
//             droplist.style.borderRadius = "10px 10px 0px 0px";
//             el.classList.add('el');
//             open_.classList.add("open_rotate");
//             element.classList.add("hide_new");
//             droplist.classList.add("hide_new");
//             element.classList.add("to_bottom");
//             el.classList.add("style_for_p_into-country")
//             //
//             global_list.classList.add("within_droplist");
//             global_list.classList.add("droplist_clicked");
//         }
const record_test = {
    shop: ['1', '1', '1', '1'],
    not_shop: ['2', '2', '2', '2'],
    its_shop: ['some']
};
console.log(record_test);
// type MenuKeys = 'shop' | 'mac';
// const menuData: Record<MenuKeys, string[][]> = {
//   shop: [
//     ['Shop', 'Quick Links'],
//     ['Mac', 'iPad', 'iPhone']
//   ],
//   mac: [
//     ['Explore Mac', 'Shop Mac'],
//     ['MacBook Air', 'iMac']
//   ]
// };
