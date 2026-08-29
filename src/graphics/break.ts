import { LitElement, TemplateResult, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import 'fitted-text';
import {initCasters, initLinks, initMainScene, initMusic, initNextMatch, initSceneSwitcher, initScore, initStages, initTeams, initTopBar, initBracket} from './break/exports';
import { getSiteLogo } from './helpers/siteLogo';

//static assets
import sendouQLogo from './assets/sendouqlogo.png'; 
import iplStreamed from './assets/ipl-streamed.png';
import iplLogo from './assets/ipl-logo.webp';

//styles
import '@tourneyview/renderer/css/base.css';
import './styles/global.css';
import './styles/break/break.css';
import './styles/break/topBar.css';
import './styles/break/bottomBar.css';
import './styles/break/mainScene.css';
import './styles/break/teamsScene.css';
import './styles/break/stageScene.css';
import './styles/break/bracket.css';
import './styles/break/casters.css';

@customElement('nodecg-graphic')
export class Break extends LitElement {

    render(): TemplateResult {
        return html`
            ${this.getTopBar()}
            ${this.getLoadingBar()}
            ${this.getBottomBar()}
            ${this.getMainScene()}
            ${this.getTeamsScene()}  
            ${this.getStageScene()}
            ${this.getBracketScene()}
            ${this.getCasterScene()}
        `;
    }

    firstUpdated() {
        initNextMatch();
        initMainScene();
        initSceneSwitcher();
        initStages();
        initScore();
        initTeams();
        initTopBar();
        initLinks();
        initCasters();
        initMusic();
        initBracket();
    }

    createRenderRoot(): Break {
        return this; // no shadow dom, allows styles to be applied to children
    }

    private getLoadingBar(): TemplateResult {
        return html`
        <div id="loading-bar"></div>
        `
    }

    private getTopBar(): TemplateResult {
        return html`
        <top-bar>
            <div class="left">
                ${getSiteLogo()}
                <div class="divider">/</div>
                <img class="text" src=${sendouQLogo}>
                
                <div class="dynamic-wrapper">
                    <div class="divider dynamic">/</div>
                    <div class="text dynamic" id="top-bar-stage"></div>
                    <div class="divider dynamic">/</div>
                    <div class="text dynamic" id="top-bar-game"></div>
                </div>
                
                <div class="dynamic-wrapper">
                    <div class="divider bracket-dynamic">/</div>
                    <div class="text bracket-dynamic" id="top-bar-bracket-name"></div>
                    <div class="divider bracket-dynamic" id="top-bar-bracket-stage-name-divider">/</div>
                    <div class="text bracket-dynamic" id="top-bar-bracket-stage-name"></div>
                </div>
            </div>
            <div class="right">
                <div class="notification-dot-wrapper">
                    <span class="notification-dot" id="top-bar-notification-dot">
                        <span class="pulse"></span>
                        <span class="dot"></span>
                    </span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                    </svg>    
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="settings-icon">
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <img src="${iplLogo}">
            </div>
        </top-bar>
        `
    }
    
    private getBottomBar(): TemplateResult {
        return html`
        <bottom-bar>
            ${this.getBottomBarCard("bracket", 370, 'Bracket:')}
            ${this.getBottomBarCard("music", 420, this.getMusicIcon())}
        </bottom-bar>
        `
    }
    
    private getBottomBarCard(id: string, maxSubtitleWidth: number, title: string | TemplateResult = '', subtitle = ''): TemplateResult {
        return html`
        <div class="card" id="bottom-card-${id}">
            <div class="title" id="${id}-title">${title}</div>
            <fitted-text class="subtitle" max-width="${maxSubtitleWidth}" id="${id}-subtitle" text="${subtitle}"></fitted-text>
        </div>
        `
    }

    private getMainScene(): TemplateResult {
        return html`
        <main-scene class="scene">
            <div class="stretch-wrapper">
                <div class="container title scene-switch" id="title-wrapper">
                    <img class="icon" src=${sendouQLogo}>
                    <div class="text" id="break-title"></div>
                </div>
                <div class="container brighter break-text scene-switch" id="flavor-wrapper">
                    <fitted-text align="center" max-width="1200" id="break-flavor-text"></fitted-text>
                </div>
                <div class="next-wrapper scene-switch" id="next-match-wrapper">
                    <div class="container brighter next">Next</div> 
                    <div class="container match">
                        <fitted-text class="name" max-width="800" id="next-match-name"></fitted-text>
                        <fitted-text class="teams" max-width="800" id="next-match-teams"></fitted-text>
                        <div class="stage-wrapper" id="next-match-stages"></div>
                    </div>
                </div>
            </div>
            <img class="ipl-streamed scene-switch" src=${iplStreamed}>
        </main-scene>
        `;
    }

    private getTeamsScene(): TemplateResult {
        return html`
        <teams-scene class="scene">
            <div class="teams-wrapper">
                ${this.getTeamCard("left")}
                <div class="vs container brighter scene-switch">VS</div>
                ${this.getTeamCard("right")}
            </div>
            <div class="info-wrapper scene-switch">
                <div class="score left container brighter" id="teams-score-left">0</div>
                <div class="next-wrapper container" id="next-stage"></div>
                <div class="score right container brighter" id="teams-score-right">0</div>
            </div>
        </teams-scene>
        `
    }

    private getTeamCard(side: "left" | "right"): TemplateResult {
        return html`
        <div class="team-card ${side} container scene-switch" id="team-card-${side}">
            <div class="name">
                <fitted-text id="team-${side}-name" max-width="476" text="Team Name"></fitted-text>
            </div>
            <div class="players" id="team-${side}-players"></div>
            <div class="icon-wrapper">
                <img class="icon" id="team-${side}-icon">
            </div>
        </div>
        `;
    }

    private getStageScene(): TemplateResult {
        return html`
        <stage-scene class="scene">
            <div class="teams-wrapper">
                ${this.getStageTeamCard("left")}
                ${this.getStageTeamCard("right")}
            </div>
            <div class="stages-wrapper" id="stages-wrapper"></div>
        </stage-scene>
        `;
    }

    private getStageTeamCard(side: "left" | "right"): TemplateResult {
        return html`
        <div class="team-card ${side} scene-switch">
            <div class="name container">
                <fitted-text align="${side}" id="stage-team-${side}-name" max-width="314" text="Team Name"></fitted-text>
            </div>
            <div class="score container brighter" id="stage-team-${side}-score">0</div>
        </div>
        `
    }

    private getBracketScene(): TemplateResult {
        return html`
        <bracket-scene class="scene">
            
        </bracket-scene>
        `;
    }

    private getCasterScene(): TemplateResult {
        return html`
        <caster-scene class="scene">
            <div id="caster-layout" />
        </caster-scene>
        `;
    }

    private getMusicIcon(): TemplateResult {
        return html`
        <svg class="icon" viewBox="0 0 48 48" fill="none">
            <path d="M46.7857 0.595625C47.545 1.15807 47.9949 2.05797 47.9949 3.00475V9.75403V34.5014C47.9949 38.6447 43.9641 42.0006 38.9959 42.0006C34.0277 42.0006 29.9968 38.6447 29.9968 34.5014C29.9968 30.3581 34.0277 27.0022 38.9959 27.0022C40.0458 27.0022 41.0582 27.1522 41.9956 27.4334V13.7849L17.9981 20.9841V40.5008C17.9981 44.6441 13.9673 48 8.99905 48C4.03083 48 0 44.6441 0 40.5008C0 36.3575 4.03083 33.0016 8.99905 33.0016C10.0489 33.0016 11.0613 33.1516 11.9987 33.4328V18.7531V12.0038C11.9987 10.6821 12.8705 9.51031 14.136 9.12598L44.1328 0.126925C45.0421 -0.144922 46.0264 0.0238104 46.7857 0.595625Z" fill="var(--color-text-accent)"/>
        </svg>
        `;
    }
}
