// Slide Components - Web Components for HTML Presentation Framework
// 统一的页头页脚组件系统

// 页头组件
class SlideHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['title', 'subtitle', 'type'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const title = this.getAttribute('title') || '';
        const subtitle = this.getAttribute('subtitle') || '';
        const type = this.getAttribute('type') || 'default';

        this.shadowRoot.innerHTML = `
            <style>
                .header {
                    width: 100%;
                    background: linear-gradient(135deg, rgba(30, 64, 175, 0.95), rgba(6, 182, 212, 0.95));
                    color: white;
                    padding: 25px 60px;
                    margin: 0;
                    border-radius: 0;
                    box-sizing: border-box;
                }

                .header.hero {
                    padding: 60px;
                    text-align: center;
                    min-height: 300px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                }

                .header.minimal {
                    padding: 15px 60px;
                }

                h1 {
                    font-size: 42px;
                    font-weight: 700;
                    margin: 0;
                    font-family: 'Noto Sans SC', sans-serif;
                }

                .header.hero h1 {
                    font-size: 64px;
                    margin-bottom: 30px;
                }

                .header.minimal h1 {
                    font-size: 32px;
                }

                .subtitle {
                    font-size: 28px;
                    margin-top: 15px;
                    opacity: 0.9;
                    font-weight: 400;
                    font-family: 'Noto Sans SC', sans-serif;
                }

                .header.hero .subtitle {
                    font-size: 28px;
                    margin-top: 0;
                    margin-bottom: 40px;
                }

                .header.minimal .subtitle {
                    font-size: 18px;
                    margin-top: 5px;
                }
            </style>
            <div class="header ${type}">
                <h1>${title}</h1>
                ${subtitle ? `<div class="subtitle">${subtitle}</div>` : ''}
            </div>
        `;
    }
}

// 页脚组件
class SlideFooter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['text', 'page', 'total', 'logo'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const text = this.getAttribute('text') || '';
        const page = this.getAttribute('page') || '';
        const total = this.getAttribute('total') || '';
        const logo = this.getAttribute('logo') || '';

        this.shadowRoot.innerHTML = `
            <style>
                .footer {
                    width: 100%;
                    background: rgba(30, 64, 175, 0.1);
                    border-top: 2px solid rgba(30, 64, 175, 0.2);
                    padding: 15px 60px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    color: #374151;
                    font-family: 'Noto Sans SC', sans-serif;
                    font-size: 14px;
                    box-sizing: border-box;
                }

                .footer-left {
                    display: flex;
                    align-items: center;
                }

                .footer-right {
                    display: flex;
                    align-items: center;
                }

                .logo {
                    height: 24px;
                    margin-right: 10px;
                }

                .page-info {
                    color: #6b7280;
                    font-weight: 500;
                }
            </style>
            <div class="footer">
                <div class="footer-left">
                    ${logo ? `<img src="${logo}" alt="Logo" class="logo">` : ''}
                    <span>${text}</span>
                </div>
                <div class="footer-right">
                    ${page && total ? `<span class="page-info">${page} / ${total}</span>` : ''}
                </div>
            </div>
        `;
    }
}

// 内容容器组件
class SlideContent extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['layout', 'padding'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const layout = this.getAttribute('layout') || 'default';
        const padding = this.getAttribute('padding') || '60px';

        this.shadowRoot.innerHTML = `
            <style>
                .content {
                    flex: 1;
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    padding: ${padding};
                    box-sizing: border-box;
                    font-family: 'Noto Sans SC', sans-serif;
                }

                .content.center {
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                }

                .content.top {
                    justify-content: flex-start;
                    align-items: flex-start;
                }

                .content.hero {
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    background: linear-gradient(135deg, rgba(30, 64, 175, 0.95), rgba(6, 182, 212, 0.95));
                    color: white;
                    padding: 60px;
                }

                /* 通用样式 */
                ::slotted(h2) {
                    font-size: 36px;
                    color: #1d4ed8;
                    margin-bottom: 30px;
                    font-weight: 700;
                }

                ::slotted(h3) {
                    font-size: 28px;
                    color: #3b82f6;
                    margin-bottom: 20px;
                    font-weight: 600;
                }

                ::slotted(p) {
                    font-size: 20px;
                    line-height: 1.6;
                    color: #374151;
                    margin-bottom: 20px;
                }

                .content.hero ::slotted(p) {
                    color: white;
                    opacity: 0.9;
                }

                ::slotted(.highlight) {
                    color: #3b82f6;
                    font-weight: 600;
                    background: #f0f2ff;
                    padding: 2px 6px;
                    border-radius: 4px;
                    border: 1px solid #7986cb;
                }

                ::slotted(.steps) {
                    font-size: 24px;
                    color: #374151;
                    line-height: 1.7;
                    width: 100%;
                }

                ::slotted(.step) {
                    margin-bottom: 35px;
                    display: flex;
                    align-items: flex-start;
                }

                ::slotted(.step-number) {
                    background: #1d4ed8;
                    color: white;
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    margin-right: 20px;
                    flex-shrink: 0;
                    margin-top: 2px;
                }

                ::slotted(.step-content) {
                    flex: 1;
                }
            </style>
            <div class="content ${layout}">
                <slot></slot>
            </div>
        `;
    }
}

// 注册组件
customElements.define('slide-header', SlideHeader);
customElements.define('slide-footer', SlideFooter);
customElements.define('slide-content', SlideContent);