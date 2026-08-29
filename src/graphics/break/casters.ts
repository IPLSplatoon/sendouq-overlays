import { activeBreakScene, casters } from '../helpers/replicants'
import { Caster, Casters } from "schemas"
import { gsap } from "gsap"
import * as _ from "lodash"
import { isBlank } from '../helpers/string';
import casterPlaceholder from '../assets/caster-placeholder.png';

export function initCasters(){
    const e = {
        layout: document.getElementById('caster-layout') as HTMLElement,
    }

    NodeCG.waitForReplicants(casters, activeBreakScene).then(() => {
        casters.on("change", (newVal: Casters, oldVal: Casters) => {
            setCastersScene(newVal, oldVal);
        });
    });

    function setCastersScene(newCasters: Casters, oldCasters: Casters | undefined) {
        const values = Object.values(newCasters);
        const newCasterIds = Object.keys(newCasters);
        const oldCasterIds = oldCasters == null ? null : Object.keys(oldCasters);
        const shouldRecreateCasterElements
            = oldCasterIds == null
            || newCasterIds.length !== oldCasterIds.length
            || newCasterIds.some((elem, i) => oldCasterIds[i] !== elem);

        if (shouldRecreateCasterElements) {
            const casterWidth = getCasterWidth(values.length);
            e.layout.innerHTML = values.reduce((result, elem, i) => {
                result += `
                <div
                   class="caster-wrapper"
                   style="--caster-width: ${casterWidth}px"
                   data-caster-id="${newCasterIds[i]}"
               >
                   <div class="caster-visual-wrapper">
                       ${getCasterVisual(elem)}
                   </div>
                   <div class="caster-nametag">
                       <fitted-text max-width="${casterWidth - 50}" text="${elem.name}" class="caster-name" align="right"></fitted-text>
                       <fitted-text 
                            max-width="${casterWidth - 50}" 
                            text="${elem.twitter} - <span class=&quot;caster-pronouns&quot;>${elem.pronouns}</span>" 
                            class="caster-twitter" 
                            align="right"
                            use-inner-html
                        ></fitted-text>
                   </div>
               </div>
            `;

                return result;
            }, '');
        } else {
            newCasterIds.forEach((casterId) => {
                const casterElem = document.querySelector(`[data-caster-id="${casterId}"]`);
                const caster = newCasters[casterId];
                const oldCaster = oldCasters[casterId];
                (casterElem.querySelector('.caster-name') as FittedText).text = caster.name;
                (casterElem.querySelector('.caster-twitter') as FittedText).text = `${caster.twitter} - <span class="caster-pronouns">${caster.pronouns}</span>`;

                if (
                    caster.videoUrl !== oldCaster.videoUrl
                    || (isBlank(caster.videoUrl) && caster.imageUrl !== oldCaster.imageUrl)
                ) {
                    casterElem.querySelector('.caster-visual-wrapper').innerHTML = getCasterVisual(caster);
                }
            });
        }
    }
}

function getCasterWidth(casterCount: number): number {
    switch (casterCount) {
        case 1:
            return 1200;
        case 2:
            return 750;
        default:
            return 625;
    }
}

function getCasterVisual(caster: Caster): string {
    if (!isBlank(caster.videoUrl)) {
        return `
           <div class="video-loader-wrapper">
               <iframe
                   allow="autoplay;camera;microphone;fullscreen;picture-in-picture;display-capture;midi;geolocation;"
                   src="${caster.videoUrl}"
                   width="1280"
                   height="720"
               ></iframe>
           </div>
        `;
    } else if (!isBlank(caster.imageUrl)) {
        return `
            <img 
                class="caster-image"
                src="${caster.imageUrl}"
            >                    
        `;
    } else {
        return `
            <img 
                class="caster-image-placeholder"
                src="${casterPlaceholder}"
            >                    
        `;
    }

}
