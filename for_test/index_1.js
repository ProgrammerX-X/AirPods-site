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
//     });
//     const f_item_list = document.querySelector(".droplist .hide #text") as HTMLElement;
//     const s_item_list = element.querySelector("p") as HTMLElement;
//     element.addEventListener("click", function () {
//         if (f_item_list.textContent === array[0]) {
//             f_item_list.textContent = array[1];
//             s_item_list.textContent = array[0];
//         } else {
//             f_item_list.textContent = array[0];
//             s_item_list.textContent = array[1];
//         }
//     })
//     const store_components = document.querySelectorAll(".list_header li");
//     const box_store = document.getElementsByClassName('box_bottom')[0];
//     const main_pods = document.getElementsByClassName("main_pods")[0];
//     store_components.forEach((i, index) => {
//         i.addEventListener("mouseenter", () => {
//             i.classList.add("list_header_hover");
//             installLinks(index, 0);
//             box_store.classList.add("box_bottom_down");
//             box_store.classList.add("box_bottom_animation_show");
//             main_pods.classList.add("body_blur");
//         })
//         box_store.addEventListener('mouseleave', () => {
//             i.classList.remove("list_header_hover");
//             main_pods.classList.remove("body_blur");
//             box_store.classList.remove("box_bottom_animation_show");
//             installLinks(index, 1);
//         });
//     })
//     function installLinks(parameter: number, update: number = 0) {
//         const info_shop: string[][] = [['Shop', 'Quick Links', 'Shop Special Stores'], ['Shop the latest', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Apple Vision Pro',
//             'Accessories'], ['Find in store', 'Order Status', 'Apple Trade In', 'Financing', 'Persolnal Setup',
//             'College Student Offer'], ['Certified Refurbished', 'Education', 'Business', 'Veterans and Military',
//             'Goverment']];
//         const mac: string[][] = [['Explore Mac', 'Shop Mac', 'More from Mac'], ['Explore All Mac', 'MacBook Air',
//             'iMac', 'Mac mini', 'Mac Studio', 'Mac Pro', 'Displays', 'Compare Mac', 'Switch PC to Mac'],
//         ['Shop Mac', 'Help Me Choose', 'Mac Accessories', 'Apple Trade In', 'Financing', 'College Student Offer'],
//         ['Mac Support', 'Apple Care', 'macOs Tahoe 26 Preview', 'Apple Intelligence', 'Apps by Apple', 'Continuity',
//             'iCloud+', 'Mac for Business', 'Education']]
//         let block_titles = document.createElement('div');
//         let block_shop = document.createElement('div');
//         let block_quick_links = document.createElement('div');
//         let special_stores = document.createElement('div');
//         switch (parameter) {
//             case 1:
//                 if (update === 0) {
//                     info_shop.forEach((sub_array, index) => {
//                         sub_array.forEach((i) => {
//                             switch (index) {
//                                 case 0:
//                                     let titles = document.createElement('span');
//                                     titles.textContent = i;
//                                     block_titles.appendChild(titles);
//                                     titles.classList.add('titles');
//                                     block_titles.classList.add('block_titles');
//                                     box_store.appendChild(block_titles);
//                                     break;
//                                 case 1:
//                                     let shop_links = document.createElement('span');
//                                     shop_links.textContent = i;
//                                     block_shop.appendChild(shop_links);
//                                     shop_links.classList.add('shopLinks');
//                                     block_shop.classList.add('block_links');
//                                     box_store.appendChild(block_shop)
//                                     break;
//                                 case 2:
//                                     let quick_links = document.createElement('span');
//                                     quick_links.textContent = i;
//                                     block_quick_links.appendChild(quick_links)
//                                     block_quick_links.classList.add('block_quick_links');
//                                     quick_links.classList.add('quick_links');
//                                     box_store.appendChild(block_quick_links);
//                                     break;
//                                 case 3:
//                                     let special_stores_element = document.createElement('span');
//                                     special_stores_element.textContent = i;
//                                     box_store.appendChild(special_stores);
//                                     special_stores.appendChild(special_stores_element);
//                                     special_stores_element.classList.add('quick_links');
//                                     special_stores.classList.add('special_store');
//                             }
//                         });
//                     });
//                 }
//                 else {
//                     box_store.querySelectorAll('div, span, p').forEach(element => element.remove());
//                 }
//                 break;
//             case 2:
//                 if (update === 0) {
//                     mac.forEach((array, index) => {
//                         array.forEach((i) => {
//                             switch (index) {
//                                 case 0:
//                                     let titles = document.createElement('span');
//                                     titles.textContent = i;
//                                     block_titles.appendChild(titles);
//                                     titles.classList.add('titles');
//                                     block_titles.classList.add('block_titles');
//                                     box_store.appendChild(block_titles);
//                                     break;
//                                 case 1:
//                                     let shop_links = document.createElement('span');
//                                     shop_links.textContent = i;
//                                     block_shop.appendChild(shop_links);
//                                     shop_links.classList.add('shopLinks');
//                                     block_shop.classList.add('block_links');
//                                     box_store.appendChild(block_shop)
//                                     break;
//                                 case 2:
//                                     let quick_links = document.createElement('span');
//                                     quick_links.textContent = i;
//                                     block_quick_links.appendChild(quick_links)
//                                     block_quick_links.classList.add('block_quick_links');
//                                     quick_links.classList.add('quick_links');
//                                     box_store.appendChild(block_quick_links);
//                                     break;
//                                 case 3:
//                                     let special_stores_element = document.createElement('span');
//                                     special_stores_element.textContent = i;
//                                     box_store.appendChild(special_stores);
//                                     special_stores.appendChild(special_stores_element);
//                                     special_stores_element.classList.add('quick_links');
//                                     special_stores.classList.add('special_store');
//                             }
//                         })
//                     })
//                 } else {
//                     box_store.querySelectorAll('div, span, p').forEach(element => element.remove());
//                 }
//                 break;
//             case 3:
//                 console.log(3);
//                 break;
//             case 4:
//                 console.log(4);
//                 break;
//             case 5:
//                 console.log(5);
//                 break;
//             case 6:
//                 console.log(6);
//                 break;
//             case 7:
//                 console.log(7);
//                 break;
//             case 8:
//                 console.log(8);
//                 break;
//             case 9:
//                 console.log(8);
//                 break;
//             case 10:
//                 console.log(8);
//                 break;
//             case 11:
//                 console.log(8);
//                 break;
//         }
//     }
// });
// type menu_categories = 'shop' | 'not_shop' | 'its_shop';
// const record_test: Record<menu_categories, string[]> = {
//     shop: ['1', '1', '1', '1'],
//     not_shop: ['2', '2', '2', '2'],
//     its_shop: ['some']
// };
// console.log(record_test);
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
