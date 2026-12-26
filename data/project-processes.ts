import type { Project } from "@/types";

export const projectProcesses: Record<string, { id: string; title: string; stages: readonly { name: string; control: string; surface: string }[] }> = {
  "ced-plant-automation": {
    id: "ced-process",
    title: "Explore the CED coating process in 3D",
    stages: [
      { name: "Pretreatment", control: "The PLC sequences cleaning and checks station readiness before transfer.", surface: "tank" },
      { name: "CED coating", control: "The PLC coordinates immersion and coating. The HMI displays the active stage and alarms.", surface: "tank" },
      { name: "Post-rinse", control: "The PLC sequences rinsing and checks downstream readiness before release.", surface: "tank" },
      { name: "Oven curing", control: "The control system monitors oven readiness and coordinates transfer through curing.", surface: "machine" },
    ],
  },
  "zinc-nickel-electroplating": {
    id: "project-process",
    title: "Explore the plating sequence in 3D",
    stages: [
      { name: "Choose cycle", control: "The operator selects a production or rework cycle on the HMI.", surface: "machine" },
      { name: "Select tank", control: "The PLC determines the destination tank from the selected sequence.", surface: "tank" },
      { name: "Transfer barrel", control: "The transporter performs the pick-and-place movement for the selected destination.", surface: "machine" },
      { name: "Run plating stage", control: "The controls coordinate the selected stage with heater and temperature-controller integration.", surface: "tank" },
    ],
  },
  "core-shooter-automation": {
    id: "project-process",
    title: "Explore the core-shooter sequence in 3D",
    stages: [
      { name: "Select mode", control: "The HMI lets the operator select automatic or manual operation.", surface: "machine" },
      { name: "Check interlocks", control: "The PLC checks input states and machine interlocks before advancing the sequence.", surface: "machine" },
      { name: "Shoot the core", control: "The PLC coordinates pneumatic outputs during the core-shooting sequence.", surface: "press" },
      { name: "Complete cycle", control: "Machine feedback lets the controller confirm the step and prepare for the next cycle.", surface: "machine" },
    ],
  },
  "automatic-car-wash": {
    id: "project-process",
    title: "Explore the car-wash sequence in 3D",
    stages: [
      { name: "Detect vehicle", control: "Radar, ultrasonic and proximity inputs provide feedback to the wash controller.", surface: "wash" },
      { name: "Position gantry", control: "The PLC coordinates movement along the X and Y axes.", surface: "wash" },
      { name: "Run wash cycle", control: "The controller sequences washing, motor operation and actuator movements.", surface: "tank" },
      { name: "Complete cycle", control: "Interlocks and audio or visual alerts support operator supervision.", surface: "wash" },
    ],
  },
};

export function getProjectProcess(project: Project) {
  return projectProcesses[project.slug];
}
