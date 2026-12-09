export interface EquipmentCheck { title: string; detail: string; result: string }
export interface EquipmentFaq { question: string; answer: string }
export interface EquipmentGuide {
  slug: string; name: string; group: string; title: string; summary: string; overview: string;
  commonProblems: string[]; checks: EquipmentCheck[]; stopWhen: string; tools: string[]; productQuery: string; faqs: EquipmentFaq[];
}
export const equipmentGuides: EquipmentGuide[] = [
  {
    slug: 'freezer', name: 'Freezers', group: 'Kitchen & food storage', title: 'Freezer Troubleshooting: Not Freezing, Frost, Noise & Leaks',
    summary: 'Start with temperature settings, airflow, door sealing, frost patterns, and safe checks before considering a sealed-system repair.',
    overview: 'A freezer that is warm, noisy, or building heavy frost may have an airflow, door-seal, defrost, fan, or temperature-control problem. Check the actual temperature with an appliance thermometer and compare it with the owner manual. Avoid repeatedly opening the door while diagnosing a temperature issue.',
    commonProblems: ['Freezer running but not freezing food', 'Heavy frost or ice on the interior walls', 'Water leaking or collecting under drawers', 'Clicking, buzzing, or fan noise', 'Freezer temperature fluctuating'],
    checks: [
      { title: 'Verify the temperature and settings', detail: 'Use an appliance thermometer in the center of the compartment and allow the unit time to stabilize. Confirm the control was not bumped, demo mode is off, and the recommended setting is selected.', result: 'A reliable temperature reading separates a real cooling problem from a display or setting issue.' },
      { title: 'Check door closure and gasket contact', detail: 'Make sure packages do not block the door. Inspect the gasket for tears, debris, or sections pulled away from the cabinet. Close the door on a strip of paper at several points; compare the resistance without forcing the seal.', result: 'Poor sealing lets warm, humid air enter and can cause frost and long run times.' },
      { title: 'Clear external and internal airflow paths', detail: 'Keep interior vents clear and clean only user-accessible areas described in the manual. Confirm the appliance has the required installation clearance. Do not remove sealed panels.', result: 'Blocked airflow can cause uneven temperatures even when the compressor runs.' },
      { title: 'Record the frost pattern and sounds', detail: 'Note whether frost is concentrated around the door, rear wall, or evaporator area, and whether a fan stops when the door opens. Do not dismantle an evaporator cover or touch refrigerant tubing.', result: 'The location and pattern help a technician distinguish door moisture from a defrost or sealed-system fault.' }
    ],
    stopWhen: 'Move food to safe cold storage if the compartment cannot maintain temperature. Stop and arrange service for repeated breaker trips, burning smells, damaged wiring, oil residue on refrigerant lines, or any suspected sealed-system leak. Refrigerant work is for qualified technicians.',
    tools: ['appliance-thermometer', 'flashlight-headlamp', 'digital-multimeter'],
    productQuery: "freezer appliance thermometer replacement door gasket freezer parts",
    faqs: [
      { question: 'Why is my freezer running but not freezing?', answer: 'Check the temperature setting, door seal, airflow clearance, and actual temperature first. A fan, defrost, compressor, or sealed-system fault may require model-specific service.' },
      { question: 'Is frost in a freezer normal?', answer: 'A small amount may occur in manual-defrost models. Heavy or rapidly returning frost in a frost-free freezer often points to warm-air entry or a defrost/airflow issue.' }
    ]
  },
  {
    slug: 'ice-maker', name: 'Ice Makers', group: 'Kitchen & food storage', title: 'Ice Maker Troubleshooting: No Ice, Small Cubes & Leaks',
    summary: 'Check water supply, filter condition, freezer temperature, shutoff position, and fill-tube icing before replacing an ice maker.',
    overview: 'An ice maker depends on a suitable freezer temperature, a reliable water supply, correct installation, and an unobstructed fill path. The ice maker itself is only one possible cause when production slows or stops.',
    commonProblems: ['Ice maker stopped producing ice', 'Cubes are hollow, small, or misshapen', 'Ice tastes or smells unusual', 'Water leaking around the ice maker', 'Ice clumping in the bin'],
    checks: [
      { title: 'Confirm the ice maker is enabled', detail: 'Check the arm, switch, control setting, and bin position using the model manual. Some models pause production when the bin is full or the freezer is too warm.', result: 'A disabled control or incorrectly seated bin can stop production without a failed component.' },
      { title: 'Inspect the water supply path', detail: 'Look for a kinked refrigerator supply tube and confirm the household shutoff is open. Do not loosen a pressurized connection or force a frozen tube.', result: 'Restricted flow can produce small cubes or no fill.' },
      { title: 'Check the filter and dispenser flow', detail: 'If the refrigerator has a water filter, verify it is the correct model and installed fully. Compare dispenser flow with the owner manual; replace filters on the recommended schedule.', result: 'A clogged or incorrectly installed filter can reduce water delivery to the ice maker.' },
      { title: 'Check freezer temperature and visible icing', detail: 'Measure freezer temperature and look for visible ice blocking the fill area without removing internal panels. Use only the manufacturer-approved defrost procedure.', result: 'A warm freezer or frozen fill tube can interrupt harvest and refill cycles.' }
    ],
    stopWhen: 'Shut off the water supply if a connection leaks. Stop if water reaches electrical parts, wiring is damaged, or the fill tube requires disassembly. Do not use sharp tools or heat guns to clear ice.',
    tools: ['appliance-thermometer', 'flashlight-headlamp', 'adjustable-wrench'],
    productQuery: "refrigerator ice maker water filter compatible replacement kit",
    faqs: [
      { question: 'How long should an ice maker take to make ice?', answer: 'The first batch can take several hours after installation or a power interruption. Production varies by model, freezer temperature, and water pressure; check the owner manual for the expected cycle.' },
      { question: 'Why are my ice cubes hollow?', answer: 'Low water flow, a restricted filter, low household pressure, or a partially blocked fill tube can cause underfilled cubes.' }
    ]
  },
  {
    slug: 'cooktop', name: 'Cooktops', group: 'Kitchen & cooking', title: 'Cooktop Troubleshooting: Burner, Ignition & Heating Problems',
    summary: 'Understand common electric, induction, and gas cooktop symptoms and which observations are safe to make without opening the appliance.',
    overview: 'Cooktops use different heating technologies, so the same symptom can have different causes. Identify whether the unit is gas, radiant electric, or induction before following model-specific guidance. Never remove a sealed glass surface or work on gas or high-voltage circuits as a homeowner.',
    commonProblems: ['Burner will not heat', 'Gas burner clicks but does not light', 'Induction pan is not detected', 'Cooktop shuts off or displays a fault', 'Uneven heating or repeated clicking'],
    checks: [
      { title: 'Identify the cooktop type and affected zone', detail: 'Record the model number and whether the issue affects one burner or every zone. Check the owner manual for compatible cookware and control-lock indicators.', result: 'A single-zone fault differs from a supply or control problem affecting the whole cooktop.' },
      { title: 'Check cookware and surface conditions', detail: 'For induction, use cookware the manual identifies as compatible and center it on the marked zone. For radiant glass, keep the surface clean and dry before use.', result: 'Incompatible or poorly positioned cookware can make an induction zone appear defective.' },
      { title: 'Observe gas ignition without disassembly', detail: 'If a gas burner clicks but does not light, turn the control off. Once cool, check that the burner cap is correctly seated and the visible ports are clean according to the manual.', result: 'A misaligned cap or blocked ports can interfere with ignition and flame shape.' },
      { title: 'Check controls and household power', detail: 'Confirm control lock is off and check the breaker only from a safe, dry location. Do not remove the cooktop or test wiring.', result: 'A control setting or supply interruption may affect multiple zones.' }
    ],
    stopWhen: 'If you smell gas, do not operate switches or create a flame. Leave the area and contact the gas utility or emergency services from a safe location. Stop for cracked glass, repeated breaker trips, sparking, or damaged cords; internal gas and high-voltage work requires a qualified technician.',
    tools: ['flashlight-headlamp', 'digital-multimeter', 'insulated-screwdriver-set'],
    productQuery: "cooktop burner grate element drip pan model compatible replacement",
    faqs: [
      { question: 'Why does my induction cooktop say no pan?', answer: 'The cookware may not be induction-compatible, may be too small for the zone, or may not be centered. Check the manual for pan requirements.' },
      { question: 'Why does my gas burner keep clicking?', answer: 'Moisture, a misaligned burner cap, residue around the ports, or an ignition-system issue can cause repeated clicking. Turn it off and allow it to cool before cleaning as directed.' }
    ]
  },
  {
    slug: 'range-hood', name: 'Range Hoods & Ventilation', group: 'Kitchen & cooking', title: 'Range Hood Troubleshooting: Weak Suction, Noise & Lights',
    summary: 'Check filters, duct restrictions, fan settings, backdraft dampers, and installation details when kitchen ventilation is weak or noisy.',
    overview: 'A range hood moves cooking fumes through a filter and either exhausts them outdoors or recirculates filtered air. Poor performance can come from a dirty filter, blocked duct, closed damper, incorrect installation, or a fan problem.',
    commonProblems: ['Weak suction or smoke lingering', 'Rattling or loud fan noise', 'Lights not working', 'Grease dripping from the hood', 'Air blowing back into the kitchen'],
    checks: [
      { title: 'Clean the user-removable filters', detail: 'Turn the hood off and let surfaces cool. Remove and clean metal grease filters as directed; replace disposable charcoal filters on the schedule for recirculating models.', result: 'A grease-loaded filter can restrict airflow and increase fan noise.' },
      { title: 'Confirm the fan setting and mode', detail: 'Check that the hood is set to the intended speed and whether it is ducted outdoors or configured for recirculation. Review the installation manual for the correct filter arrangement.', result: 'A recirculating hood will not exhaust air outdoors, even when operating normally.' },
      { title: 'Look for visible duct or damper obstruction', detail: 'From accessible locations only, check for a crushed flexible duct, blocked exterior vent, or damper that cannot open. Do not climb onto an unsafe roof or dismantle a powered fan.', result: 'A restriction downstream can make a working motor seem weak.' },
      { title: 'Separate lighting from fan symptoms', detail: 'If only the lights fail, check the bulb type and user-accessible connections described in the manual. Do not open the electrical housing.', result: 'Independent light and fan symptoms may have separate causes.' }
    ],
    stopWhen: 'Turn the hood off if you smell burning, see sparks, or hear the fan contacting its housing. Electrical repairs and inaccessible roof-duct work should be handled by qualified service personnel.',
    tools: ['flashlight-headlamp', 'nut-driver-set', 'digital-multimeter'],
    productQuery: "range hood grease filter charcoal filter model compatible replacement",
    faqs: [
      { question: 'Why does my range hood have poor suction?', answer: 'Dirty filters, a blocked duct, an incorrectly sized duct, a closed damper, or recirculation mode can all reduce perceived capture.' },
      { question: 'How often should I clean range hood filters?', answer: 'Follow the manufacturer schedule and clean sooner when cooking frequently or when grease buildup is visible.' }
    ]
  },
  {
    slug: 'trash-compactor', name: 'Trash Compactors', group: 'Kitchen & cleaning', title: 'Trash Compactor Troubleshooting: Will Not Start, Compact or Open',
    summary: 'Check drawer alignment, key switch, control settings, and visible obstructions before suspecting the drive mechanism.',
    overview: 'A residential trash compactor uses an interlocked drawer and a powered ram. A drawer that is not fully closed, a key switch that is off, or an overloaded bag can prevent operation. Never reach into the ram chamber or defeat an interlock.',
    commonProblems: ['Compactor will not start', 'Ram stops before completing a cycle', 'Drawer will not open', 'Unusual grinding or humming', 'Compactor runs but does not compact'],
    checks: [
      { title: 'Confirm the drawer is fully seated', detail: 'Remove any bag material caught along the drawer rails and close the drawer without forcing it. Check that the container is positioned as described in the manual.', result: 'A drawer interlock may prevent operation when the drawer is not fully closed.' },
      { title: 'Check the key switch and controls', detail: 'Confirm the key switch is in the operating position and the control lock or delay setting is not active. Keep the key away from children.', result: 'A disabled control can mimic a power or motor fault.' },
      { title: 'Reduce an overloaded or uneven load', detail: 'Follow the fill line and approved waste list. Do not place glass, pressurized containers, hot ashes, chemicals, or hazardous materials in the compactor.', result: 'An overfilled drawer or unsuitable object can obstruct the ram.' },
      { title: 'Listen for the type of failure', detail: 'Note whether the unit is silent, clicks, hums, or begins a cycle and stops. Do not remove panels or reach near the ram to investigate.', result: 'The sound and timing help distinguish an interlock, overload, or drive-system concern.' }
    ],
    stopWhen: 'Disconnect power before any user-authorized cleaning or jam procedure. Never place hands in the ram chamber, bypass drawer switches, or force the ram. Stop for grinding, burning smells, damaged wiring, or repeated breaker trips.',
    tools: ['flashlight-headlamp', 'nut-driver-set', 'digital-multimeter'],
    productQuery: "trash compactor bags replacement bags compatible",
    faqs: [
      { question: 'Can I put glass in a trash compactor?', answer: 'Only if the specific model manual explicitly permits it. Many manufacturers prohibit glass and other materials that can shatter or create sharp debris.' },
      { question: 'Why does my compactor hum but not move?', answer: 'An obstruction, overloaded drawer, interlock issue, or drive-system fault may be involved. Stop the unit rather than repeatedly cycling it.' }
    ]
  },
  {
    slug: 'water-heater', name: 'Water Heaters', group: 'Plumbing & water', title: 'Water Heater Troubleshooting: No Hot Water, Leaks & Temperature',
    summary: 'Start with safe thermostat, breaker, pilot-status, and visible-leak observations for electric and gas water heaters.',
    overview: 'Water heater symptoms depend on whether the unit is electric, gas, tankless, or heat-pump. A lack of hot water can result from a power or fuel interruption, a control setting, a tripped safety device, high demand, or a component fault. Identify the type and model before following instructions.',
    commonProblems: ['No hot water or water turns cold quickly', 'Water is too hot or temperature fluctuates', 'Popping or rumbling sounds', 'Water around the tank or drain pan', 'Tankless unit displays a fault'],
    checks: [
      { title: 'Identify the heater type and read its display', detail: 'Record the model and any displayed fault. Determine whether it is electric storage, gas storage, tankless, or heat-pump. Use the owner manual for model-specific reset and status indicators.', result: 'Different heater types use different ignition, heating, and safety systems.' },
      { title: 'Check safe external controls', detail: 'Confirm the set temperature is reasonable and note any visible status light. For electric units, check the breaker position without removing the cover. Do not open electrical access panels.', result: 'A changed setting or interrupted supply may explain the symptom.' },
      { title: 'Look for visible water and vent concerns', detail: 'Check around the tank base, drain pan, and accessible pipe joints. For gas models, observe only from a safe distance whether the vent area is visibly obstructed; do not dismantle it.', result: 'A leak at a fitting differs from water escaping through the tank or a relief line.' },
      { title: 'Record the timing and pattern', detail: 'Note whether hot water is absent everywhere, runs out faster than usual, or changes only at one faucet. A single-fixture issue may be plumbing or mixing-valve related.', result: 'The pattern helps separate heater performance from a fixture or plumbing problem.' }
    ],
    stopWhen: 'If you smell gas, leave immediately without operating switches and contact the gas utility or emergency services from a safe location. Shut off water if a leak is worsening. Do not adjust gas valves, open combustion chambers, remove electrical covers, or cap a temperature-and-pressure relief discharge. Tank, gas, and high-voltage repairs require qualified service.',
    tools: ['flashlight-headlamp', 'digital-multimeter', 'adjustable-wrench'],
    productQuery: "water heater anode rod heating element thermostat model compatible replacement",
    faqs: [
      { question: 'Why did my water heater suddenly stop making hot water?', answer: 'Possible causes include an interrupted power or fuel supply, a control or safety lockout, a failed heating component, or a plumbing issue. The exact model and heater type matter.' },
      { question: 'Is water dripping from the relief valve normal?', answer: 'Repeated discharge is not something to ignore. Do not cap the pipe; arrange qualified service to identify the cause and confirm safe operation.' }
    ]
  },
  {
    slug: 'water-softener', name: 'Water Softeners & Filters', group: 'Plumbing & water', title: 'Water Softener Troubleshooting: Hard Water, Salt Bridges & Regeneration',
    summary: 'Check bypass position, salt level, brine tank condition, regeneration settings, and filter maintenance when water quality changes.',
    overview: 'A water softener uses a resin bed and a regeneration cycle to reduce hardness. A system that appears to run but delivers hard water may be bypassed, out of salt, incorrectly programmed, or experiencing a brine or valve issue. Whole-house filters have separate flow and cartridge requirements.',
    commonProblems: ['Hard water spots return', 'Salt level does not go down', 'Salt bridge or crust in brine tank', 'Low household water pressure', 'System regenerates too often or not at all'],
    checks: [
      { title: 'Confirm the bypass valve position', detail: 'Check the external bypass handle or valve position against the owner manual. Make sure the system is not intentionally bypassed for service.', result: 'A bypassed system sends untreated water to the home.' },
      { title: 'Check salt and brine tank condition', detail: 'Verify the salt level and look for a hard crust or bridge above the water line. Follow the manufacturer instructions for clearing a bridge; do not use sharp tools near the tank or float.', result: 'A salt bridge can make the tank appear full while preventing brine production.' },
      { title: 'Review regeneration settings', detail: 'Check the clock, hardness setting, and regeneration schedule against the household water test and manual. Avoid changing advanced valve settings without the correct setup data.', result: 'Incorrect settings can lead to premature exhaustion or excessive regeneration.' },
      { title: 'Inspect user-serviceable filters', detail: 'If the system includes a sediment or carbon filter, check the replacement interval and pressure indicators. Isolate water as directed before changing a cartridge.', result: 'A clogged prefilter can reduce flow even if the softener itself is operating.' }
    ],
    stopWhen: 'Shut off the system and arrange service for leaks, damaged pressure vessels, electrical faults, or a valve that will not stop cycling. Do not drink water from a system with suspected contamination until the water source and treatment system are assessed.',
    tools: ['flashlight-headlamp', 'adjustable-wrench', 'water-pressure-gauge'],
    productQuery: "water softener resin cleaner salt pellets replacement parts",
    faqs: [
      { question: 'Why is my water softener using salt but water is still hard?', answer: 'The system may be bypassed, set incorrectly, regenerating without drawing brine, or have exhausted resin. Confirm the basics before adjusting valve programming.' },
      { question: 'What is a salt bridge?', answer: 'A salt bridge is a hardened crust that creates an empty space above the water, preventing salt from dissolving normally.' }
    ]
  },
  {
    slug: 'sump-pump', name: 'Sump Pumps', group: 'Plumbing & water', title: 'Sump Pump Troubleshooting: Not Running, Constant Running & Alarm',
    summary: 'Check the power source, float movement, discharge outlet, check valve, and pit conditions before replacing the pump.',
    overview: 'A sump pump removes groundwater from a basin and discharges it away from the foundation. A pump that runs constantly, will not start, or triggers an alarm can indicate a float, power, discharge, check-valve, or unusually high-water problem. A failed sump pump can lead to rapid flooding.',
    commonProblems: ['Pump does not turn on as water rises', 'Pump runs continuously', 'Pump cycles every few seconds', 'Alarm sounds during heavy rain', 'Water returns to the pit after pumping'],
    checks: [
      { title: 'Check power and the alarm status', detail: 'From a dry location, confirm the plug and GFCI status if safely accessible. Check whether the alarm indicates high water or a backup-battery condition. Do not touch wet electrical equipment.', result: 'A power interruption or alarm condition can explain a stopped pump.' },
      { title: 'Observe the float without reaching into water', detail: 'Look for stored items, cords, or debris visibly restricting the float. Do not put your hand into the pit or lift the pump while connected to power.', result: 'A float trapped in the down position may prevent the pump from starting.' },
      { title: 'Inspect the discharge outlet', detail: 'From ground level, check whether the visible discharge pipe is kinked, blocked by debris, or discharging back toward the foundation. Do not climb or dismantle pressurized piping.', result: 'A blocked or poorly routed discharge can cause short cycling or poor drainage.' },
      { title: 'Note the water level and cycle pattern', detail: 'Record how quickly water enters the pit, how long the pump runs, and whether water returns immediately after shutoff. This can reveal a check-valve or inflow issue.', result: 'Frequent cycling may be a plumbing or drainage issue rather than a failed motor.' }
    ],
    stopWhen: 'Never stand in water while touching a pump, plug, or electrical panel. If the basement is flooded near electrical equipment, stay out and contact emergency or electrical professionals. Use a qualified plumber for pump wiring, discharge piping, and backup-system repairs.',
    tools: ['flashlight-headlamp', 'water-pressure-gauge', 'digital-multimeter'],
    productQuery: "sump pump float switch backup pump check valve replacement",
    faqs: [
      { question: 'Why does my sump pump keep running?', answer: 'High groundwater, a stuck float, a restricted discharge, a failed check valve, or a pump that cannot keep up may cause continuous operation.' },
      { question: 'How often should a sump pump run?', answer: 'It depends on rainfall, groundwater, drainage design, and basin size. A sudden change in cycling frequency deserves investigation.' }
    ]
  },
  {
    slug: 'garage-door-opener', name: 'Garage Door Openers', group: 'Home access & safety', title: 'Garage Door Opener Troubleshooting: Remote, Sensors & Reversal',
    summary: 'Check remote batteries, lock settings, photo-eye alignment, door balance symptoms, and travel obstruction without adjusting springs.',
    overview: 'A garage door opener works with the door’s springs, tracks, rollers, safety sensors, and force controls. The opener is not designed to overcome a binding door. Start with the remote and visible safety sensors; never adjust torsion springs or cables.',
    commonProblems: ['Remote or wall control does not work', 'Door starts closing then reverses', 'Opener motor runs but door does not move', 'Safety sensor lights blink', 'Door is noisy, heavy, or crooked'],
    checks: [
      { title: 'Check remote batteries and wall control', detail: 'Replace the remote battery with the specified type and confirm the wall control is not in lock/vacation mode. Check whether the opener light or display responds.', result: 'A remote-only issue may be a battery, lock setting, or programming problem.' },
      { title: 'Inspect the photo-eye sensors', detail: 'Look for dirt, objects, or visibly misaligned sensor lenses near the floor. Clean the lens gently and check indicator lights; do not bypass or defeat the sensors.', result: 'An interrupted or misaligned beam commonly prevents a door from closing.' },
      { title: 'Look for visible track obstructions', detail: 'From outside the door travel path, check for objects, bent track, or debris. Keep hands clear of rollers, hinges, cables, and pinch points.', result: 'A binding door can trigger reversal or strain the opener.' },
      { title: 'Observe the door manually only if safe', detail: 'Do not pull emergency releases on a door that is crooked, unusually heavy, or has a broken spring. If the door is balanced and the manual permits, follow its safe manual-operation instructions.', result: 'A door that is heavy or will not stay in position needs door-system service, not a stronger opener.' }
    ],
    stopWhen: 'Do not adjust, loosen, cut, or remove torsion springs, extension springs, cables, or bottom brackets. These parts are under extreme tension. Stop using the door if a spring is broken, the door is crooked, or it slams shut; call a trained garage-door technician.',
    tools: ['flashlight-headlamp', 'digital-multimeter', 'socket-ratchet-set'],
    productQuery: "garage door opener remote control safety sensor replacement compatible",
    faqs: [
      { question: 'Why does my garage door reverse before closing?', answer: 'Obstructed or misaligned photo eyes, a binding door, travel settings, or force-sensing issues can cause reversal. Do not increase force to mask a mechanical problem.' },
      { question: 'Can I replace a garage door spring myself?', answer: 'Spring systems store substantial energy and can cause severe injury. Spring and cable work should be handled by a trained technician.' }
    ]
  },
  {
    slug: 'vacuum-cleaner', name: 'Vacuum Cleaners', group: 'Home cleaning', title: 'Vacuum Cleaner Troubleshooting: Low Suction, Overheating & Brush Roll',
    summary: 'Check filters, bin or bag, hose obstructions, brush-roll tangles, and thermal protection before replacing the motor.',
    overview: 'A vacuum that loses suction, overheats, or stops picking up debris often has an airflow restriction or brush-roll issue. Bagless, bagged, upright, canister, and cordless models differ, so use the manufacturer cleaning instructions for the exact model.',
    commonProblems: ['Weak suction or debris left behind', 'Vacuum shuts off after a few minutes', 'Brush roll stops spinning', 'Burning smell or loud motor noise', 'Dust escaping around the exhaust'],
    checks: [
      { title: 'Empty the bin or replace the bag', detail: 'Turn the vacuum off and follow the manual to empty the dust cup or replace the bag. Do not overfill beyond the marked line.', result: 'A full container restricts airflow and can reduce pickup.' },
      { title: 'Clean or replace user-serviceable filters', detail: 'Check the filter schedule and whether the filter is washable. Allow washable filters to dry completely for the time specified before reinstalling.', result: 'A clogged or damp filter can cause weak suction and overheating.' },
      { title: 'Inspect the hose and floor head', detail: 'Disconnect accessories as directed and look for visible clogs. Remove hair from the brush roll only with the power disconnected and the battery removed where applicable.', result: 'A blockage or tangled brush can overload the airflow or drive system.' },
      { title: 'Allow thermal protection to reset', detail: 'If the vacuum stopped after overheating, switch it off, unplug or remove the battery, clear airflow restrictions, and allow the cool-down period in the manual.', result: 'Repeated shutdown after cleaning suggests a persistent restriction or component fault.' }
    ],
    stopWhen: 'Stop using the vacuum if you smell burning, see smoke or sparks, hear grinding, or find a damaged battery or cord. Do not open battery packs or attempt motor rewinding.',
    tools: ['flashlight-headlamp', 'needle-nose-pliers', 'digital-multimeter'],
    productQuery: "vacuum cleaner filter belt brush roll model compatible replacement",
    faqs: [
      { question: 'Why does my vacuum have power but no suction?', answer: 'A full bag/bin, clogged filter, blocked hose, leaking seal, or damaged fan path can reduce suction even while the motor runs.' },
      { question: 'Can I wash every vacuum filter?', answer: 'No. Only wash filters specifically marked washable by the manufacturer, and let them dry fully before reinstalling.' }
    ]
  },
  {
    slug: 'air-purifier', name: 'Air Purifiers', group: 'Home air quality', title: 'Air Purifier Troubleshooting: Filter Light, Odor & Weak Airflow',
    summary: 'Check filter installation, intake clearance, prefilter dust, fan settings, and sensor maintenance when an air purifier performs poorly.',
    overview: 'Air purifiers rely on an unobstructed intake, a correctly installed filter, and a fan that moves room air through the filter media. A filter indicator may be a timer rather than a direct measurement of filter condition.',
    commonProblems: ['Filter replacement light stays on', 'Weak airflow or unusual fan noise', 'Musty or chemical odor', 'Air quality indicator seems inaccurate', 'Unit will not power on'],
    checks: [
      { title: 'Confirm filter type and orientation', detail: 'Check the model-specific filter part number, airflow arrow, packaging removal, and seating. Make sure the prefilter is installed in the correct direction.', result: 'A backwards, wrapped, or poorly seated filter can reduce airflow.' },
      { title: 'Clean the prefilter and intake', detail: 'Turn the unit off and clean the user-serviceable prefilter as instructed. Keep the intake and outlet clear of curtains, walls, and furniture.', result: 'Dust buildup and restricted clearance can reduce circulation.' },
      { title: 'Reset the filter timer after replacement', detail: 'Use the reset sequence in the manual only after installing the correct filter. The reminder may be based on operating hours rather than a sensor.', result: 'A persistent light may be a reminder that has not been reset, not a new fault.' },
      { title: 'Check sensor maintenance guidance', detail: 'If the unit has a particle sensor, clean it only as directed. Avoid liquids or compressed air unless the manual permits them.', result: 'A dusty sensor can produce misleading air-quality readings.' }
    ],
    stopWhen: 'Unplug the unit if the cord is hot, damaged, or smells burnt, or if liquid has entered the housing. Do not operate with a missing filter or damaged fan guard.',
    tools: ['flashlight-headlamp', 'digital-multimeter'],
    productQuery: "air purifier HEPA replacement filter model compatible",
    faqs: [
      { question: 'Does the filter light mean the filter is dirty?', answer: 'Not always. Many models use an elapsed-time reminder. Check the manual and inspect the filter before resetting the indicator.' },
      { question: 'Why does my air purifier smell after changing the filter?', answer: 'Packaging may not have been removed, the filter may be incompatible, or the odor may be coming from the room or unit interior. Confirm the exact filter and installation.' }
    ]
  },
  {
    slug: 'humidifier', name: 'Humidifiers', group: 'Home air quality', title: 'Humidifier Troubleshooting: No Mist, Leaks & White Dust',
    summary: 'Check water level, tank seating, wick or filter condition, mineral scale, and humidity settings for common humidifier problems.',
    overview: 'Evaporative, ultrasonic, and warm-mist humidifiers use different methods to add moisture to the air. Identify the type before cleaning or troubleshooting. Mineral buildup, a poorly seated tank, and a target humidity already reached are common reasons for reduced output.',
    commonProblems: ['Humidifier runs but produces no mist', 'Water leaks around the base', 'White dust settles on furniture', 'Musty odor or visible residue', 'Humidity reading does not change'],
    checks: [
      { title: 'Confirm the humidistat and operating mode', detail: 'Set a target humidity appropriate for the room and verify sleep, auto, or low-output mode is not limiting operation. Compare the built-in reading with a separate hygrometer.', result: 'A unit may pause when the target humidity is reached.' },
      { title: 'Reseat the tank and inspect seals', detail: 'Turn the unit off, empty the tank, and reinstall it according to the manual. Look for a cracked tank, damaged cap gasket, or debris on the seating surface.', result: 'A tank that does not seat correctly may not feed water or may leak.' },
      { title: 'Clean mineral scale and replace the wick', detail: 'Use only the cleaning method and products approved by the manufacturer. Replace disposable wicks or cartridges on schedule; do not mix cleaning chemicals.', result: 'Scale and an exhausted wick can reduce output and cause odor.' },
      { title: 'Match cleaning to humidifier type', detail: 'Ultrasonic units can disperse minerals from hard water; evaporative units use a wick; warm-mist units contain hot water. Follow the manual and let hot components cool before cleaning.', result: 'The correct water and cleaning approach depends on the design.' }
    ],
    stopWhen: 'Unplug the unit before cleaning. Stop using it if the cord or housing is damaged, water reaches electrical components, or the unit overheats. Never add essential oils, disinfectants, or additives unless the manufacturer explicitly permits them.',
    tools: ['digital-hygrometer', 'flashlight-headlamp'],
    productQuery: "humidifier wick filter replacement cartridge model compatible",
    faqs: [
      { question: 'Why is my ultrasonic humidifier leaving white dust?', answer: 'Minerals in the water can become airborne with the mist. The manufacturer may recommend distilled or demineralized water or a compatible demineralization cartridge.' },
      { question: 'How often should I clean a humidifier?', answer: 'Follow the manual and clean regularly; standing water and mineral deposits can promote odors and microbial growth.' }
    ]
  },
  {
    slug: 'coffee-maker', name: 'Coffee Makers & Espresso Machines', group: 'Kitchen & small appliances', title: 'Coffee Maker Troubleshooting: Slow Brew, No Water & Descaling',
    summary: 'Check water supply, brew basket seating, removable parts, mineral scale, and cleaning cycles before replacing a pump or heater.',
    overview: 'Coffee makers move heated water through a brew path that can become restricted by mineral scale, coffee oils, or an incorrectly seated reservoir. Espresso machines add pumps, valves, and pressure components, so identify the machine type and follow its cleaning program.',
    commonProblems: ['Coffee maker will not brew', 'Brewing is unusually slow', 'Espresso pressure or flow is low', 'Coffee tastes bitter or stale', 'Water leaks from the base'],
    checks: [
      { title: 'Check reservoir and removable components', detail: 'Confirm the water tank is filled and seated, the brew basket is installed, and any drip-stop mechanism is unobstructed. Do not overfill beyond the marked line.', result: 'A mis-seated reservoir or basket can interrupt the brew cycle.' },
      { title: 'Clean coffee oils and grounds', detail: 'Wash the carafe, basket, and user-removable parts as directed. Clean espresso portafilters and baskets with approved products; keep cleaners away from parts not intended for them.', result: 'Coffee residue can restrict flow and affect taste.' },
      { title: 'Run the manufacturer descaling cycle', detail: 'Use the specified descaler and exact program. Do not substitute vinegar unless the manufacturer explicitly approves it; rinse as directed after descaling.', result: 'Mineral scale can slow heating and water flow.' },
      { title: 'Record pump and heat symptoms', detail: 'Note whether the machine is silent, vibrates without dispensing, heats but does not flow, or leaks. Do not open the housing or handle hot/pressurized components.', result: 'The symptom pattern helps distinguish a blocked path from pump, heater, or control trouble.' }
    ],
    stopWhen: 'Unplug before cleaning or clearing external blockages. Stop if the housing leaks, the cord is damaged, steam escapes from an unintended area, or the machine trips power. Internal pump, heater, and pressure-system repairs require qualified service.',
    tools: ['flashlight-headlamp', 'digital-multimeter', 'adjustable-wrench'],
    productQuery: "coffee maker water filter descaler replacement parts model compatible",
    faqs: [
      { question: 'Can I descale a coffee maker with vinegar?', answer: 'Only if the manufacturer specifically approves it. Some machines require a formulated descaler and a prescribed rinse cycle.' },
      { question: 'Why does my espresso machine pump run but no water comes out?', answer: 'A blocked water path, empty or mis-seated reservoir, scale buildup, or a pump/valve issue may be involved. Follow the model’s priming and descaling instructions.' }
    ]
  },
  {
    slug: 'air-fryer', name: 'Air Fryers & Toaster Ovens', group: 'Kitchen & small appliances', title: 'Air Fryer Troubleshooting: Not Heating, Smoke & Uneven Cooking',
    summary: 'Check basket seating, airflow, cooking mode, removable trays, and residue when an air fryer or countertop oven performs poorly.',
    overview: 'Air fryers and toaster ovens depend on unobstructed airflow, a clean heating area, correct accessories, and a functioning door or basket interlock. Cooking results also vary with food load, spacing, and preheat requirements.',
    commonProblems: ['Unit powers on but does not heat', 'Food cooks unevenly', 'Smoke or burning odor during cooking', 'Fan is noisy or stops', 'Display or controls are unresponsive'],
    checks: [
      { title: 'Confirm basket, tray, and door position', detail: 'Make sure the basket or door is fully seated and the correct rack position is used. Some units will not heat unless an interlock is engaged.', result: 'A mis-seated accessory can prevent the heating cycle from starting.' },
      { title: 'Clean grease and food residue', detail: 'Unplug and let the unit cool fully. Clean the basket, tray, and user-accessible interior according to the manual. Do not scrape heating elements or use aerosol cleaners inside.', result: 'Accumulated grease and crumbs can smoke or create odors.' },
      { title: 'Allow airflow around the unit', detail: 'Keep the intake and exhaust openings clear and observe the required countertop clearance. Avoid lining areas that block airflow.', result: 'Restricted ventilation can cause overheating and uneven results.' },
      { title: 'Check cooking mode and temperature', detail: 'Confirm the selected function, timer, and temperature. Compare the result with the manual’s preheat and load recommendations.', result: 'A mode or loading issue may look like a failed heater.' }
    ],
    stopWhen: 'Unplug the appliance if smoke continues after food residue is removed, the cord or plug is hot, sparks appear, or the housing is damaged. Never immerse the electrical base or open the heating enclosure.',
    tools: ['oven-thermometer', 'flashlight-headlamp'],
    productQuery: "air fryer replacement basket tray accessories model compatible",
    faqs: [
      { question: 'Why does my air fryer smoke?', answer: 'Grease or food residue, excess oil, or food contacting the heating area can create smoke. Stop the cycle and let the appliance cool before cleaning.' },
      { question: 'Why is my air fryer not getting hot?', answer: 'Check the basket interlock, selected mode, timer, and power source. A heater or control fault needs model-specific service.' }
    ]
  },
  {
    slug: 'water-filter', name: 'Water Filtration Systems', group: 'Plumbing & water', title: 'Water Filter Troubleshooting: Low Flow, Leaks & Filter Reset',
    summary: 'Check cartridge compatibility, seating, air purging, shutoff valves, and filter-life indicators when water flow changes.',
    overview: 'Under-sink, refrigerator, countertop, and whole-house filters have different cartridges and pressure requirements. A new filter can temporarily release trapped air or carbon fines, while a wrong or poorly seated cartridge can leak or restrict flow.',
    commonProblems: ['Water flow is slow after filter replacement', 'Filter housing or connection leaks', 'Water tastes or smells different', 'Filter light will not reset', 'Cloudy water or air sputtering'],
    checks: [
      { title: 'Verify the exact cartridge', detail: 'Match the filter part number and system model; similar-looking cartridges are not always interchangeable. Check seals for packaging, damage, or missing O-rings.', result: 'An incompatible cartridge may not seal or may restrict flow.' },
      { title: 'Check shutoff valves and cartridge seating', detail: 'Follow the manual to isolate water before reseating a cartridge. Open valves slowly and inspect accessible joints for drips with a dry paper towel.', result: 'A partially closed valve or mis-seated cartridge can reduce flow or leak.' },
      { title: 'Flush the new filter as specified', detail: 'Use the specified flush volume and procedure. Some filters release trapped air or fine carbon particles during initial use.', result: 'Sputtering or brief cloudiness may clear after the prescribed flush.' },
      { title: 'Reset the indicator after replacement', detail: 'Use the reset sequence only after installing the correct filter. Many indicators are timers and do not directly measure water quality.', result: 'A light that stays on may be a reminder reset issue.' }
    ],
    stopWhen: 'Shut off the supply if a housing or fitting leaks. Do not use a cracked pressurized housing. If water quality may be unsafe or contamination is suspected, use a verified safe water source and obtain appropriate water testing.',
    tools: ['adjustable-wrench', 'flashlight-headlamp', 'water-pressure-gauge'],
    productQuery: "water filtration replacement cartridge model compatible filter",
    faqs: [
      { question: 'Why is water flow slow after changing a filter?', answer: 'The cartridge may be incompatible, not fully seated, installed with a valve partly closed, or require the manufacturer flush procedure.' },
      { question: 'Does a filter light measure water quality?', answer: 'Usually it is a usage or time reminder. Follow the filter replacement schedule and local water-quality guidance.' }
    ]
  },
  {
    slug: 'ceiling-fan', name: 'Ceiling Fans', group: 'Home comfort', title: 'Ceiling Fan Troubleshooting: Wobble, Noise, Light & Remote',
    summary: 'Check blade hardware, fan balance, remote batteries, wall controls, and visible mounting symptoms without opening live wiring.',
    overview: 'A ceiling fan that wobbles, clicks, or will not respond may have a loose blade, unbalanced blade set, remote issue, or control problem. A fan that moves at the ceiling canopy or has damaged mounting hardware needs immediate attention.',
    commonProblems: ['Fan wobbles at medium or high speed', 'Clicking, humming, or scraping noise', 'Fan will not start or changes speed', 'Light kit does not work', 'Remote control stops responding'],
    checks: [
      { title: 'Check remote batteries and wall controls', detail: 'Replace batteries with the specified type and verify the wall switch is on. Confirm any pull chain or control setting is not set to off.', result: 'A remote or switch setting can explain a fan that appears unresponsive.' },
      { title: 'Inspect visible blade hardware with power off', detail: 'Turn the fan off at the wall and breaker before touching it. From a stable ladder, check for visibly loose blade screws or bent blade brackets; do not work near moving blades.', result: 'Uneven or loose blades can create wobble and noise.' },
      { title: 'Use the supplied balancing kit if appropriate', detail: 'Follow the fan manufacturer’s balancing procedure. Do not add weights to the motor housing or improvise hardware.', result: 'A correctly balanced blade set may reduce normal wobble.' },
      { title: 'Watch the ceiling mount from a safe distance', detail: 'Look for movement at the canopy, ceiling cracks, or a fan that appears to sag. Do not tighten mounting hardware unless the power is isolated and the correct support method is known.', result: 'Movement at the mounting point is a structural concern, not a balance issue.' }
    ],
    stopWhen: 'Stop using the fan if the ceiling mount moves, the fan is loose, blades are cracked, or there is a burning smell or sparking. Electrical and structural mounting work should be done by a qualified electrician.',
    tools: ['flashlight-headlamp', 'socket-ratchet-set', 'digital-multimeter'],
    productQuery: "ceiling fan replacement remote control blade balancing kit",
    faqs: [
      { question: 'Is a small amount of ceiling fan wobble normal?', answer: 'A slight movement may occur, but worsening wobble, movement at the ceiling, or clicking deserves inspection. Do not operate a fan with a loose mount.' },
      { question: 'Why does my fan hum but not spin?', answer: 'A control, capacitor, motor, or mechanical issue may be involved. Do not open the motor housing or test live wiring.' }
    ]
  }
];

export function getEquipmentGuide(slug: string): EquipmentGuide | undefined {
  return equipmentGuides.find((guide) => guide.slug === slug);
}
