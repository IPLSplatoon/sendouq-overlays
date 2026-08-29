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
            ${this.getBottomBarCard(this.getGlobeIcon(), "links")}
            ${this.getBottomBarCard(this.getMicIcon(), "casters")}
            ${this.getBottomBarCard(this.getMusicIcon(), "music")}
        </bottom-bar>
        `
    }
    
    private getBottomBarCard(icon: TemplateResult, id: string): TemplateResult {
        return html`
        <div class="card" id="bottom-card-${id}">
            ${icon}
            <div class="text-wrapper">
                <fitted-text class="title" max-width="335" id="${id}-title"></fitted-text>
                <fitted-text class="subtitle" max-width="335" id="${id}-subtitle"></fitted-text>
            </div>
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

    private getGlobeIcon(): TemplateResult {
        return html`
        <svg class="icon" width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M33 24C33 26.0812 32.8875 28.0875 32.6906 30H15.3094C15.1031 28.0875 15 26.0812 15 24C15 21.9188 15.1125 19.9125 15.3094 18H32.6906C32.8969 19.9125 33 21.9188 33 24ZM35.7 18H47.2406C47.7375 19.9219 48 21.9281 48 24C48 26.0719 47.7375 28.0781 47.2406 30H35.7C35.8969 28.0688 36 26.0625 36 24C36 21.9375 35.8969 19.9312 35.7 18ZM46.2562 15H35.3156C34.3781 9.00937 32.5219 3.99375 30.1312 0.7875C37.4719 2.72813 43.4437 8.05313 46.2469 15H46.2562ZM32.2781 15H15.7219C16.2937 11.5875 17.175 8.56875 18.2531 6.12188C19.2375 3.90938 20.3344 2.30625 21.3937 1.29375C22.4438 0.3 23.3156 0 24 0C24.6844 0 25.5562 0.3 26.6062 1.29375C27.6656 2.30625 28.7625 3.90938 29.7469 6.12188C30.8344 8.55938 31.7062 11.5781 32.2781 15ZM12.6844 15H1.74375C4.55625 8.05313 10.5188 2.72813 17.8688 0.7875C15.4781 3.99375 13.6219 9.00937 12.6844 15ZM0.759375 18H12.3C12.1031 19.9312 12 21.9375 12 24C12 26.0625 12.1031 28.0688 12.3 30H0.759375C0.2625 28.0781 0 26.0719 0 24C0 21.9281 0.2625 19.9219 0.759375 18ZM18.2531 41.8688C17.1656 39.4313 16.2937 36.4125 15.7219 33H32.2781C31.7062 36.4125 30.825 39.4313 29.7469 41.8688C28.7625 44.0812 27.6656 45.6844 26.6062 46.6969C25.5562 47.7 24.6844 48 24 48C23.3156 48 22.4438 47.7 21.3937 46.7063C20.3344 45.6938 19.2375 44.0906 18.2531 41.8781V41.8688ZM12.6844 33C13.6219 38.9906 15.4781 44.0063 17.8688 47.2125C10.5188 45.2719 4.55625 39.9469 1.74375 33H12.6844ZM46.2562 33C43.4437 39.9469 37.4813 45.2719 30.1406 47.2125C32.5312 44.0063 34.3781 38.9906 35.325 33H46.2562Z" fill="var(--color-text-accent)"/>
        </svg>
        `;
    }

    private getMicIcon(): TemplateResult {
        return html`
        <svg class="icon" width="33" height="48" viewBox="0 0 33 48" fill="none">
            <path d="M16.32 0C11.4055 0 7.41818 4.03125 7.41818 9V24C7.41818 28.9688 11.4055 33 16.32 33C21.2345 33 25.2218 28.9688 25.2218 24V9C25.2218 4.03125 21.2345 0 16.32 0ZM4.45091 20.25C4.45091 19.0031 3.45873 18 2.22545 18C0.992182 18 0 19.0031 0 20.25V24C0 32.3531 6.13855 39.2531 14.0945 40.35V43.5H9.64364C8.41036 43.5 7.41818 44.5031 7.41818 45.75C7.41818 46.9969 8.41036 48 9.64364 48H16.32H22.9964C24.2296 48 25.2218 46.9969 25.2218 45.75C25.2218 44.5031 24.2296 43.5 22.9964 43.5H18.5455V40.35C26.5015 39.2531 32.64 32.3531 32.64 24V20.25C32.64 19.0031 31.6478 18 30.4145 18C29.1813 18 28.1891 19.0031 28.1891 20.25V24C28.1891 30.6281 22.8758 36 16.32 36C9.76418 36 4.45091 30.6281 4.45091 24V20.25Z" fill="var(--color-text-accent)"/>
        </svg>
        `;
    }

    private getMusicIcon(): TemplateResult {
        return html`
        <svg class="icon" width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M46.7857 0.595625C47.545 1.15807 47.9949 2.05797 47.9949 3.00475V9.75403V34.5014C47.9949 38.6447 43.9641 42.0006 38.9959 42.0006C34.0277 42.0006 29.9968 38.6447 29.9968 34.5014C29.9968 30.3581 34.0277 27.0022 38.9959 27.0022C40.0458 27.0022 41.0582 27.1522 41.9956 27.4334V13.7849L17.9981 20.9841V40.5008C17.9981 44.6441 13.9673 48 8.99905 48C4.03083 48 0 44.6441 0 40.5008C0 36.3575 4.03083 33.0016 8.99905 33.0016C10.0489 33.0016 11.0613 33.1516 11.9987 33.4328V18.7531V12.0038C11.9987 10.6821 12.8705 9.51031 14.136 9.12598L44.1328 0.126925C45.0421 -0.144922 46.0264 0.0238104 46.7857 0.595625Z" fill="var(--color-text-accent)"/>
        </svg>
        `;
    }
}
