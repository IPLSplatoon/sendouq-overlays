import { html, TemplateResult } from 'lit';

export function getSiteLogo(): TemplateResult {
    return html`
        <div class="site-logo">
            <span class="site-logo-s">S</span>
            <span class="site-logo-ink">ink</span>
        </div>
    `;
}
