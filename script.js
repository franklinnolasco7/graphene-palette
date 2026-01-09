const palettes = {
    dark: {
        accents: [
            { name: 'Graphite', hex: '#939496' },
            { name: 'Rose', hex: '#d4a5b8' },
            { name: 'Pink', hex: '#e5a0c8' },
            { name: 'Mauve', hex: '#C7AECE' },
            { name: 'Red', hex: '#e86b6b' },
            { name: 'Maroon', hex: '#c57884' },
            { name: 'Peach', hex: '#e8b089' },
            { name: 'Yellow', hex: '#e8d089' },
            { name: 'Green', hex: '#89c98f' },
            { name: 'Teal', hex: '#6eb8b8' },
            { name: 'Sky', hex: '#5BBEF5' },
            { name: 'Sapphire', hex: '#76ABE9' },
            { name: 'Blue', hex: '#7d94d4' },
            { name: 'Lavender', hex: '#a89bd4' },
            { name: 'Purple', hex: '#7066B0' },
            { name: 'Magenta', hex: '#B63286' }
        ],
        text: [
            { name: 'Text', hex: '#F4F4F4' },
            { name: 'Subtext 1', hex: '#e8e8e8' },
            { name: 'Subtext 0', hex: '#c0c0c0' },
            { name: 'Overlay 2', hex: '#939496' },
            { name: 'Overlay 1', hex: '#6e7072' },
            { name: 'Overlay 0', hex: '#52545a' }
        ],
        surfaces: [
            { name: 'Surface 2', hex: '#3a3c40' },
            { name: 'Surface 1', hex: '#2f3136' },
            { name: 'Surface 0', hex: '#27292D' }
        ],
        backgrounds: [
            { name: 'Base', hex: '#1B1B1B' },
            { name: 'Mantle', hex: '#121212' },
            { name: 'Crust', hex: '#0a0a0a' }
        ]
    },
    light: {
        accents: [
            { name: 'Graphite', hex: '#6e7072' },
            { name: 'Rose', hex: '#a67589' },
            { name: 'Pink', hex: '#c76b9d' },
            { name: 'Mauve', hex: '#9d7ba8' },
            { name: 'Red', hex: '#d93838' },
            { name: 'Maroon', hex: '#a84d5a' },
            { name: 'Peach', hex: '#d9845a' },
            { name: 'Yellow', hex: '#d9a93d' },
            { name: 'Green', hex: '#4d9e54' },
            { name: 'Teal', hex: '#3d8f8f' },
            { name: 'Sky', hex: '#0d8fd9' },
            { name: 'Sapphire', hex: '#4a8bd4' },
            { name: 'Blue', hex: '#4d6bb3' },
            { name: 'Lavender', hex: '#7d6eb3' },
            { name: 'Purple', hex: '#5a4d8f' },
            { name: 'Magenta', hex: '#8f1f5e' }
        ],
        text: [
            { name: 'Text', hex: '#1a1a1a' },
            { name: 'Subtext 1', hex: '#2a2a2a' },
            { name: 'Subtext 0', hex: '#4a4a4a' },
            { name: 'Overlay 2', hex: '#6e7072' },
            { name: 'Overlay 1', hex: '#939496' },
            { name: 'Overlay 0', hex: '#b0b0b0' }
        ],
        surfaces: [
            { name: 'Surface 2', hex: '#d0d0d0' },
            { name: 'Surface 1', hex: '#e0e0e0' },
            { name: 'Surface 0', hex: '#e8e8e8' }
        ],
        backgrounds: [
            { name: 'Base', hex: '#f5f5f5' },
            { name: 'Mantle', hex: '#fafafa' },
            { name: 'Crust', hex: '#ffffff' }
        ]
    }
};

let theme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', theme);

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex) {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function createCard(color, delay) {
    const card = document.createElement('div');
    card.className = 'color-card';
    card.style.animationDelay = `${delay}ms`;

    const rgb = hexToRgb(color.hex);
    const hsl = hexToHsl(color.hex);

    card.innerHTML = `
        <div class="swatch" style="background: ${color.hex}"></div>
        <div class="info">
            <div class="name">${color.name}</div>
            <div class="format-toggle">
                <button class="format-btn active" data-format="hex">HEX</button>
                <button class="format-btn" data-format="rgb">RGB</button>
                <button class="format-btn" data-format="hsl">HSL</button>
            </div>
            <div class="value" data-hex="${color.hex}" data-rgb="${rgb}" data-hsl="${hsl}">${color.hex}</div>
        </div>
    `;

    const formatBtns = card.querySelectorAll('.format-btn');
    const valueEl = card.querySelector('.value');

    formatBtns.forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            formatBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const format = btn.dataset.format;
            valueEl.textContent = valueEl.dataset[format];
        };
    });

    card.onclick = () => {
        const currentValue = valueEl.textContent;
        navigator.clipboard.writeText(currentValue);
        const toast = document.getElementById('toast');
        toast.textContent = `Copied ${currentValue}!`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    };

    return card;
}

function loadPalette() {
    const p = palettes[theme];
    const containers = {
        accents: document.getElementById('accents'),
        text: document.getElementById('text'),
        surfaces: document.getElementById('surfaces'),
        backgrounds: document.getElementById('backgrounds')
    };

    Object.keys(containers).forEach(key => {
        containers[key].innerHTML = '';
        p[key].forEach((color, i) => {
            setTimeout(() => {
                containers[key].appendChild(createCard(color, i * 30));
            }, 0);
        });
    });
}

const sunIcon = `
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
`;

const moonIcon = `
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
`;

function updateThemeIcon() {
    document.getElementById('themeIcon').innerHTML = theme === 'dark' ? sunIcon : moonIcon;
    document.getElementById('themeText').textContent = theme === 'dark' ? 'Light' : 'Dark';
}

document.getElementById('themeToggle').onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon();
    loadPalette();
};

updateThemeIcon();
loadPalette();
