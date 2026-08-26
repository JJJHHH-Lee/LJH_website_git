/*
    ============================================
    你的第一个网站 —— script.js
    JavaScript 负责定义网页的【行为与交互】，
    就像给房子装上电路和开关——
    让东西可以动起来、响应用户的操作。

    你可以在浏览器中按下 F12 打开"开发者工具"，
    切换到 Console（控制台）标签页，
    看到下面 console.log() 输出的信息。
    ============================================
*/

/*
    console.log() 是开发者的好帮手！
    它会在浏览器控制台打印信息，帮助我们调试代码。
    用户看不到这些信息（除非他们也打开开发者工具）。
    试试打开浏览器的 F12 → Console 看看这条消息。
*/
console.log('🎉 欢迎来到你的第一个网站！');
console.log('💡 提示：按 F12 打开开发者工具，切换到 Console 标签页可以看到这些消息。');


/*
    ============================================
    功能一：动态更新页脚年份
    ============================================

    我们不想每年手动修改页脚的版权年份。
    让 JavaScript 自动获取当前年份并更新它！
*/

// 获取页脚中 id="current-year" 的元素
const yearElement = document.getElementById('current-year');
/*
    document.getElementById() 是最常用的 DOM 方法之一。
    DOM = Document Object Model（文档对象模型），
    它是浏览器把 HTML 转换成 JavaScript 可以操作的"对象树"。

    这行代码的意思是："在整个文档中，找到 id 为 'current-year' 的元素"。
    找到后，把它存到 yearElement 变量里。
*/

// 如果找到了这个元素，就把它的内容设置为当前年份
if (yearElement) {
    /*
        这是一个"安全检查"。
        如果某天我们不小心删掉了 HTML 中的那个元素，
        代码不会报错，而是静默跳过。
        这是一个好习惯！
    */
    yearElement.textContent = new Date().getFullYear();
    /*
        new Date() 创建一个日期对象，代表"现在"。
        .getFullYear() 获取当前年份（如 2026）。

        .textContent 改变元素的文字内容。
        和 .innerHTML 的区别：
        - textContent：只改纯文字，安全
        - innerHTML：可以插入 HTML 标签，但要小心 XSS 攻击
    */
    console.log('✅ 页脚年份已更新为：' + new Date().getFullYear());
}


/*
    ============================================
    功能二：导航栏滚动效果
    ============================================

    当用户向下滚动页面时，导航栏会添加阴影，
    让用户清楚地看到导航栏和内容的分界。
*/

const navbar = document.querySelector('.navbar');
/*
    querySelector() 比 getElementById 更灵活，
    它可以使用任何 CSS 选择器来查找元素。
    '.navbar' 就是 CSS 的类选择器——选 class="navbar" 的元素。
*/

// 监听滚动事件
window.addEventListener('scroll', function() {
    /*
        addEventListener 是 JavaScript 事件处理的核心方法。
        语法：元素.addEventListener('事件名', 回调函数)

        这里的意思是："当用户滚动窗口时，执行这个函数"。

        常见的事件：
        - 'click'：点击
        - 'scroll'：滚动
        - 'keydown'：按下键盘
        - 'mouseenter'：鼠标进入
        - 'submit'：表单提交
        - ...还有很多
    */

    if (navbar) {
        if (window.scrollY > 200) {
            /*
                window.scrollY 返回页面垂直滚动了多少像素。
                0 = 在顶部，越大 = 滚得越远。

                如果滚动超过 50 像素，就给导航栏加上 'scrolled' 类。
            */
            navbar.classList.add('scrolled');
            /*
                classList 是用来操作 CSS 类的工具。
                - .add('类名')：添加一个类
                - .remove('类名')：移除一个类
                - .toggle('类名')：有就移除，没有就添加
                - .contains('类名')：检查是否有这个类
            */
        } else {
            // 回到顶部时，移除 'scrolled' 类
            navbar.classList.remove('scrolled');
        }
    }
});


/*
    ============================================
    功能三：点击导航链接后的平滑处理
    ============================================

    因为导航栏是固定在顶部的（position: fixed），
    当我们跳转到某个 section 时，
    section 的顶部会被导航栏挡住一部分。

    这个功能会在跳转后稍微调整滚动位置，
    确保内容不被导航栏遮挡。
*/

// 选中所有的导航链接
const navLinks = document.querySelectorAll('.nav-links a');
/*
    querySelectorAll 选中【所有】匹配的元素，
    返回一个 NodeList（类似数组），可以遍历。
*/

navLinks.forEach(function(link) {
    /*
        forEach 遍历 NodeList 中的每一项。
        对每个导航链接都绑定点击事件。
    */
    link.addEventListener('click', function(event) {
        /*
            点击事件的处理函数。
            event 参数包含了关于这次点击的所有信息。

            但是不要阻止默认行为！
            我们已经在 CSS 中设置了 scroll-behavior: smooth，
            浏览器的默认锚点跳转已经自带平滑效果了。
        */

        // 获取目标 section 的 id
        const targetId = this.getAttribute('href');
        /*
            this 指向被点击的那个链接元素。
            .getAttribute('href') 获取 href 属性的值。
            比如点击"关于我"，targetId 就是 '#about'。
        */

        console.log('🔗 导航到：' + targetId);
        // 在控制台打印导航信息，帮助调试


        /*
            关于移动端的优化：
            在小屏幕上，导航链接占空间较大，
            点击后自动关闭移动端菜单会更好。
            这里预留了扩展空间，以后可以做移动端菜单。
        */
    });
});


/*
    ============================================
    功能四：技能卡片渐进式出现动画
    ============================================

    使用 Intersection Observer API——
    当元素进入可视区域时触发动画。
    这是比监听 scroll 事件更高效的方式！

    Intersection Observer 就像在你指定的元素上
    装了一个"探测器"，当元素进入或离开屏幕时通知你。
*/

/*
    这个函数会检查浏览器是否支持 IntersectionObserver，
    不支持就跳过（不影响旧浏览器正常使用）。
*/
if ('IntersectionObserver' in window) {
    /*
        创建观察器。
        构造函数有两个参数：
        1. 回调函数——当被观察的元素进入/离开屏幕时调用
        2. 配置对象——定义"进入"的条件
    */
    const observer = new IntersectionObserver(
        function(entries) {
            /*
                entries 是一个数组，包含所有"状态发生变化"的元素。
            */
            entries.forEach(function(entry) {
                /*
                    如果元素进入了可视区域（和视口有交叉）...
                    isIntersecting = 正在交叉（可见）
                */
                if (entry.isIntersecting) {
                    // 给元素添加 'visible' 类
                    entry.target.classList.add('visible');
                    /*
                        添加了 visible 类后，CSS 可以做渐入动画。
                        你可以在 styles.css 中添加：
                        .skill-card { opacity: 0; transform: translateY(30px); }
                        .skill-card.visible { opacity: 1; transform: translateY(0); transition: ... }
                    */
                }
            });
        },
        {
            threshold: 0.15,
            /*
                threshold: 0.15
                表示当元素 15% 的部分进入屏幕时触发回调。
                0 = 刚碰到屏幕边缘就触发
                1 = 整个元素都进入才触发

                设为 0.15 让动画在元素刚露头时就启动，
                用户看到的效果更好。
            */
            triggerOnce: false
            /*
                注意：IntersectionObserver 原生不支持 triggerOnce。
                如果想只触发一次，需要在回调中 unobserve。
                见下面的实现。
            */
        }
    );

    // 选中所有技能卡片和项目卡片，让它们被观察
    const cards = document.querySelectorAll('.skill-card, .project-card');

    cards.forEach(function(card) {
        // 初始状态：透明并向下偏移
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        // 开始观察
        observer.observe(card);
        /*
            observe() 告诉观察器："帮我盯着这个元素！"
        */
    });

    /*
        为了只触发一次动画，我们换一种方式——
        重写上面的逻辑，让卡片出现后停止被观察。
    */
    // 先断开之前的观察器，重新创建一个
    observer.disconnect();

    const onceObserver = new IntersectionObserver(
        function(entries, obs) {
            /*
                注意第二个参数 obs —— 就是观察器本身！
                这样可以在回调中操作它。
            */
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // 动画已触发，停止观察这个元素
                    obs.unobserve(entry.target);
                    /*
                        unobserve() 让观察器不再关心这个元素。
                        这样动画只触发一次，不会反复播放。
                    */
                }
            });
        },
        { threshold: 0.15 }
    );

    // 重新开始观察所有卡片
    cards.forEach(function(card) {
        onceObserver.observe(card);
    });

    console.log('👀 IntersectionObserver 已启动，共观察 ' + cards.length + ' 个卡片元素');
} else {
    // 旧浏览器降级处理：直接显示所有卡片，不做动画
    console.log('⚠️ 浏览器不支持 IntersectionObserver，跳过滚动动画');
    const cards = document.querySelectorAll('.skill-card, .project-card');
    cards.forEach(function(card) {
        card.classList.add('visible');
    });
}


/*
    ============================================
    功能五：简单的问候（根据时间）
    ============================================

    根据当前时间显示不同的问候语。
    早上、下午、晚上各有不同。
*/

function getGreeting() {
    /*
        function 关键字定义一个函数。
        函数是可重复使用的代码块。
    */
    const hour = new Date().getHours();
    /*
        .getHours() 获取当前小时（0-23）。
    */

    if (hour < 6) {
        return '夜深了 🌙';
    } else if (hour < 12) {
        return '早上好 ☀️';
    } else if (hour < 18) {
        return '下午好 🌤️';
    } else {
        return '晚上好 🌙';
    }
}

console.log('🕐 ' + getGreeting() + '！当前时间：' + new Date().toLocaleTimeString('zh-CN'));
/*
    toLocaleTimeString('zh-CN') 将时间格式化为中文格式，如 "14:30:25"。
*/


/*
    ============================================
    🎯 扩展练习（可以尝试的挑战）：

    1. 把 getGreeting() 的问候语显示在页面上
       提示：document.querySelector('.hero h1')

    2. 添加一个"返回顶部"按钮
       提示：window.scrollTo({ top: 0, behavior: 'smooth' })

    3. 做一个暗黑模式切换开关
       提示：document.body.classList.toggle('dark-mode')

    4. 给联系方式的按钮添加点击计数器
       提示：用变量记录点击次数，存在 localStorage 里

    5. 让技能卡片的进度条动起来
       提示：用 CSS transition + JS 设置宽度
    ============================================
*/


// 当整个页面加载完成后执行的初始化代码
window.addEventListener('DOMContentLoaded', function() {
    /*
        DOMContentLoaded 事件在 HTML 完全加载和解析后触发，
        不需要等待图片、样式表等资源加载完成。
        比 window.onload 更早触发。
    */
    console.log('✅ 页面 DOM 加载完成，一切就绪！');
    console.log('🚀 你的网站已经可以工作了！在浏览器中打开 index.html 查看效果。');
    console.log('📝 现在你可以修改 index.html 中的文字，把它变成你自己的内容！');
});




/*
    ============================================
    功能七：手风琴画廊（React Bits AccordionGallery 官方版转译）
    原组件是 React + GSAP，本站是纯 HTML/CSS/JS——
    用原生 JS + GSAP CDN 1:1 转译官方源码（组件文档 + 源码见 Q&A 47）。
    依赖：使用本功能的页面需在 script.js 前引入 GSAP：
    <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
    ============================================
*/
(function initAccordionGallery() {
    const root = document.getElementById('accordion-gallery');
    if (!root) return;                  // 只有放了画廊容器的页面才执行
    if (typeof gsap === 'undefined') return;  // GSAP 没加载（CDN 失败等）就静默跳过

    /* ===== ★ 画廊配置：换图片/标题只改这里 ★ =====
       image: 图片地址（网络地址或本地路径，例如 'quanzhou/cover.jpg'）
       label: 面板展开时显示的标题
       link : 面板链接，'#' 表示不跳转
       alt  : 图片的说明文字（无障碍）
       想增加面板：复制一行 { ... }, 加到数组里即可 */
    const ITEMS = [
        { image: 'quanzhou/cover.jpg', label: 'Quanzhou' },
        { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#', alt: 'Ridgeline 山脊' },
        { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls',     link: '#', alt: 'Falls 瀑布' },
        { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour',   link: '#', alt: 'Harbour 港湾' },
        { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline',   link: '#', alt: 'Skyline 天际线' }
    ];

    /* ===== 效果参数（与官方组件 props 表一一对应，名字一致） ===== */
    const OPTIONS = {
        defaultIndex: 2,          // 初始展开第几张（从 0 数起）
        accentColor: '#ffffff',   // 标题色条和焦点环颜色
        overlayColor: '#060010',  // 底部渐变 + 收起面板压暗的颜色
        textColor: '#ffffff',     // 标题文字颜色
        height: 460,              // 整行高度（px）
        gap: 10,                  // 面板间距（px）
        radius: 16,               // 面板圆角（px）
        expandRatio: 0.52,        // 展开面板占整行的比例（0.2 ~ 0.9）
        orientation: 'horizontal',// 'horizontal' 横排 或 'vertical' 竖排
        duration: 0.6,            // 展开/收起动画时长（秒）
        ease: 'power3.out',       // GSAP 缓动曲线
        parallax: 0.5,            // 图片漂移强度（0 = 关闭）
        tilt: 8,                  // 收起面板的 3D 倾斜角度（度）
        stagger: 0.06,            // 色条和文字先后出现的时间差（秒）
        trigger: 'hover',         // 'hover' 悬停展开 或 'click' 点击展开
        showLabels: true,         // 是否显示标题（色条 + 文字）
        grayscale: true           // 收起面板去色（false = 一直彩色）
    };

    const vertical = OPTIONS.orientation === 'vertical';
    const count = ITEMS.length;
    let active = Math.min(Math.max(OPTIONS.defaultIndex, 0), count - 1);
    const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 把配置写进 CSS 变量（对应官方组件根节点 style 里的变量） */
    root.classList.toggle('accordion-gallery--vertical', vertical);
    root.style.setProperty('--ag-accent', OPTIONS.accentColor);
    root.style.setProperty('--ag-overlay', OPTIONS.overlayColor);
    root.style.setProperty('--ag-text', OPTIONS.textColor);
    root.style.setProperty('--ag-gap', OPTIONS.gap + 'px');
    root.style.setProperty('--ag-radius', OPTIONS.radius + 'px');
    root.style.height = vertical ? Math.round(OPTIONS.height * 1.6) + 'px' : OPTIONS.height + 'px';

    /* 面板引用：供动画使用 */
    const panelRefs = [], mediaRefs = [], barRefs = [], textRefs = [];
    let tl = null;        // 当前的 GSAP 时间线（新动画前先杀掉旧的）
    let firstRun = true;  // 首次渲染不播动画，直接到位
    let mediaSize = 320;  // 图片窗口尺寸（漂移计算用）

    /* ===== 生成面板（结构和官方组件完全一致） ===== */
    ITEMS.forEach(function (item, i) {
        const hasLink = item.link && item.link !== '#';
        const panel = document.createElement(hasLink ? 'a' : 'div');
        panel.className = 'ag-panel';
        panel.style.borderRadius = OPTIONS.radius + 'px';
        panel.setAttribute('role', 'listitem');
        panel.tabIndex = 0;                              // 可以用 Tab 键聚焦
        panel.setAttribute('aria-label', item.label || '');
        if (hasLink) panel.href = item.link;

        const alt = item.alt || item.label || '';
        let html =
            '<span class="ag-panel__frame">' +
                '<span class="ag-panel__media">' +
                    '<img src="' + item.image + '" alt="' + alt + '" draggable="false">' +
                '</span>' +
                '<span class="ag-panel__overlay" aria-hidden="true"></span>' +
            '</span>';
        if (OPTIONS.showLabels) {
            html += '<span class="ag-panel__label" aria-hidden="true">' +
                '<span class="ag-panel__bar"></span>' +
                '<span class="ag-panel__text">' + item.label + '</span>' +
            '</span>';
        }
        panel.innerHTML = html;

        root.appendChild(panel);
        panelRefs[i] = panel;
        mediaRefs[i] = panel.querySelector('.ag-panel__media');
        barRefs[i] = OPTIONS.showLabels ? panel.querySelector('.ag-panel__bar') : null;
        textRefs[i] = OPTIONS.showLabels ? panel.querySelector('.ag-panel__text') : null;

        /* ===== 交互（与官方 handleEnter / handleClick / handleKeyDown 一致） ===== */
        if (OPTIONS.trigger === 'hover') {
            panel.addEventListener('mouseenter', function () { setActive(i); });
        }
        panel.addEventListener('click', function (e) {
            if (i !== active) e.preventDefault();   // 第一次点击只展开，不跳转
            setActive(i);
        });
        panel.addEventListener('focus', function () { setActive(i); });
        panel.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((i + 1) % count);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((i - 1 + count) % count);
            }
        });
    });

    /* ===== 布局动画（转译官方 applyLayout：
       一条 GSAP 时间线并行驱动所有面板的展开/倾斜/漂移/标题） ===== */
    function applyLayout(animate) {
        const r = Math.min(Math.max(OPTIONS.expandRatio, 0.2), 0.9);
        const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;

        if (tl) tl.kill();          // 旧动画没播完就换成新的
        const dur = animate && !prefersReduced ? OPTIONS.duration : 0;
        tl = gsap.timeline();

        panelRefs.forEach(function (panel, i) {
            if (!panel) return;
            const isActive = i === active;
            const media = mediaRefs[i], bar = barRefs[i], text = textRefs[i];

            // 面板：展开的占 expandRatio，收起的 3D 倾斜（左边左倾、右边右倾）
            const rot = isActive ? 0 : (i < active ? OPTIONS.tilt : -OPTIONS.tilt);
            const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };
            tl.to(panel, Object.assign({ flexGrow: isActive ? grow : 1 }, rotProp, {
                duration: dur, ease: OPTIONS.ease
            }), 0);

            // 图片：随面板变宽漂移 + 去色/压暗（GSAP 直接动画 CSS 变量）
            if (media) {
                const drift = Math.max(-1.5, Math.min(1.5, active - i));
                const shift = drift * OPTIONS.parallax * mediaSize * 0.06;
                const gray = OPTIONS.grayscale ? (isActive ? 0 : 1) : 0;
                tl.to(media, {
                    xPercent: -50,
                    yPercent: -50,
                    x: vertical ? 0 : (isActive ? 0 : shift),
                    y: vertical ? (isActive ? 0 : shift) : 0,
                    '--ag-gray': gray,
                    '--ag-dim': isActive ? 0 : 0.35,
                    duration: dur,
                    ease: OPTIONS.ease
                }, 0);
            }

            // 标题（色条 + 文字）：展开时错峰浮现，收起时左移淡出
            if (OPTIONS.showLabels && bar && text) {
                if (isActive) {
                    tl.to([bar, text], {
                        opacity: 1, x: 0, duration: dur, ease: OPTIONS.ease,
                        stagger: prefersReduced ? 0 : OPTIONS.stagger
                    }, 0);
                } else {
                    tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease: OPTIONS.ease }, 0);
                }
            }
        });
    }

    /* ===== 测量：图片窗口尺寸（供漂移计算用），窗口变化时自动重算 ===== */
    function measure() {
        const rect = root.getBoundingClientRect();
        const total = vertical ? rect.height : rect.width;
        const usable = Math.max(total - OPTIONS.gap * (count - 1), 120);
        const r = Math.min(Math.max(OPTIONS.expandRatio, 0.2), 0.9);
        const size = Math.max(140, usable * r * 1.22);
        mediaSize = size;
        root.style.setProperty('--ag-media-size', size + 'px');
        applyLayout(!firstRun);
    }

    function setActive(i) {
        if (i === active || i < 0 || i >= count) return;
        active = i;
        applyLayout(true);
    }

    measure();
    firstRun = false;
    window.addEventListener('resize', measure);
})();


/* =============================================
   功能八：Logo 循环 (LogoLoop)
   仿 React Bits LogoLoop 组件——logo 无限横向滚动
   ============================================= */
(() => {
    // ★ 在这里改内容，两种写法：
    //   ① 文字/emoji：{ icon: '🧱', text: 'HTML', href: '' }
    //   ② 自己的 SVG 图片：{ src: 'github.svg', text: 'GitHub', href: '' }
    //      （src 只需写文件名，图片放在 my_website/images/ 文件夹，
    //        任何页面的位置都能正确找到——页脚已应用到全站所有页面）
    //      href 可留空，留空则不可点击；有 href 会在新标签页打开
    const ITEMS = [
        { src: 'github.svg', text: 'GitHub', href: '' },
        { src: 'wechat.svg', text: 'WeChat', href: '' },
        { src: 'gmail.svg', text: 'Gmail', href: '' },
        { src: 'douyin.svg', text: 'douyin', href: '' }
    ];

    // ★ 参数设置（对应 React 版 Props）
    const OPTIONS = {
        speed: 35,          // 滚动速度（像素/秒），越大越快
        direction: 'left',  // 滚动方向：left / right
        hoverSpeed: 0,      // 鼠标悬停时的速度：0 = 完全暂停
        scaleOnHover: true, // 悬停时是否放大
    };
    // 注：gap（间距）和 logoHeight（大小）在 styles.css 第十八部分的
    //     --logoloop-gap / --logoloop-logoHeight 里改，两个文件保持数值一致即可

    const container = document.getElementById('logoloop');
    if (!container) return;            // 页面没有该容器就跳过（其他页面无副作用）

    // 自动定位 images 目录：script.js 在 js/ 里，图片在旁边的 images/ 里。
    // 用 script 标签解析后的绝对路径推导——页面在不同深度的文件夹里都不会 404
    const scriptEl = document.querySelector('script[src$="script.js"]');
    const IMAGE_DIR = scriptEl
        ? scriptEl.src.slice(0, scriptEl.src.lastIndexOf('/')).replace(/\/js$/, '/images/')
        : '';

    const COPIES = 4;                  // 列表重复份数，保证覆盖最宽的屏幕
    const SMOOTH_TAU = 0.25;           // 速度平滑时间常数（越小到位越快）

    // 生成轨道：4 份相同列表首尾相接
    const track = document.createElement('div');
    track.className = 'logoloop__track';
    for (let c = 0; c < COPIES; c++) {
        const list = document.createElement('ul');
        list.className = 'logoloop__list';
        list.setAttribute('role', 'list');
        if (c > 0) list.setAttribute('aria-hidden', 'true');  // 副本对屏幕阅读器隐藏
        ITEMS.forEach(item => {
            const li = document.createElement('li');
            li.className = 'logoloop__item';
            li.setAttribute('role', 'listitem');
            // 两种内容：有 src 就用图片（SVG 等），否则用 emoji/文字
            let content;
            if (item.src) {
                content = document.createElement('img');
                content.src = IMAGE_DIR + item.src;   // 拼上自动定位的 images/ 目录
                content.alt = item.alt || item.text || '';
                content.draggable = false;
                // 图片旁边带上文字（和 emoji 项一样的显示风格）：
                // 有 text 时用 span 包住"图片 + 文字"并排显示
                if (item.text) {
                    const wrap = document.createElement('span');
                    wrap.className = 'logoloop__node';
                    wrap.appendChild(content);
                    wrap.appendChild(document.createTextNode(item.text));
                    content = wrap;
                }
            } else {
                content = document.createElement('span');
                content.className = 'logoloop__node';
                content.textContent = (item.icon ? item.icon + ' ' : '') + item.text;
            }
            if (item.href) {           // 有链接就包一层 <a>
                const a = document.createElement('a');
                a.className = 'logoloop__link';
                a.href = item.href;
                a.target = '_blank';
                a.rel = 'noreferrer noopener';
                a.appendChild(content);
                li.appendChild(a);
            } else {
                li.appendChild(content);
            }
            list.appendChild(li);
        });
        track.appendChild(list);
    }
    container.appendChild(track);

    // 动画：requestAnimationFrame 驱动，只改 transform（GPU 合成，不重绘）
    const baseVelocity = OPTIONS.speed * (OPTIONS.direction === 'left' ? 1 : -1);
    const hoverEnabled = OPTIONS.hoverSpeed !== undefined;
    let offset = 0, velocity = 0, lastTime = null, seqWidth = 0, hovered = false;

    function measure() {
        // 单份列表的宽度 = 一个循环周期的长度，取模后无缝衔接
        const first = track.querySelector('.logoloop__list');
        seqWidth = first ? first.offsetWidth : 0;
    }

    function animate(time) {
        if (lastTime === null) lastTime = time;
        const delta = Math.max(0, time - lastTime) / 1000;  // 毫秒转秒
        lastTime = time;

        // 速度指数平滑：悬停暂停/恢复不突兀
        const target = hovered && hoverEnabled ? OPTIONS.hoverSpeed : baseVelocity;
        velocity += (target - velocity) * (1 - Math.exp(-delta / SMOOTH_TAU));

        if (seqWidth > 0) {
            offset = (offset + velocity * delta) % seqWidth;
            track.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }
        requestAnimationFrame(animate);
    }

    measure();
    // 图片（SVG）加载完成前宽度是 0，加载完要重新测量
    // 否则首屏图片 logo 可能不滚动（直到窗口 resize）
    track.querySelectorAll('img').forEach(img => {
        if (img.complete) {
            measure();
        } else {
            img.addEventListener('load', measure, { once: true });
            img.addEventListener('error', measure, { once: true });
        }
    });
    window.addEventListener('resize', measure);   // 窗口变宽时重新测量
    track.addEventListener('mouseenter', () => { hovered = true; });
    track.addEventListener('mouseleave', () => { hovered = false; });
    requestAnimationFrame(animate);
})();


/* =============================================
   功能九：瞄准光标（TargetCursor）
   仿 React Bits TargetCursor 组件（官方版转译，GSAP 驱动）。
   跟随鼠标的十字准星：空闲时自旋，悬停在带 class="cursor-target"
   的元素上时锁定为元素四周的瞄准框（角点平滑飞入 + 视差跟随）。
   依赖：页面需在 script.js 前引入 GSAP（见 index.html 底部）。
   结构：HTML 里写死 #target-cursor 容器（4 角 + 中心点），
   本功能只负责动画与交互。
   ============================================= */
(() => {
    if (typeof gsap === 'undefined') return;   // GSAP 没加载就跳过
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // 移动端（触屏）没有光标，不启用
    const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isSmallScreen = window.innerWidth <= 768;
    const mobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i
        .test((navigator.userAgent || navigator.vendor || window.opera || '').toLowerCase());
    if ((hasTouchScreen && isSmallScreen) || mobileUA) return;

    const wrapper = document.getElementById('target-cursor');
    if (!wrapper) return;   // 只有放了容器的页面才执行

    /* ===== ★ 配置（对应官方组件 props 表，名字一致） ===== */
    const OPTIONS = {
        targetSelector: '.cursor-target',  // 悬停在这些元素上会触发瞄准锁定
        spinDuration: 2,                   // 空闲时光标自旋一圈的秒数
        hideDefaultCursor: true,           // 隐藏系统默认光标
        hoverDuration: 0.2,                // 锁定/解锁的过渡秒数
        parallaxOn: true,                  // 锁定时光标移动，角点轻微跟随（视差）
        cursorColor: '#ffffff',            // 光标颜色（中心点 + 角框）
        cursorColorOnTarget: undefined     // 锁定时的颜色（不设置 = 保持不变）
    };

    const dot = wrapper.querySelector('.target-cursor-dot');
    const corners = Array.from(wrapper.querySelectorAll('.target-cursor-corner'));
    /* 方框尺寸：cornerSize 是四角的边长（px），borderWidth 是边框粗细。
       注意：这两个值必须与 styles.css 里 .target-cursor-corner 的
       width/height 和 border 保持一致（当前都是 9px / 2px） */
    const constants = { borderWidth: 2, cornerSize: 9 };

    /* 初始颜色（CSS 变量 --tc-color 是兜底，GSAP 内联写入最终值） */
    gsap.set(corners, { borderColor: OPTIONS.cursorColor });
    gsap.set(dot, { backgroundColor: OPTIONS.cursorColor });

    /* 包含块补偿（官方 getContainingBlock / getOffset）：
       fixed 定位的元素若祖先有 transform/perspective/filter 等，
       位移不再相对视口，需要测量祖先偏移来修正 */
    const getContainingBlock = el => {
        let node = el && el.parentElement;
        while (node && node !== document.documentElement) {
            const style = getComputedStyle(node);
            if (
                style.transform !== 'none' ||
                style.perspective !== 'none' ||
                style.filter !== 'none' ||
                style.willChange.includes('transform') ||
                style.willChange.includes('perspective') ||
                style.willChange.includes('filter') ||
                /paint|layout|strict|content/.test(style.contain)
            ) return node;
            node = node.parentElement;
        }
        return null;
    };
    const getOffset = block => block
        ? { x: block.getBoundingClientRect().left + block.clientLeft,
            y: block.getBoundingClientRect().top + block.clientTop }
        : { x: 0, y: 0 };

    let containingBlock = getContainingBlock(wrapper);
    const getContainingOffset = () => getOffset(containingBlock);

    /* 初始位置：视口中心 */
    const initOff = getContainingOffset();
    gsap.set(wrapper, {
        xPercent: -50,
        yPercent: -50,
        x: window.innerWidth / 2 - initOff.x,
        y: window.innerHeight / 2 - initOff.y
    });

    /* 空闲自旋：无限循环时间线，每圈 360°（仅首页——子页面删除鼠标指针动画） */
    let spinTl = null;
    const createSpin = () => {
        if (spinTl) spinTl.kill();
        spinTl = gsap.timeline({ repeat: -1 })
            .to(wrapper, { rotation: '+=360', duration: OPTIONS.spinDuration, ease: 'none' });
    };
    createSpin();

    /* 锁定状态 */
    const strengthState = { current: 0 };  // 0~1：锁定进度（ticker 按它插值）
    let activeTarget = null;               // 当前锁定的目标元素
    let targetCorners = null;              // 目标四角（视口坐标）
    let currentLeaveHandler = null;
    let resumeTimeout = null;

    /* 光标跟随鼠标（官方 moveCursor） */
    window.addEventListener('mousemove', e => {
        const off = getContainingOffset();
        gsap.to(wrapper, {
            x: e.clientX - off.x,
            y: e.clientY - off.y,
            duration: 0.1,
            ease: 'power3.out'
        });
    });

    /* 逐帧插值：锁定时让四角贴住目标（官方 tickerFn） */
    const tickerFn = () => {
        if (!targetCorners) return;
        const strength = strengthState.current;
        if (strength === 0) return;
        const cursorX = gsap.getProperty(wrapper, 'x');
        const cursorY = gsap.getProperty(wrapper, 'y');
        corners.forEach((corner, i) => {
            const currentX = gsap.getProperty(corner, 'x');
            const currentY = gsap.getProperty(corner, 'y');
            const finalX = currentX + (targetCorners[i].x - cursorX - currentX) * strength;
            const finalY = currentY + (targetCorners[i].y - cursorY - currentY) * strength;
            const duration = strength >= 0.99 ? (OPTIONS.parallaxOn ? 0.2 : 0) : 0.05;
            gsap.to(corner, {
                x: finalX,
                y: finalY,
                duration: duration,
                ease: duration === 0 ? 'none' : 'power1.out',
                overwrite: 'auto'
            });
        });
    };

    /* 按下/松开：中心点缩小再弹回（官方 mouseDown/mouseUp）——与首页一致 */
    window.addEventListener('mousedown', () => {
        gsap.to(dot, { scale: 0.7, duration: 0.3 });
        gsap.to(wrapper, { scale: 0.9, duration: 0.2 });
    });
    window.addEventListener('mouseup', () => {
        gsap.to(dot, { scale: 1, duration: 0.3 });
        gsap.to(wrapper, { scale: 1, duration: 0.2 });
    });

    /* 计算目标四角（视口坐标，含包含块偏移补偿） */
    const computeCorners = (target, off) => {
        const rect = target.getBoundingClientRect();
        const b = constants.borderWidth, c = constants.cornerSize;
        return [
            { x: rect.left - b - off.x,          y: rect.top - b - off.y },
            { x: rect.right + b - c - off.x,     y: rect.top - b - off.y },
            { x: rect.right + b - c - off.x,     y: rect.bottom + b - c - off.y },
            { x: rect.left - b - off.x,          y: rect.bottom + b - c - off.y }
        ];
    };

    /* 锁定目标（官方 enterHandler 主体）：四角飞向目标四周 */
    const lockTarget = (target) => {
        if (activeTarget && currentLeaveHandler) {
            activeTarget.removeEventListener('mouseleave', currentLeaveHandler);
            currentLeaveHandler = null;
        }
        if (resumeTimeout) { clearTimeout(resumeTimeout); resumeTimeout = null; }
        activeTarget = target;

        /* 停掉自旋、摆正，角点先归位 */
        corners.forEach(c => gsap.killTweensOf(c, 'x,y'));
        gsap.killTweensOf(wrapper, 'rotation');
        spinTl.pause();
        gsap.set(wrapper, { rotation: 0 });

        /* 可选：锁定时的颜色过渡 */
        if (OPTIONS.cursorColorOnTarget) {
            gsap.to(corners, { borderColor: OPTIONS.cursorColorOnTarget, duration: 0.15, ease: 'power2.out' });
            gsap.to(dot, { backgroundColor: OPTIONS.cursorColorOnTarget, duration: 0.15, ease: 'power2.out' });
        }

        /* 目标四角（视口坐标，含包含块偏移补偿） */
        const off = getContainingOffset();
        const cursorX = gsap.getProperty(wrapper, 'x');
        const cursorY = gsap.getProperty(wrapper, 'y');
        targetCorners = computeCorners(target, off);

        /* 打开逐帧跟随 + 强度过渡到 1，四角飞向目标 */
        gsap.ticker.add(tickerFn);
        gsap.to(strengthState, { current: 1, duration: OPTIONS.hoverDuration, ease: 'power2.out' });
        corners.forEach((corner, i) => {
            gsap.to(corner, {
                x: targetCorners[i].x - cursorX,
                y: targetCorners[i].y - cursorY,
                duration: 0.2,
                ease: 'power2.out'
            });
        });

        /* 解锁（官方 leaveHandler） */
        const leaveHandler = () => {
            gsap.ticker.remove(tickerFn);
            activeTarget = null;
            targetCorners = null;
            gsap.set(strengthState, { current: 0, overwrite: true });

            if (OPTIONS.cursorColorOnTarget) {
                gsap.to(corners, { borderColor: OPTIONS.cursorColor, duration: 0.15, ease: 'power2.out' });
                gsap.to(dot, { backgroundColor: OPTIONS.cursorColor, duration: 0.15, ease: 'power2.out' });
            }

            /* 四角缩回中心：home 数组 = 自然状态（空闲）准星的分布位置，
               系数越小四角越聚拢、准星整体越小（用户要求缩小自然状态准星，
               1.5→1.0、0.5→0.3；锁定框大小由目标元素决定，不受影响） */
            gsap.killTweensOf(corners, 'x,y');
            const c = constants.cornerSize;
            const home = [
                { x: -c * 1.0, y: -c * 1.0 },
                { x: c * 0.3,  y: -c * 1.0 },
                { x: c * 0.3,  y: c * 0.3 },
                { x: -c * 1.0, y: c * 0.3 }
            ];
            const tl = gsap.timeline();
            corners.forEach((corner, i) => tl.to(corner, { x: home[i].x, y: home[i].y, duration: 0.3, ease: 'power3.out' }, 0));

            /* 50ms 后恢复自旋：从当前角度平滑接续到下一圈 */
            resumeTimeout = setTimeout(() => {
                if (!activeTarget) {
                    const norm = ((gsap.getProperty(wrapper, 'rotation') % 360) + 360) % 360;
                    spinTl.kill();
                    gsap.to(wrapper, {
                        rotation: norm + 360,
                        duration: OPTIONS.spinDuration * (1 - norm / 360),
                        ease: 'none',
                        onComplete: createSpin
                    });
                }
                resumeTimeout = null;
            }, 50);

            if (currentLeaveHandler) {
                target.removeEventListener('mouseleave', currentLeaveHandler);
                currentLeaveHandler = null;
            }
        };
        currentLeaveHandler = leaveHandler;
        target.addEventListener('mouseleave', leaveHandler);
    };

    /* 锁定（官方 enterHandler）：mouseover 冒泡时向上找最近的匹配元素 */
    window.addEventListener('mouseover', e => {
        let node = e.target;
        let target = null;
        while (node && node !== document.body) {
            if (node.matches && node.matches(OPTIONS.targetSelector)) { target = node; break; }
            node = node.parentElement;
        }
        if (!target || target === activeTarget) return;
        lockTarget(target);
    }, { passive: true });

    /* 滚动时检查目标是否还在光标下（官方 scrollHandler） */
    window.addEventListener('scroll', () => {
        if (!activeTarget) return;
        const off = getContainingOffset();
        const mouseX = gsap.getProperty(wrapper, 'x') + off.x;
        const mouseY = gsap.getProperty(wrapper, 'y') + off.y;
        const el = document.elementFromPoint(mouseX, mouseY);
        const stillOver = el && (el === activeTarget || el.closest(OPTIONS.targetSelector) === activeTarget);
        if (!stillOver && currentLeaveHandler) currentLeaveHandler();
    }, { passive: true });

    /* 窗口变化后重算包含块 */
    window.addEventListener('resize', () => { containingBlock = getContainingBlock(wrapper); });

    if (OPTIONS.hideDefaultCursor) document.body.style.cursor = 'none';

})();


/* =============================================
   功能十：大标题点击循环变色
   点击首页 hero 大标题或任意子页面的大标题（Blog 列表标题、
   文章标题、旅游/好玩的/好听的/好看的），文字颜色按
   白 → 灰 → 深蓝 → 白 循环（点击切换，3 次回到白色）。
   h1 不是链接，没有跳转问题，直接切色。
   ============================================= */
(() => {
    /* 首页 hero 标题 + 各子页面大标题：
       about.html 的分类标题是链接（<a class="about-section-title">），
       :not(a) 排除，避免点击变色和点击跳转冲突 */
    const titles = document.querySelectorAll(
        '.hero h1, .page-title, .article-title, .about-section-title:not(a)'
    );
    if (!titles.length) return;

    /* 颜色循环：白-灰-深蓝，点一下换一个，3 次回到白色 */
    const COLORS = ['#ffffff', '#808080', '#1a1a2e'];

    titles.forEach(function (title) {
        let idx = 0;
        title.addEventListener('click', function () {
            idx = (idx + 1) % COLORS.length;
            this.style.color = COLORS[idx];
        });
    });
})();
