"use strict";
// import { createSourceFile } from "typescript";
document.addEventListener("DOMContentLoaded", function () {
    const droplist = document.getElementsByClassName("hide")[0];
    const element = document.getElementsByClassName("into_country")[0];
    const global_list = document.getElementsByClassName("droplist")[0];
    const array = ["Ukraine", "Other country"];
    droplist.addEventListener("click", function () {
        const isOpen = element.classList.contains("animation_");
        let el = document.querySelector(".into_country p");
        let open_ = document.getElementById("open");
        droplist.classList.add("hide_new");
        if (isOpen) {
            element.classList.remove("animation_");
            droplist.style.borderRadius = "10px";
            open_.classList.remove("open_rotate");
            el.classList.remove("el");
            element.classList.remove("hide_new");
            element.classList.remove("to_bottom");
            el.classList.remove("style_for_p_into-country");
            droplist.classList.remove("hide_new");
            global_list.classList.remove("within_droplist");
            // 
            global_list.classList.remove("droplist_clicked");
        }
        else {
            element.classList.add("animation_");
            droplist.style.borderRadius = "10px 10px 0px 0px";
            el.classList.add('el');
            open_.classList.add("open_rotate");
            element.classList.add("hide_new");
            droplist.classList.add("hide_new");
            element.classList.add("to_bottom");
            el.classList.add("style_for_p_into-country");
            // 
            global_list.classList.add("within_droplist");
            global_list.classList.add("droplist_clicked");
        }
    });
    const f_item_list = document.querySelector(".droplist .hide #text");
    const s_item_list = element.querySelector("p");
    element.addEventListener("click", function () {
        if (f_item_list.textContent === array[0]) {
            f_item_list.textContent = array[1];
            s_item_list.textContent = array[0];
        }
        else {
            f_item_list.textContent = array[0];
            s_item_list.textContent = array[1];
        }
    });
    // const store_components = document.querySelectorAll(".list_header li");
    const box_store = document.getElementsByClassName('box_bottom')[0];
    const main_pods = document.getElementsByClassName("main_pods")[0];
    // 
    const menu_ = document.querySelectorAll('.list_header li');
    let temp_array = [];
    let sliced_array = Array.from(menu_).slice(1, menu_.length - 2);
    sliced_array.forEach((i) => {
        if (i.textContent !== null) {
            temp_array.push(i.textContent.replace('&', 'and').replace(/\s/g, ''));
        }
    });
    const titles_fragment = document.createElement('div');
    sliced_array.forEach((i, index) => {
        i.addEventListener("mouseenter", () => {
            requestAnimationFrame(() => {
                var _a;
                (_a = document.querySelector(".list_header_hover")) === null || _a === void 0 ? void 0 : _a.classList.remove("list_header_hover");
                i.classList.add("list_header_hover");
                box_store.classList.add("box_bottom_down");
                box_store.classList.add("box_bottom_animation_show");
                main_pods.classList.add("body_blur");
                const arr = titles_fragment.querySelectorAll('div');
                titles_fragment.classList.remove('hide');
                arr.forEach((i) => { i.remove(); });
                installLinks(temp_array[index], temp_array);
            });
        });
        box_store.addEventListener('mouseleave', () => {
            requestAnimationFrame(() => {
                i.classList.remove("list_header_hover");
                main_pods.classList.remove("body_blur");
                box_store.classList.remove("box_bottom_animation_show");
                const arr = titles_fragment.querySelectorAll('div');
                titles_fragment.classList.add('hide');
                setTimeout(() => {
                    arr.forEach((i) => { i.remove(); });
                }, 1000);
            });
        });
    });
    function installLinks(menu, temp_array) {
        const site_menu = {
            Store: [{
                    title: 'Shop', items: ['Shop the latest', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Apple Vision Pro',
                        'Accessories'], basement: ['']
                }, {
                    title: 'Quick Links', items: ['Find in store', 'Order Status', 'Apple Trade In', 'Financing', 'Persolnal Setup',
                        'College Student Offer'], basement: ['']
                }, {
                    title: 'Shop Special Stores', items: ['Certified Refurbished', 'Education', 'Business', 'Veterans and Military',
                        'Goverment'], basement: ['']
                }],
            Mac: [{
                    title: 'Explore Mac', items: ['Explore All Mac', 'MacBook Air',
                        'iMac', 'Mac mini', 'Mac Studio', 'Mac Pro', 'Displays'],
                    basement: ['Compare Mac', 'Switch PC to Mac']
                }, {
                    title: 'Shop mac', items: ['Shop Mac', 'Help Me Choose', 'Mac Accessories', 'Apple Trade In', 'Financing', 'College Student Offer'], basement: ['']
                }, {
                    title: 'More From Mac', items: [
                        'Mac Support', 'Apple Care', 'macOs Tahoe 26 Preview', 'Apple Intelligence', 'Apps by Apple', 'Continuity',
                        'iCloud+', 'Mac for Business', 'Education'
                    ], basement: ['']
                }],
            iPad: [{
                    title: 'Explore iPad', items: ['Explore All iPad', 'iPad Pro', 'iPad Air', 'iPad', 'iPad mini',
                        'Apple Pencil', 'Keyboards'
                    ], basement: ['Compare iPad', 'Why iPad']
                }, {
                    title: 'Shop iPad', items: ['Shop iPad', 'iPad Accessories', 'Apple Trade In', 'Financing',
                        'College Student Offer'], basement: ['']
                }, {
                    title: 'More from iPad', items: ['iPad Support', 'AppleCare', 'iPadOs 26 Preview',
                        'Apple Intelligence', 'Apps by Apple', 'iCloud+', 'Education'], basement: ['']
                }],
            iPhone: [{
                    title: 'Explore iPhone', items: ['Explore All iPhone', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 16e',
                        'iPhone 15'], basement: ['Compare iPhone', 'Switch from Android']
                }, {
                    title: 'Shop iPhone', items: ['Shop iPhone', 'iPhone Accessories', 'Apple Trade In',
                        'Carrier Deals at Apple', 'Financing'], basement: ['']
                }, {
                    title: 'More from Iphone', items: ['iPhone Support, AppleCare, iOs 26 Preview',
                        'Apple Intelligence', 'Apps by Apple', 'iPhone Privacy', 'iCloud+', 'Wallet, Pay, Card',
                        'Siri'], basement: ['']
                }],
            Watch: [{
                    title: 'Explore Watch', items: ['Explore All Apple Watch', 'Apple Watch Series 10',
                        'Apple Watch Ultra 2', 'Apple Watch SE', 'Apple Watch Nike', 'Apple Watch Hermès',
                    ], basement: ['Compare Watch', 'Why Apple Watch']
                }, {
                    title: 'Shop Watch', items: ['Shop Apple Watch', 'Apple Watch Studio', 'Apple Watch Bands',
                        'Apple Watch Accessories', 'Apple Trade In', 'Financing'
                    ], basement: ['']
                }, {
                    title: 'More from Watch', items: ['Apple Watch Support', 'AppleCare', 'watchOs 26 Preview',
                        'Apple Watch For Your Kids', 'Apps by Apple', 'Apple Fitness+'
                    ], basement: ['']
                }],
            Vision: [{
                    title: 'Explore Vision', items: ['Explore Apple Vision Pro'], basement: ['Tech Specs']
                }, {
                    title: 'Shop Vision', items: ['Shop Apple Vision Pro', 'Apple Vision Pro Accessories',
                        'Book a Demo', 'Financing'], basement: ['']
                }, {
                    title: 'More from Vision', items: ['Apple Vsiion Pro Support', 'AppleCare', 'visionOs 26 Preview'],
                    basement: ['']
                }],
            AirPods: [{
                    title: 'Explore AirPods', items: ['Explore All AirPods', 'AirPods 4', 'AirPods Pro 2', 'AirPods Max'],
                    basement: ['Compare AirPods']
                }, {
                    title: 'Shop AirPods', items: ['Shop AirPods', 'AirPods Accessories'], basement: ['']
                }, {
                    title: 'More from AirPods', items: ['AirPods Support', 'AppleCare', 'Hearing Health', 'Apple Music'],
                    basement: ['']
                }],
            TVandHome: [{
                    title: 'Explore TV & Home', items: ['Explore TV & Home', 'Apple TV 4K', 'HomePod',
                        'HomePod mini'], basement: ['']
                }, {
                    title: 'Shop TV & Home', items: ['Shop Apple TV 4K', 'Shop HomePod', 'Shop HomePod mini',
                        'Shop Siri Remote', 'TV & Home Accessories'], basement: ['']
                },
                {
                    title: 'More from TV & Home', items: ['Apple TV Support', 'HomePod Support', 'AppleCare for Apple TV',
                        'AppleCare for HomePod', 'Apple TV app', 'Apple TV+', 'Home app', 'Apple Music', 'Siri', 'AirPlay'
                    ], basement: ['']
                }],
            Entertainment: [{
                    title: 'Explore Entertainment', items: ['Apple One', 'Apple TV+', 'Apple Music', 'Apple Arcade',
                        'Apple Fitness', 'Apple News+', 'Apple Podcasts', 'Apple Books', 'App Store'], basement: ['']
                }, {
                    title: 'Support', items: ['Apple TV+ Support', 'Apple Music Support'], basement: ['']
                }],
            Accessories: [{
                    title: 'Shop Accessories', items: ['Shop All Accessories', 'Mac', 'iPad', 'Apple Watch', 'Apple Vision Pro',
                        'AirPods', 'TV & Home'], basement: ['']
                }, {
                    title: 'Explore Accessories', items: ['Made by Apple', 'Beast by Dr. Dre', 'AirTag', 'Assitive Technologies'],
                    basement: ['']
                }],
            Support: [{
                    title: 'Explore Support', items: ['iPhone', 'Mac', 'iPad', 'Watch', 'Apple Vision Pro', 'AirPods',
                        'Music', 'TV'], basement: ['Explore Support']
                }, {
                    title: 'Get Help', items: ['Community', 'Check Coverage', 'Repair'], basement: ['']
                }, {
                    title: 'Helpful Topics', items: ['Get AppleCare', 'Apple Account and Password', 'Billing & Subscriptions',
                        'Accessibility'], basement: ['']
                }]
        };
        const div_titles = document.createElement('div');
        if (menu) {
            site_menu[menu].forEach((item, index) => {
                // 1 titles(shop, quick links, other...)
                const titles_ = document.createElement('div');
                const titles_span = document.createElement('span');
                div_titles.classList.add('block_titles');
                titles_span.textContent = item.title;
                titles_.classList.add('titles');
                titles_span.classList.add('titles_span');
                titles_.appendChild(titles_span);
                div_titles.appendChild(titles_);
                item.items.forEach((i) => {
                    let shop_links = document.createElement('span');
                    shop_links.classList.add('shopLinks');
                    console.log(i);
                    shop_links.textContent = i;
                    switch (index) {
                        case 0:
                            titles_.appendChild(shop_links);
                            break;
                        case 1:
                            titles_.appendChild(shop_links);
                            break;
                        case 2:
                            titles_.appendChild(shop_links);
                            break;
                    }
                });
                console.log(index);
            });
            titles_fragment.appendChild(div_titles);
            titles_fragment.classList.add('main_block');
            box_store.appendChild(titles_fragment);
        }
    }
    const exit = document.getElementsByClassName('exit')[0];
    const container_box = document.getElementById('container_box');
    const main_title = document.getElementsByClassName('marquee_block')[0];
    const main_price = document.getElementsByClassName('first_price')[0];
    exit.addEventListener('click', () => {
        try {
            container_box.remove();
            main_title.classList.add('bottom_');
            main_price.classList.add('bottom_1');
            console.log(container_box);
        }
        catch (_a) {
            console.log(Error);
        }
    });
});
