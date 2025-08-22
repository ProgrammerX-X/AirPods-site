"use strict"

import { TupleTypeReference } from "../../../node_modules/typescript/lib/typescript";

// import { createSourceFile } from "typescript";

document.addEventListener("DOMContentLoaded", function () {
    const droplist = document.getElementsByClassName("hide")[0] as HTMLElement;
    const element = document.getElementsByClassName("into_country")[0] as HTMLElement;
    const global_list = document.getElementsByClassName("droplist")[0] as HTMLElement;
    const array = ["Ukraine", "Other country"];
    droplist.addEventListener("click", function () {
        const isOpen = element.classList.contains("animation_");
        let el = document.querySelector(".into_country p") as HTMLElement;
        let open_ = document.getElementById("open") as HTMLElement;
        droplist.classList.add("hide_new")
        if (isOpen) {
            element.classList.remove("animation_");
            droplist.style.borderRadius = "10px";
            open_.classList.remove("open_rotate")
            el.classList.remove("el")
            element.classList.remove("hide_new");
            element.classList.remove("to_bottom");
            el.classList.remove("style_for_p_into-country");
            droplist.classList.remove("hide_new");
            global_list.classList.remove("within_droplist");
            // 
            global_list.classList.remove("droplist_clicked");
        } else {
            element.classList.add("animation_");
            droplist.style.borderRadius = "10px 10px 0px 0px";
            el.classList.add('el');
            open_.classList.add("open_rotate");
            element.classList.add("hide_new");
            droplist.classList.add("hide_new");
            element.classList.add("to_bottom");
            el.classList.add("style_for_p_into-country")
            // 
            global_list.classList.add("within_droplist");
            global_list.classList.add("droplist_clicked");
        }

    });
    const f_item_list = document.querySelector(".droplist .hide #text") as HTMLElement;
    const s_item_list = element.querySelector("p") as HTMLElement;
    element.addEventListener("click", function () {
        if (f_item_list.textContent === array[0]) {
            f_item_list.textContent = array[1];
            s_item_list.textContent = array[0];
        } else {
            f_item_list.textContent = array[0];
            s_item_list.textContent = array[1];
        }
    })
    // const store_components = document.querySelectorAll(".list_header li");
    const box_store = document.getElementsByClassName('box_bottom')[0];
    const main_pods = document.getElementsByClassName("main_pods")[0];
    // 
    const menu_ = document.querySelectorAll('.list_header li') as NodeListOf<HTMLElement>;
    let temp_array: string[] = [];
    let sliced_array = Array.from(menu_).slice(1, menu_.length - 2);

    sliced_array.forEach((i: HTMLElement) => {
        if (i.textContent !== null) {
            temp_array.push(i.textContent.replace('&', 'and').replace(/\s/g, ''));
        }
    })

    const titles_fragment = document.createElement('div');
    sliced_array.forEach((i, index) => {
        i.addEventListener("mouseenter", () => {
            requestAnimationFrame(() => {
                document.querySelector(".list_header_hover")?.classList.remove("list_header_hover");
                i.classList.add("list_header_hover");
                box_store.classList.add("box_bottom_down");
                box_store.classList.add("box_bottom_animation_show");
                main_pods.classList.add("body_blur");
                const arr = titles_fragment.querySelectorAll('div');
                titles_fragment.classList.remove('hide_');
                arr.forEach((i) => { i.remove() })
                installLinks(temp_array[index], temp_array);
            })
        })
        box_store.addEventListener('mouseleave', () => {
            requestAnimationFrame(() => {
                i.classList.remove("list_header_hover");
                main_pods.classList.remove("body_blur");
                box_store.classList.remove("box_bottom_animation_show");
                const arr = titles_fragment.querySelectorAll('div');
                titles_fragment.classList.add('hide_');
                setTimeout(() => {
                    arr.forEach((i) => { i.remove() });
                }, 1000);
            });
        });
    })

    function installLinks(menu: string, temp_array: string[]) {
        type menu_is = typeof temp_array[number];
        type obj_menu = {
            title: string;
            items: string[];
            basement: string[];
        }

        const site_menu: Record<menu_is, obj_menu[]> = {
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
                    'iCloud+', 'Mac for Business', 'Education'], basement: ['']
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
        }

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
                    console.log(i)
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
                    console.log(index);
                });
                item.basement.forEach((i) => {
                    let basement_links = document.createElement('span');
                    basement_links.textContent = i;
                    basement_links.classList.add('basement_links');
                    titles_.appendChild(basement_links);
                })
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
            container_box!.remove();
            main_title.classList.add('bottom_');
            main_price.classList.add('bottom_1');
            console.log(container_box);
        } catch {
            console.log(Error);
        }
    });
    /* ---------------------------------- header finished ----------------------------------*/
    // carousel
    const carousel_image_array = ['image/carousel_1.jpg', 'image/carousel_2.jpg', 'image/carousel_3.jpg',
        'image/carousel_4.jpg', 'image/carousel_5.jpg'];
    const carousel_ = document.getElementsByClassName('carousel');
    const carousel_directions: string[] = ['The ultimate over-ear personal listening experience — available in five fresh colors.',
        'High-fidelity sound. Exhilarating audio with deep bass, expansive mids, and crisp highs.',
        'Pro-level Active Noise Cancellation.1 Removes unwanted noise so you can immerse yourself in the music.',
        'Over-ear design. From canopy to cushion, built for unequaled fit and comfort.',
        'USB‑C. Charging is fast and easy with the one‑cable convenience of USB‑C'
    ]
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((i) => {
            if (i.isIntersecting) {
                carousel(carousel_image_array, carousel_directions, 1);
            }
            // else {
            //     const item = document.getElementsByClassName('block_with_carousel');
            //     delete_carousel(item);
            // }
        })
    }, {
        root: null,
        threshold: 0.0,
        rootMargin: "0px 0px 0px"
    })
    observer.observe(carousel_[0]);

    function carousel(array_1: string[], array_2: string[], parameter: number) {
        const slideConfigs = [
            { divStyle: {}, spanStyle: { textAlign: 'center' } },
            { divStyle: { alignItems: 'center', justifyContent: 'start' }, spanStyle: { width: '30%', marginLeft: '5%' } },
            { divStyle: { alignItems: 'center', justifyContent: 'end', marginRight: '5%' }, spanStyle: { width: '35%' } },
            { divStyle: { alignItems: 'center', justifyContent: 'end' }, spanStyle: { width: '30%' } },
            { divStyle: {}, spanStyle: { textAlign: 'center' } },
        ];

        array_1.forEach((image, index) => {
            const carousel_element = document.createElement('div');
            carousel_element.classList.add('carousel_item');
            carousel_[0].appendChild(carousel_element);
            carousel_element.style.backgroundImage = `url(${image})`;

            const config = slideConfigs[index];
            const directionDiv = document.createElement('div');
            directionDiv.classList.add('direction_div');

            Object.assign(directionDiv.style, config.divStyle);
            if (parameter == 1) {
                const directionSpan = document.createElement('span');
                directionSpan.textContent = array_2[index];
                directionSpan.classList.add('direction_1');
                Object.assign(directionSpan.style, config.spanStyle);

                directionDiv.appendChild(directionSpan);

                const observer_ = new IntersectionObserver((entries) => {
                    entries.forEach((i) => {
                        if (i.isIntersecting) {
                            i.target.classList.add('direction_anim');
                        } else {
                            i.target.classList.remove('direction_anim');
                        }
                    })
                }, {
                    root: null,
                    threshold: 0.1,
                    rootMargin: "0px 0px -20px"
                })
                observer_.observe(directionSpan);
            }
            carousel_element.appendChild(directionDiv);
        });
    }
    function delete_carousel(item: HTMLCollectionOf<Element>) {
        Array.from(item).forEach((i) => { i.remove() })
    }
    // ---------------------------------
    const controls = document.getElementsByClassName('block_with_carousel')[0];
    controls.addEventListener('scroll', () => {

    })
    // ---------------------------------
    // const 
    // const colors_pods: Records
    function canvasReplaceDominantColor(imgSrc: string, newColor: [number, number, number], threshold = 60) {
        const img = new Image();
        const canvas = document.getElementsByClassName("pod1")[0] as HTMLCanvasElement;
        const ctx = canvas.getContext("2d")!;

        img.src = imgSrc;

        img.onload = () => {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            const dominantColor = getDominantColor(data);

            const colorDistance = (r1: number, g1: number, b1: number, r2: number, g2: number, b2: number) =>
                Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
                if (a === 0) continue;

                const distance = colorDistance(r, g, b, ...dominantColor);

                if (distance > threshold) {
                    const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
                    const dominantBrightness = 0.299 * dominantColor[0] + 0.587 * dominantColor[1] + 0.114 * dominantColor[2];
                    const avgBrightness = (brightness + dominantBrightness) / 2 || 1;
                    const factor = brightness / avgBrightness;
                    const factorClamped = Math.min(2, Math.min(0.5, factor));

                    data[i] = Math.min(255, newColor[0] * factorClamped);
                    data[i + 1] = Math.min(255, newColor[1] * factorClamped);
                    data[i + 2] = Math.min(255, newColor[2] * factorClamped);
                }
            }

            ctx.putImageData(imageData, 0, 0);
        };

        // ----------------------
        function getDominantColor(data: Uint8ClampedArray): [number, number, number] {
            const colorCount: Record<string, number> = {};
            const colorCount_min: Record<string, number> = {};
            for (let i = 0; i < data.length; i += 4) {
                const a = data[i + 3];
                if (a === 0) continue;
                const key = `${data[i]},${data[i + 1]},${data[i + 2]}`;
                colorCount[key] = (colorCount[key] || 0) + 1;
                colorCount_min[key] = (colorCount_min[key] || 0) + 1;
            }

            let dominant = "";
            let max = 0;

            let dominant_min = '';
            let min = 0;

            for (const key in colorCount) {
                if (colorCount[key] > max) {
                    dominant = key;
                    max = colorCount[key];
                }
                if (colorCount_min[key] < min) {
                    dominant_min = key;
                    min = colorCount_min[key];
                }

            }
            const rgb = dominant.split(",").map(Number);
            const rgb_min = dominant_min.split(',').map(Number);
            return ([rgb[0], rgb[1], rgb[2]] as [number, number, number]);
        }
    }

    function imagesColor() {
        const colors: [number, number, number][] = [[234, 224, 214], [106, 120, 131], [203, 194, 215], [254, 191, 160]];
        colors.forEach((color) => {
            // console.log(color)
            canvasReplaceDominantColor("image/pod1.jpg", color, 10);
        })
    }

    // imagesColor();
    function color_pods(array: string[] = ['']) {
        let array_image: string[][] = [];
        // let temp_array_: string[] = [];
        for (let i = 1; i <= 5; i++) {
            let temp_array_: string[] = [];
            for (let j = 0; j < 5; j++) {
                const image = 'url(/image/carousel_2/carousel_' + i + '_' + j + '.jpg)'
                temp_array_.push(image);
            }
            array_image.push(temp_array_);
        }
        // console.log(array_image);
        const carousel_main_block_2 = document.getElementById('carousel_2')!;

        function carousel_2() {
            const carousel_block_ = document.createElement('div');
            carousel_block_.classList.add('carousel');
            // ---
            const color_main = document.createElement('div');
            carousel_main_block_2.appendChild(color_main);

            const color_titles = ['Midnight', 'Starlight', 'Blue', 'Purple', 'Orange'];
            const title_ = document.createElement('span');
            let index_1 = 0;
            title_.classList.add('span_item');
            title_.textContent = color_titles[index_1];
            color_main.appendChild(title_);
            const color_switch = document.createElement('div');
            color_switch.classList.add('color_switch');
            color_main.classList.add('color_main');
            color_main.appendChild(color_switch);
            // const color_length = array_image.length;
            // let colors: ImageData[] = [];
            // array_image.forEach((img) => {
            //     colors.push();

            // })
            // color_check('image/carousel_2/carousel_1_0.jpg');
            let image = [['#22252a', '#2a3139'], ['#e9e1d4', '#cbbeb1'], ['#63717d', '#91a9b5'],
            ['#dad7e0', '#afa6bb'], ['#ffc09d', '#e2a48d']]
            // console.log(colors);
            image.forEach((img) => {
                const color = document.createElement('div');
                color.classList.add('color_item');
                color.style.background = "linear-gradient(to bottom, " + img[0] + " 50%, " + img[1] + " 50%)";
                color_switch.appendChild(color);
            })

            const color = document.querySelector(".color_switch > div") as HTMLElement;
            color.classList.add('color_item_border');
            const colors = document.querySelectorAll(".color_item")!;
            // const state = { index_1: 0 };

            colors.forEach((item, index) => {
                item.addEventListener("click", () => {
                    colors.forEach((el) => el.classList.remove("color_item_border"));
                    item.classList.add("color_item_border");
                    index_1 = index;
                    title_.textContent = color_titles[index_1];
                    const item_car = document.querySelectorAll('.carousel_item')!;
                    item_car.forEach((el) => el.remove());
                    createCar(index_1)
                });
            });
            function createCar(index_1: number) {
                array_image.forEach((im_arr, index) => {
                    switch (index === index_1) {
                        case true:
                            im_arr.forEach((image_final, index) => {
                                const carousel_item = document.createElement('canvas');
                                carousel_item.classList.add('carousel_item_');
                                carousel_item.classList.add('carousel_item_animation');
                                if (index === 0) {
                                    carousel_item.classList.add('carousel_item');
                                    carousel_item.style.backgroundImage = image_final;
                                    carousel_block_.appendChild(carousel_item);
                                } else {
                                    carousel_item.classList.add('carousel_item');
                                    carousel_item.style.backgroundImage = image_final;
                                    carousel_item.style.flex = '0 0 50%';
                                    carousel_item.style.scrollSnapAlign = 'start';
                                    carousel_block_.appendChild(carousel_item);
                                }
                            })
                            // carousel_item.classList.add('carousel_item_animation');
                            break;
                    }
                })
                carousel_main_block_2.appendChild(carousel_block_)
            }
            createCar(index_1);
        }
        carousel_2();
    }
    const array_ = [''];
    color_pods(array_);

    // color_check('image/carousel_2/carousel_2_0.jpg');

    function color_check(way: string, canvas_for_put_image: HTMLCanvasElement) {
        const canvas = canvas_for_put_image;
        console.log(canvas);
        // document.getElementsByClassName('carousel_item')[0] as HTMLCanvasElement;
        // const canvas_load = canvas_for_put_image;
        // const ctx_load = canvas_load.getContext('2d')!;
        const ctx = canvas.getContext('2d')!;
        const img = new Image();
        img.src = way;
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            const dominantColors = getDominantColor(data);

            // 
            const style = getComputedStyle(element);
            const width = parseInt(style.width);
            const height = parseInt(style.height);

            const new_data = new Uint8ClampedArray(width * height * 4);
            const new_data_1 = new Uint8ClampedArray(width * height * 4);

            for (let i = 0; i < new_data.length; i += 4) {
                new_data[i] = dominantColors[0][0];
                new_data[i + 1] = dominantColors[0][1];
                new_data[i + 2] = dominantColors[0][2];
                new_data[i + 3] = 255;

                new_data_1[i] = dominantColors[1][0];
                new_data_1[i + 1] = dominantColors[1][1];
                new_data_1[i + 2] = dominantColors[1][2];
                new_data_1[i + 3] = 255;
            }
            const firstColor = new ImageData(new_data, width, height);
            const secondColor = new ImageData(new_data_1, width, height);
            // console.log(dominantColors)
            // ctx_load.putImageData(firstColor, 0, 0);
            console.log(firstColor, secondColor);
            // const result: ImageData[] = [firstColor, secondColor];
            // return result
        }

    }
    function getDominantColor(data: Uint8ClampedArray): [[number, number, number], [number, number, number]] {
        const colorCount: Record<string, number> = {};

        for (let i = 0; i < data.length; i += 4) {
            const a = data[i + 3];
            if (a === 0) continue;
            const key = `${data[i]},${data[i + 1]},${data[i + 2]}`;
            colorCount[key] = (colorCount[key] || 0) + 1;
        }

        let dominant = "";
        let max = 0;

        let dominant_min = "";
        let min = Infinity;

        for (const key in colorCount) {
            if (colorCount[key] > max) {
                dominant = key;
                max = colorCount[key];
            }
            if (colorCount[key] < min) {
                dominant_min = key;
                min = colorCount[key];
            }
        }

        const rgb = dominant.split(",").map(Number) as [number, number, number];
        const rgb_min = dominant_min.split(",").map(Number) as [number, number, number];

        return [rgb, rgb_min];
    }

    function switch_() {
        const carousel_tree = document.getElementsByClassName('carousel_item_2')[0];
        const carousel_items = document.querySelectorAll('.carousel_item');
        carousel_items.forEach(() => {
            const item = document.createElement('div');
            item.classList.add('item_');
            carousel_tree.appendChild(item);
        })
        const item_ = document.querySelectorAll('.item_');
        item_.forEach((i, index) => {
            let array_item: [HTMLElement, number][] = [];
            const it = array_item[0][1]
            i.addEventListener('click', () => {
                array_item.push([i as HTMLElement, index]);
                if (item_[it]?.classList.contains('dominant_item')) {
                    item_[it].classList.remove('dominant_item');
                }
                if (array_item.length === 2) {
                    array_item.shift()
                }
                console.log(it)
                console.log(array_item);
                i.classList.add('dominant_item');
                setTimeout(() => {
                    item_[it].classList.add('dominant_item_reverse');
                }, 1000)
            })
        })
    }
    switch_();
});