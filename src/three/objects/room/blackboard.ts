import { Box3, Mesh } from "three";
import { raycast } from "../../utils/raycast";
import { playSound } from "../../../features/sounds/utils/sounds";
import { openCvModal } from "../../../composables/useCvModal";

import type { ClickableBox3 } from "../../types";

let mesh: Mesh | null = null;
let box3: ClickableBox3 | null = null;

const handleClick = () => {
  playSound("click");
  openCvModal();
};

const init = (_mesh: Mesh) => {
  mesh = _mesh;

  box3 = new Box3().setFromObject(mesh);
  box3.onClick = handleClick;
  box3.hoverSound = "hover";

  raycast.boxesToCheck.push(box3);
};

const tick = () => {
  if (!mesh || !box3) return;

  // The room group can be scaled/moved/rotated by scroll-driven scene
  // transitions, so the clickable box has to be recomputed every frame
  // to stay aligned with the blackboard mesh.
  box3.setFromObject(mesh);
};

const destroy = () => {
  if (box3) {
    raycast.boxesToCheck.splice(raycast.boxesToCheck.indexOf(box3), 1);
  }
  box3 = null;
  mesh = null;
};

export const blackboard = {
  init,
  tick,
  destroy,
};
