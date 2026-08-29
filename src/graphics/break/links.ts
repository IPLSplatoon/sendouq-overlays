import { tournamentData } from '../helpers/replicants';

export function initLinks(){
    const e = {
        bracketTitle: document.getElementById("bracket-title") as FittedText,
        bracketSubtitle: document.getElementById("bracket-subtitle") as FittedText,
    }

    NodeCG.waitForReplicants(tournamentData).then(() => {
        tournamentData.on('change', (newValue) => {
            const url = newValue!.meta.url;
            if (url == null) {
                e.bracketSubtitle.text = '';
            } else {
                e.bracketSubtitle.text = url
                    .replaceAll('https://', '')
                    .replaceAll('http://', '')
                    .replaceAll('/brackets', '');
            }
        });
    });
}
