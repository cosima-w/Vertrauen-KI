// Stories für die UI-Icons — FigCraft-Exporte aus „Masterarbeit - Desktop - 73":
//   close (Node 185), minimize (Node 194), maximize (Node 178), check-circle (Node 209).
// Einsatzorte: TopicModal (Schließen/Vergrößern/Verkleinern), BadgesOverlay (Schließen),
// Game 9 + Game 10 (blauer Haken als check-circle).
import iconClose from "../assets/icons/close.svg";
import iconMinimize from "../assets/icons/minimize.svg";
import iconMaximize from "../assets/icons/maximize.svg";
import iconCheckCircle from "../assets/icons/check-circle.svg";

export default {
  title: 'UI/Icons',
  parameters: {
    layout: 'centered',
  },
};

const iconStory = (src, label) => ({
  render: () => ({
    template: `
      <figure style="margin: 0; text-align: center; font-family: sans-serif;">
        <img src="${src}" alt="${label}" width="40" height="40" style="display: block;" />
        <figcaption style="margin-top: 8px; font-size: 12px; color: #666;">${label}</figcaption>
      </figure>`,
  }),
});

export const Schliessen = iconStory(iconClose, 'close — Schließen (TopicModal, BadgesOverlay)');

export const Minimieren = iconStory(iconMinimize, 'minimize — Overlay verkleinern (TopicModal)');

export const Maximieren = iconStory(iconMaximize, 'maximize — Große Ansicht öffnen (TopicModal)');

export const HakenBlau = iconStory(iconCheckCircle, 'check-circle — blauer Haken (Game 9, Game 10)');

// Alle vier Icons nebeneinander, mit Node-Referenz aus der FigCraft-Datei.
export const Uebersicht = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 32px; align-items: flex-end; font-family: sans-serif; padding: 8px;">
        <figure style="margin: 0; text-align: center;">
          <img src="${iconClose}" alt="close" width="40" height="40" style="display: block;" />
          <figcaption style="margin-top: 8px; font-size: 12px; color: #666;">close<br>Node 185</figcaption>
        </figure>
        <figure style="margin: 0; text-align: center;">
          <img src="${iconMinimize}" alt="minimize" width="40" height="40" style="display: block;" />
          <figcaption style="margin-top: 8px; font-size: 12px; color: #666;">minimize<br>Node 194</figcaption>
        </figure>
        <figure style="margin: 0; text-align: center;">
          <img src="${iconMaximize}" alt="maximize" width="40" height="40" style="display: block;" />
          <figcaption style="margin-top: 8px; font-size: 12px; color: #666;">maximize<br>Node 178</figcaption>
        </figure>
        <figure style="margin: 0; text-align: center;">
          <img src="${iconCheckCircle}" alt="check-circle" width="40" height="40" style="display: block;" />
          <figcaption style="margin-top: 8px; font-size: 12px; color: #666;">check-circle<br>Node 209</figcaption>
        </figure>
      </div>`,
  }),
};

// So sieht der Einsatz im TopicModal aus (weiße Karte, Button = nur Klickfläche).
export const ImKontext = {
  render: () => ({
    template: `
      <div style="padding: 24px; background: #fdf6f1; font-family: sans-serif;">
        <div style="position: relative; width: 320px; height: 130px; background: #fff; border-radius: 20px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);">
          <button type="button" aria-label="Große Ansicht öffnen"
            style="position: absolute; left: 16px; top: 18px; width: 42px; height: 42px; padding: 0; border: none; background: none; border-radius: 10px; cursor: pointer; box-shadow: 0 3px 12px rgba(224, 103, 60, 0.16);">
            <img src="${iconMaximize}" alt="" width="42" height="42" style="display: block; width: 100%; height: 100%;" />
          </button>
          <button type="button" aria-label="Schließen"
            style="position: absolute; top: 12px; right: 15px; width: 35px; height: 35px; padding: 0; border: none; background: none; cursor: pointer;">
            <img src="${iconClose}" alt="" width="35" height="35" style="display: block; width: 100%; height: 100%;" />
          </button>
          <span style="position: absolute; left: 70px; top: 78px; color: #999; font-size: 13px;">TopicModal-Ecke</span>
        </div>
      </div>`,
  }),
};
