export const servicePages = [
  {
    slug: "iiot-solutions",
    anchor: "industrial-iot",
    name: "Industrial IoT (IIoT) Solutions",
    title: "Industrial IoT & IIoT Company in Coimbatore | VEYON",
    description: "Connect industrial machines and PLCs with IIoT gateways, machine data acquisition, live dashboards and alerts from VEYON in Coimbatore.",
    introduction: "Industrial IoT (IIoT) connects machines, controllers and sensors to software so manufacturing teams can see what is happening on the shop floor. VEYON Automation & IIoT engineers machine connectivity and data acquisition solutions for factories in Coimbatore and across Tamil Nadu.",
    sections: [
      { title: "Machine connectivity and data acquisition", text: "We assess the available machine interfaces and identify which PLC signals, sensor readings and production events are needed. Edge gateways collect and transfer relevant data into monitoring applications." },
      { title: "Live dashboards and machine alerts", text: "We turn collected data into views of machine status, operating conditions and production information. Alerts can be configured around the conditions your team needs to investigate." },
      { title: "Integration with industrial software", text: "We design the data flow around your existing equipment and software requirements, including MES and custom dashboards. The connection method depends on the machine interface and network available at your site." },
    ],
    enquiry: "Tell us which machines you want to connect, their controller types, the data you want to collect and who needs to see it.",
    related: ["plc-automation", "cnc-machine-monitoring", "mes-solutions"],
  },
  {
    slug: "plc-automation",
    anchor: "plc-automation",
    name: "PLC Programming & Industrial Automation",
    title: "PLC Programming, HMI & SCADA in Coimbatore | VEYON",
    description: "Industrial automation engineering in Coimbatore. PLC programming, HMI design, SCADA development and electrical control panels for manufacturing equipment.",
    introduction: "VEYON Automation & IIoT develops PLC-based machine and plant control systems for industrial applications. Our work brings together controller programming, operator interfaces, SCADA development and electrical control panel engineering.",
    sections: [
      { title: "PLC programming and machine control", text: "We develop control sequences around the equipment, input and output signals, operating modes and process requirements. Engineering starts with understanding the machine operation and the conditions needed for each step." },
      { title: "HMI and SCADA development", text: "Operator screens present machine states, alarms and process information. SCADA systems provide supervisory visibility across industrial equipment, with screen and data requirements tailored to the process." },
      { title: "Electrical control panels and integration", text: "We design control panels and coordinate PLC, HMI and field wiring integration based on the equipment requirements. Testing and commissioning scope is defined for each project." },
    ],
    enquiry: "Share your machine or process description, available electrical drawings, existing controllers and desired operating sequence.",
    related: ["iiot-solutions", "cnc-machine-monitoring", "mes-solutions"],
  },
  {
    slug: "cnc-machine-monitoring",
    anchor: "machine-monitoring",
    name: "CNC & Machine Monitoring",
    title: "CNC Machine Monitoring & Data Acquisition | VEYON Coimbatore",
    description: "CNC and industrial machine monitoring solutions in Coimbatore for machine status, utilisation, production data and energy visibility.",
    introduction: "CNC machine monitoring helps manufacturers understand how machines are operating throughout a shift. VEYON develops monitoring and data acquisition solutions around available machine signals, production information and energy data.",
    sections: [
      { title: "Machine status and utilisation", text: "Monitoring can distinguish available running and stopped states and record operating time. Machine interfaces and signals are assessed beforehand to establish what information can be collected reliably." },
      { title: "Production and energy visibility", text: "Machine data can be presented in dashboards for production teams. Where suitable measurement data is available, energy monitoring can help teams compare operating conditions and consumption." },
      { title: "Connecting equipment to reporting systems", text: "Data acquisition and industrial connectivity can support production reports or MES integration. The scope depends on CNC controller interfaces, machine models and your network environment." },
    ],
    enquiry: "Tell us the CNC machine types, controller models, number of machines and the information you want to monitor.",
    related: ["iiot-solutions", "mes-solutions", "plc-automation"],
  },
  {
    slug: "mes-solutions",
    anchor: "mes",
    name: "Manufacturing Execution Systems (MES)",
    title: "MES Software & Production Management | VEYON Coimbatore",
    description: "Manufacturing execution systems and production management software for real-time production tracking, downtime analysis, OEE and shift reports.",
    introduction: "A manufacturing execution system (MES) helps production teams record and understand shop-floor activity. VEYON develops industrial software for production tracking, downtime analysis and reporting based on manufacturing workflows.",
    sections: [
      { title: "Production tracking and shift reporting", text: "We design software around the production information required by operators and supervisors, including output and shift records. Data can come from connected equipment or operator inputs, depending on the process." },
      { title: "Downtime and OEE analysis", text: "Production reports can help teams examine downtime and Overall Equipment Effectiveness (OEE) using the available production, time and quality inputs. Definitions and data requirements are agreed for each implementation." },
      { title: "Integration with machines and business systems", text: "MES applications can be connected to industrial machine data and business software where suitable interfaces are available. Integration scope is planned around your existing workflows and systems." },
    ],
    enquiry: "Describe your production workflow, current reporting method, machine data sources and the reports required by your team.",
    related: ["cnc-machine-monitoring", "iiot-solutions", "plc-automation"],
  },
] as const;

export function servicePageHref(anchor: string) {
  const page = servicePages.find((entry) => entry.anchor === anchor);
  return page ? "/services/" + page.slug : "/services#" + anchor;
}
