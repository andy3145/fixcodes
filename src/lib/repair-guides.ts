export interface RepairGuide {
    slug: string;
    title: string;
    appliance: string;
    summary: string;
    intro: string;
    quickAnswer: string;
    checks: { title: string; detail: string; result: string }[];
    causes: string[];
    stopWhen: string;
    faqs: { question: string; answer: string }[];
    videoSearch: string;
    relatedSearches: string[];
    updatedAt?: string;
}

export const repairGuides: RepairGuide[] = [
    {
        slug: 'washer-leaking-water',
        title: 'Washing Machine Leaking Water: Find the Source Safely',
        appliance: 'Washer',
        summary: 'Find whether a washer leak is coming from the fill hoses, door seal, dispenser, drain path, or underneath the cabinet.',
        intro: 'A puddle near a washer does not automatically mean the tub or pump has failed. The location and timing of the water are useful clues: a leak during filling points toward the supply path, while water appearing during draining may come from the drain hose, pump area, or household standpipe.',
        quickAnswer: 'Stop the cycle, keep clear of standing water near electrical outlets, and shut off both water supply valves if the leak is active. Once safe, dry the floor and observe where the first new water appears during a supervised short cycle. Do not remove panels while the washer is connected to power.',
        checks: [
            { title: 'Check the hot and cold fill hoses', detail: 'With the washer stopped, inspect the hose connections at the wall and machine for drips, cracked rubber, bulges, or loose fittings. Do not overtighten plastic fittings.', result: 'Water at the rear connections points to a hose, washer, or inlet connection—not necessarily an internal washer failure.' },
            { title: 'Inspect the door boot or lid area', detail: 'On a front-loader, look for tears, trapped clothing, detergent residue, or debris around the door gasket. On a top-loader, check whether water is splashing over the tub during an overloaded cycle.', result: 'A damaged or obstructed door seal can let water escape during washing.' },
            { title: 'Look at the dispenser and detergent use', detail: 'Check for a blocked dispenser drawer, caked detergent, excessive suds, or detergent that is not marked HE when the washer requires it.', result: 'Foam or water overflowing near the dispenser can mimic a tub leak.' },
            { title: 'Observe the drain hose and standpipe', detail: 'Look for a loose drain-hose connection, split hose, or water backing out of the household standpipe during drain. Do not push the hose deeper or change its height without checking the model installation guide.', result: 'Water appearing only during drain may be a hose connection or household drain issue.' },
        ],
        causes: ['Loose, cracked, or damaged fill hose', 'Door boot or tub seal damage', 'Blocked dispenser or excess suds', 'Drain hose or pump-housing leak', 'Household standpipe backing up'],
        stopWhen: 'Stop using the washer if water reaches an outlet, cord, or electrical component; if the cabinet is leaking from underneath; or if a hose is bulging or split. Shut off the supply valves and arrange qualified service.',
        faqs: [
            { question: 'Can I keep using a washer that leaks a little?', answer: 'No. Even a small leak can reach electrical components, damage flooring, or worsen suddenly. Find the source before running another load.' },
            { question: 'Why does my washer leak only during spin?', answer: 'A leak during spin can be caused by load imbalance and splashing, a door seal issue, an overflowing standpipe, or a leak that only appears when the tub moves. The first visible water location is the best clue.' },
        ],
        videoSearch: 'washing machine leaking water troubleshooting official manufacturer support',
        relatedSearches: ['washer leaking from bottom', 'washer leaking during spin', 'washing machine leaking from door'],
    },
    {
        slug: 'dryer-wont-start',
        title: 'Dryer Won’t Start: Power, Door Switch & Control Checks',
        appliance: 'Dryer',
        summary: 'A dryer that is completely unresponsive needs a different diagnosis from one that clicks, hums, or starts and stops.',
        intro: 'Before suspecting a motor or control board, separate a no-power condition from a cycle that is being prevented from starting. A tripped breaker, open door, incorrect cycle setting, or a control lock can all make a dryer appear dead.',
        quickAnswer: 'Check the household breaker, confirm the door closes and latches, and verify the selected cycle and control lock. If the breaker trips again, stop resetting it and arrange electrical or appliance service.',
        checks: [
            { title: 'Check the outlet and circuit breaker', detail: 'Confirm the dryer plug is fully seated and inspect the breaker position. Electric dryers may use a double-pole breaker; one side can trip and cause unusual symptoms. Do not remove the outlet cover or test live wiring.', result: 'A breaker that trips repeatedly signals a fault—do not keep resetting it.' },
            { title: 'Close the door firmly', detail: 'Remove clothing caught near the door opening and check that the latch area is not obstructed. Do not bypass the door switch.', result: 'If the dryer starts only when pressure is applied to the door, the latch or switch may need service.' },
            { title: 'Check control lock and cycle settings', detail: 'Look for a control-lock indicator, delayed-start setting, pause state, or cycle option that requires a longer press of Start. Follow the owner manual for the exact button sequence.', result: 'If the panel responds after unlocking or selecting a valid cycle, no part may be needed.' },
            { title: 'Note any click, hum, or display response', detail: 'Record whether the display lights, a relay clicks, the drum hums, or nothing happens. This symptom helps a technician narrow the door circuit, motor circuit, and control path.', result: 'A hum or repeated click is not proof that the motor or control board has failed.' },
        ],
        causes: ['No power or tripped breaker', 'Door not latching or door-switch fault', 'Control lock or cycle setting', 'Thermal protection or motor overload', 'Wiring or electronic control fault'],
        stopWhen: 'Stop if the breaker trips repeatedly, you smell burning, see melted wiring, or the dryer has been wet. Internal electrical and motor testing should be performed by a qualified person with the appliance safely isolated.',
        faqs: [
            { question: 'Why does my dryer have power but won’t start?', answer: 'Common causes include a door that is not registering as closed, control lock, a cycle setting, thermal protection, or a fault in the start or motor circuit. The display being lit does not identify which part failed.' },
            { question: 'Should I replace the thermal fuse first?', answer: 'No. A thermal fuse should be tested according to the exact model service information, and the reason it opened—often restricted airflow or overheating—must also be corrected.' },
        ],
        videoSearch: 'dryer will not start troubleshooting official manufacturer support',
        relatedSearches: ['dryer has power but wont start', 'dryer clicks but wont start', 'dryer door switch symptoms'],
    },
    {
        slug: 'dryer-making-noise',
        title: 'Dryer Making Loud Noise: Squealing, Thumping, Scraping & Rattling',
        appliance: 'Dryer',
        summary: 'Use the type of sound and when it occurs to narrow down common dryer noise sources before buying parts.',
        intro: 'A new or worsening dryer noise should not be ignored. A rhythmic thump, high-pitched squeal, metallic scrape, or loose rattle can point to different areas. Stop the dryer before inspecting the drum or removing anything from the cabinet.',
        quickAnswer: 'Stop the cycle and remove the load. Check for coins, zippers, or objects in the drum and lint-filter area. If the sound is metallic, grinding, or accompanied by a burning smell, do not run the dryer again until it has been inspected.',
        checks: [
            { title: 'Run your hand around the empty drum', detail: 'With the dryer off and cool, check for coins, buttons, or objects caught at the drum opening. Do not reach into inaccessible cabinet areas.', result: 'A loose object may rattle or scrape as the drum turns.' },
            { title: 'Check the load and drum for uneven items', detail: 'Heavy shoes, buckles, and a single bulky item can cause thumping. Try a balanced, normal load only if no mechanical or burning smell is present.', result: 'Noise that disappears with a balanced load may be load-related.' },
            { title: 'Identify when the sound happens', detail: 'Note whether the noise begins immediately, changes with drum speed, occurs only when warm, or continues after the drum stops. This detail helps distinguish rollers, idler, belt, blower, and cabinet vibration.', result: 'A repeating thump often follows drum rotation; a scrape or grinding sound needs prompt inspection.' },
            { title: 'Check the exterior for vibration', detail: 'Make sure the dryer is level and not touching the washer, wall, or nearby cabinetry. Check that the exhaust duct is not rattling against the cabinet.', result: 'A vibration that changes when the cabinet is stabilized may be external rather than an internal part.' },
        ],
        causes: ['Loose object in drum or blower path', 'Worn drum support rollers or glides', 'Idler pulley or belt wear', 'Blower wheel obstruction or damage', 'Unlevel cabinet or vibrating exhaust duct'],
        stopWhen: 'Stop immediately for grinding, metal-on-metal scraping, a burning smell, smoke, or a drum that binds. Do not open the cabinet unless the dryer is unplugged or safely isolated.',
        faqs: [
            { question: 'Is it safe to use a dryer that squeals?', answer: 'A brief minor sound may be external, but a persistent or worsening squeal can indicate a worn rotating component. Stop and identify the cause rather than letting it run until a part fails.' },
            { question: 'Why does my dryer thump for the first few minutes?', answer: 'Some support rollers can develop a temporary flat spot while cool, but objects, uneven loads, and damaged supports can also thump. A recurring or loud thump warrants inspection.' },
        ],
        videoSearch: 'dryer loud noise squealing thumping troubleshooting official manufacturer',
        relatedSearches: ['dryer squealing noise', 'dryer drum thumping', 'dryer making scraping noise'],
    },
    {
        slug: 'dishwasher-not-cleaning',
        title: 'Dishwasher Not Cleaning Dishes: Film, Grit & Food Residue',
        appliance: 'Dishwasher',
        summary: 'Troubleshoot dirty dishes, cloudy glassware, food particles, and weak spray without immediately replacing the wash pump.',
        intro: 'Poor cleaning can come from loading, water temperature, detergent, blocked filters, or restricted spray arms. A dishwasher can complete a full cycle while circulating too little water or delivering it poorly, so start with simple checks before assuming a pump failure.',
        quickAnswer: 'Clean the removable filter according to the manual, make sure spray arms can rotate freely, load dishes without blocking them, and use the detergent type and amount recommended for your water conditions.',
        checks: [
            { title: 'Clean the filter and sump screen', detail: 'Remove and rinse only the filters designed for user removal. Avoid sharp tools around the sump, where broken glass may be present. Reinstall the filter securely.', result: 'A clogged filter can recirculate food particles and reduce wash performance.' },
            { title: 'Check spray-arm movement and holes', detail: 'With the dishwasher off, spin each accessible spray arm by hand and inspect the jets for visible food or mineral blockage. Follow the manual before removing an arm.', result: 'Blocked jets or dishes preventing rotation can leave distinct areas dirty.' },
            { title: 'Review loading and detergent', detail: 'Do not nest bowls or block the detergent dispenser. Use fresh dishwasher detergent, the correct amount, and rinse aid if recommended for your water.', result: 'Poor loading and detergent problems can mimic a mechanical failure.' },
            { title: 'Check incoming hot-water conditions', detail: 'Run the kitchen tap until hot before starting the cycle if your manufacturer recommends it. If the dishwasher has a water-temperature or heating error, look up the exact model code.', result: 'Water that enters too cold can reduce detergent performance and cleaning.' },
        ],
        causes: ['Clogged filter or sump screen', 'Blocked spray-arm jets or restricted rotation', 'Incorrect loading or detergent', 'Low fill level or restricted inlet', 'Wash-circulation or heating system fault'],
        stopWhen: 'Stop and arrange service if you find leaking, burning smells, repeated breaker trips, or a damaged power cord. Do not reach into the sump without disconnecting power and protecting against broken glass.',
        faqs: [
            { question: 'Why are my glasses cloudy after the dishwasher?', answer: 'Cloudiness can be mineral deposits from hard water, detergent residue, or permanent glass etching. Try the manufacturer-recommended rinse aid and detergent amount; etched glass will not become clear again.' },
            { question: 'Can a dirty filter make dishes come out gritty?', answer: 'Yes. Food particles can recirculate when the filter is blocked or not seated correctly. Clean and reinstall it as described in the owner manual.' },
        ],
        videoSearch: 'dishwasher not cleaning dishes clean filter spray arms official manufacturer support',
        relatedSearches: ['dishwasher leaving food on dishes', 'dishwasher cloudy glasses', 'dishwasher spray arm not spinning'],
    },
    {
        slug: 'dishwasher-wont-start',
        title: 'Dishwasher Won’t Start: Door Latch, Controls & Power',
        appliance: 'Dishwasher',
        summary: 'Check common reasons a dishwasher has no lights, beeps but will not run, or stops before the wash begins.',
        intro: 'A dishwasher that will not start may have no incoming power, an unlatched door, control lock enabled, delayed start selected, or a fault detected by the control. The exact display behavior is important: a blank panel differs from a panel that lights and beeps.',
        quickAnswer: 'Confirm the breaker and wall switch, close the door until it latches, cancel any delay-start or control-lock setting, and consult the manual for the reset sequence. Do not bypass the door latch or open electrical compartments.',
        checks: [
            { title: 'Confirm power at the normal user controls', detail: 'Check the dishwasher breaker and any nearby wall switch. If the breaker has tripped more than once, stop and arrange service rather than repeatedly resetting it.', result: 'A completely blank panel may indicate a power supply issue, but internal wiring should not be tested by an unqualified person.' },
            { title: 'Check the door and latch area', detail: 'Remove utensils or racks that may prevent the door from closing. Inspect for visible obstruction around the latch; do not force the door or defeat the interlock.', result: 'A door that does not latch may prevent the cycle from starting.' },
            { title: 'Look for control lock or delay start', detail: 'Check the display for a lock symbol, delay timer, or paused cycle. Use the exact button sequence in the owner manual because controls vary by model.', result: 'The controls may be working normally but waiting for a setting to be cleared.' },
            { title: 'Record lights, beeps, and displayed codes', detail: 'Note whether the panel is blank, flashes, beeps, drains immediately, or displays a code. Search the exact model and code in the FixCodeDB code library.', result: 'The behavior can distinguish a door, water, or control-related fault.' },
        ],
        causes: ['Tripped breaker or switched-off supply', 'Door latch not registering closed', 'Control lock or delayed start', 'Water supply or leak-protection condition', 'Control, wiring, or user-interface fault'],
        stopWhen: 'Stop if the breaker trips repeatedly, water is near electrical connections, or there is a burning smell. Do not remove the toe-kick or access live wiring unless qualified and the appliance is safely isolated.',
        faqs: [
            { question: 'Why does my dishwasher beep but not start?', answer: 'A door that is not latched, control lock, delayed start, paused cycle, or an active fault can cause beeps without starting. The display pattern and exact model matter.' },
            { question: 'How do I reset a dishwasher?', answer: 'Use the reset or cancel procedure in the owner manual for your exact model. Button combinations and power-reset times are not universal.' },
        ],
        videoSearch: 'dishwasher wont start troubleshooting door latch official manufacturer support',
        relatedSearches: ['dishwasher lights on but wont start', 'dishwasher beeps but wont run', 'dishwasher control lock'],
    },
    {
        slug: 'refrigerator-leaking-water',
        title: 'Refrigerator Leaking Water: Find the Leak Inside or Underneath',
        appliance: 'Refrigerator',
        summary: 'Trace water under crisper drawers, near the front grille, behind the refrigerator, or around the ice and water dispenser.',
        intro: 'A refrigerator leak can originate from a defrost drain, water filter connection, supply line, ice maker, or drain pan. Where the water appears—and whether the refrigerator has a dispenser or ice maker—helps narrow the search.',
        quickAnswer: 'Protect the floor, keep water away from electrical outlets, and shut off the refrigerator water supply if the leak is active and you can safely reach the valve. Do not pull a heavy refrigerator alone or disconnect water lines without knowing how to shut them off.',
        checks: [
            { title: 'Identify where the water first appears', detail: 'Check whether water is inside under the crisper drawers, at the front base, or behind the refrigerator. Dry the area and observe whether it returns after normal operation.', result: 'Water inside the fresh-food compartment often points toward a defrost drain; water behind may involve a supply connection.' },
            { title: 'Inspect the water filter seating', detail: 'If your refrigerator has a user-replaceable filter, verify it is the correct type and fully seated according to the manual. Look for drips around the filter housing.', result: 'A poorly seated or incorrect filter can leak after a filter change.' },
            { title: 'Look at accessible water-line connections', detail: 'Without moving the appliance unsafely, inspect visible tubing and connections for moisture, kinks, or damage. Shut off the supply before touching a connection.', result: 'A leak that continues while the refrigerator is idle may be a pressurized water-line issue.' },
            { title: 'Check for a blocked defrost drain', detail: 'If water collects under drawers or freezes into a sheet on the freezer floor, the defrost drain may be blocked. Use only the cleaning method approved in the manual; do not pour boiling water or use sharp tools.', result: 'Repeated interior pooling or ice buildup can indicate a drain-path restriction.' },
        ],
        causes: ['Blocked or frozen defrost drain', 'Water filter not seated or wrong filter', 'Damaged water supply tubing or fitting', 'Ice maker fill tube or valve leak', 'Cracked or displaced drain pan'],
        stopWhen: 'Shut off the water supply and seek service if tubing is split, the leak is continuous, water reaches electrical parts, or the refrigerator must be moved. Do not handle refrigerant tubing or sealed-system components.',
        faqs: [
            { question: 'Why is there water under my refrigerator drawers?', answer: 'A blocked or frozen defrost drain is a common possibility because defrost water cannot reach the drain pan. Filter or water-line leaks can also cause interior water, so inspect the source before assuming.' },
            { question: 'Can I keep using a refrigerator that is leaking?', answer: 'Only after the source is identified and the leak is stopped. Water can damage flooring and create an electrical hazard.' },
        ],
        videoSearch: 'refrigerator leaking water defrost drain filter official manufacturer support',
        relatedSearches: ['water under refrigerator crisper drawers', 'refrigerator leaking from bottom', 'fridge leaking after water filter change'],
    },
    {
        slug: 'freezer-not-freezing',
        title: 'Freezer Not Freezing: Temperature, Airflow & Frost Checks',
        appliance: 'Freezer',
        summary: 'Check temperature settings, door sealing, blocked vents, frost buildup, and condenser airflow when food starts to soften.',
        intro: 'A freezer that runs but does not keep food frozen may have a door-seal problem, restricted airflow, a heavy frost buildup, poor ventilation, or a cooling-system fault. Check actual temperature with an appliance thermometer rather than relying only on how cold the air feels.',
        quickAnswer: 'Keep the door closed, move food to safe cold storage if it is thawing, verify the temperature setting and door seal, and make sure internal vents are not blocked. If the freezer cannot hold a safe temperature, protect the food first and arrange diagnosis.',
        checks: [
            { title: 'Measure the actual temperature', detail: 'Place an appliance thermometer in the freezer and allow it time to stabilize. A typical target is 0°F (-18°C), but follow the manufacturer guidance for your model.', result: 'A measured temperature confirms whether the issue is real and how far the freezer is from target.' },
            { title: 'Check the door seal and closing', detail: 'Look for torn or dirty gasket sections, packages preventing closure, or a door that does not stay shut. Clean the gasket with a mild method recommended by the manufacturer.', result: 'Warm air entering around the door can cause temperature rise and frost.' },
            { title: 'Clear interior airflow paths', detail: 'Do not pack food against air outlets or returns. Identify vents using the manual and leave the required clearance.', result: 'Blocked airflow can create warm areas even when part of the freezer feels cold.' },
            { title: 'Look for heavy frost or poor exterior ventilation', detail: 'A thick frost layer on an interior wall can indicate an airflow or defrost issue. Make sure exterior ventilation spaces are not blocked by stored items or dust.', result: 'Persistent frost or restricted ventilation needs further diagnosis.' },
        ],
        causes: ['Door left ajar or damaged gasket', 'Blocked air vents or overloaded compartment', 'Frost buildup from defrost or airflow fault', 'Dirty or obstructed condenser area', 'Fan, sensor, control, or sealed-system fault'],
        stopWhen: 'If the freezer cannot maintain temperature, move food to safe storage. Do not chip ice with sharp tools, use a heat gun, or work on refrigerant lines. Sealed-system and refrigerant repairs require qualified service.',
        faqs: [
            { question: 'What temperature should a freezer be?', answer: 'A common food-storage target is 0°F (-18°C). Use a thermometer and follow the appliance and food-safety guidance relevant to your situation.' },
            { question: 'Why is my freezer cold but the refrigerator is warm?', answer: 'On many designs, air is moved from the freezer to the fresh-food section. A fan, damper, blocked vent, or frost issue can interrupt that airflow; the exact design varies by model.' },
        ],
        videoSearch: 'freezer not freezing troubleshooting official manufacturer support',
        relatedSearches: ['freezer running but not freezing', 'freezer temperature too warm', 'freezer frost buildup airflow'],
    },
    {
        slug: 'microwave-not-heating',
        title: 'Microwave Runs but Does Not Heat: Safe Checks & Next Steps',
        appliance: 'Microwave',
        summary: 'If the turntable and fan run but food stays cold, start with simple user checks and know when internal repair is unsafe.',
        intro: 'A microwave that appears to run without heating may be in a demonstration mode, have an incorrect power setting, or have a fault in its high-voltage heating circuit. Unlike many appliance checks, microwave internal repairs are not suitable for casual DIY because dangerous voltage can remain stored after unplugging.',
        quickAnswer: 'Check the selected power level, timer, and demo mode in the owner manual, then test with a microwave-safe cup of water for a short interval. If the water does not warm, stop using the unit and arrange qualified service—do not remove the cabinet.',
        checks: [
            { title: 'Confirm the cooking mode and power level', detail: 'Make sure the unit is not in timer, kitchen-timer, demo, or low-power mode. Follow the manual for the exact control sequence.', result: 'A setting issue may explain why the fan and light run without normal heating.' },
            { title: 'Check the door closes normally', detail: 'Inspect the door area for food debris or visible damage that prevents normal closure. Do not bend hinges, defeat switches, or operate the unit with a damaged door.', result: 'A damaged or misaligned door system can prevent normal operation.' },
            { title: 'Perform one brief water test', detail: 'Place a microwave-safe cup containing water in the center and run a short test according to the owner manual. Do not run the microwave empty.', result: 'If the water remains cool, stop testing and seek service.' },
            { title: 'Record unusual sounds or smells', detail: 'Note buzzing, arcing, sparks, burning odor, or a breaker trip. Stop immediately if any of these occur.', result: 'These symptoms require professional inspection, not repeated test cycles.' },
        ],
        causes: ['Demo mode or incorrect power setting', 'Door interlock or control fault', 'High-voltage diode, capacitor, or transformer fault', 'Magnetron or inverter fault'],
        stopWhen: 'Never remove a microwave cabinet or attempt to test its capacitor, magnetron, transformer, or inverter. High-voltage components can cause fatal shock even after the microwave is unplugged. Use qualified microwave service or replace the unit.',
        faqs: [
            { question: 'Why does my microwave spin but not heat?', answer: 'The turntable and fan can operate while the heating circuit is not producing microwave energy. Settings and demo mode are simple checks; persistent no-heat symptoms need qualified service.' },
            { question: 'Is it safe to replace a microwave magnetron myself?', answer: 'For most homeowners, no. Microwave high-voltage components can retain a dangerous charge after unplugging. Do not open the cabinet.' },
        ],
        videoSearch: 'microwave runs but does not heat manufacturer support safety',
        relatedSearches: ['microwave running but not heating', 'microwave turns on but food stays cold', 'microwave demo mode'],
],
        updatedAt: '2026-12-09',
    },
    {
        slug: 'gas-stove-burner-wont-light',
        title: 'Gas Stove Burner Won’t Light or Keeps Clicking',
        appliance: 'Range & Cooktop',
        summary: 'Check burner-cap alignment, moisture, and visible food debris while following strict gas-safety precautions.',
        intro: 'A gas surface burner that clicks without lighting may have a wet or dirty igniter area, a misaligned burner cap, or a gas-supply issue. A burner that lights but keeps clicking can have moisture or residue near the ignition electrode. Treat any gas odor as an immediate stop condition.',
        quickAnswer: 'If you smell gas, do not operate switches or create a flame. Leave the area and contact your gas utility or emergency services from a safe location. If there is no gas odor, turn the burner off, let it cool, and check that the removable cap is dry, clean, and correctly seated.',
        checks: [
            { title: 'Stop if you smell gas', detail: 'Turn the burner control off if safe to do so. Do not light matches, use electrical switches, or continue troubleshooting. Leave the area and call the gas utility or emergency services from outside.', result: 'A gas odor is not a DIY diagnostic symptom.' },
            { title: 'Let the burner cool and dry', detail: 'After cleaning or a spill, moisture can interfere with ignition. Allow the burner area to dry fully before trying again.', result: 'Clicking that stops after drying may have been caused by moisture.' },
            { title: 'Check the burner cap alignment', detail: 'With the burner cool and off, remove only user-removable parts and reseat the cap as described in the manual. A cap sitting crooked can prevent reliable ignition.', result: 'A correctly seated cap helps gas flow and flame formation as designed.' },
            { title: 'Clean visible food residue', detail: 'Use the manufacturer-recommended cleaning method around the burner head. Do not enlarge or probe gas ports with pins, wire, or sharp objects.', result: 'Food residue can obstruct ports and create an uneven or delayed flame.' },
        ],
        causes: ['Wet igniter or burner area', 'Misaligned burner cap', 'Food residue blocking burner ports', 'Ignition electrode or switch fault', 'Gas supply or regulator issue'],
        stopWhen: 'Stop immediately for gas odor, delayed ignition with a flare, yellow or unstable flame, or repeated ignition failure. Gas-line, valve, regulator, and combustion repairs must be handled by a qualified technician.',
        faqs: [
            { question: 'Why does my gas stove keep clicking after it lights?', answer: 'Moisture, food residue, a misaligned burner cap, or an ignition switch/electrode issue can keep the spark system active. Turn it off and let it cool and dry; seek service if clicking continues.' },
            { question: 'Can I clean a clogged gas burner with a needle?', answer: 'Do not enlarge or probe burner ports with sharp objects. Follow the cleaning instructions in the owner manual to avoid damaging the burner.' },
        ],
        videoSearch: 'gas cooktop burner clicking not lighting official manufacturer support',
        relatedSearches: ['gas stove burner clicking but not lighting', 'gas burner wont ignite', 'gas stove keeps clicking after lighting'],
    },
    {
        slug: 'oven-temperature-inaccurate',
        title: 'Oven Temperature Is Wrong: Calibration, Preheat & Sensor Clues',
        appliance: 'Oven & Range',
        summary: 'Understand uneven baking, long preheat times, temperature swings, and when an oven sensor or heating system needs service.',
        intro: 'An oven temperature complaint can come from normal cycling, incorrect rack position, a door that does not seal, calibration settings, or a component fault. Before replacing a sensor or control, compare the oven against a reliable oven thermometer over a full preheat and bake cycle.',
        quickAnswer: 'Check the owner manual for calibration settings, verify the rack position and door closure, and use an oven thermometer to compare the displayed setting with the actual cavity temperature. Do not adjust gas valves or access live electrical parts.',
        checks: [
            { title: 'Use an oven thermometer', detail: 'Place an oven-safe thermometer near the center rack and compare readings over a complete preheat and normal bake cycle. Oven temperature naturally cycles above and below the setpoint.', result: 'A single instant reading is not enough to prove the oven is inaccurate.' },
            { title: 'Check calibration and cooking mode', detail: 'Look for an offset or calibration setting in the manual. Confirm the oven is not in convection, Sabbath, proof, or another mode that changes expected behavior.', result: 'A calibration adjustment may be available on some models, but the allowable range varies.' },
            { title: 'Inspect door closure and rack position', detail: 'Make sure the door closes fully and the gasket is not visibly torn or displaced. Use the rack position recommended for the recipe and cooking mode.', result: 'Heat loss or poor placement can cause uneven results without a failed component.' },
            { title: 'Note preheat behavior and error codes', detail: 'Record how long preheat takes, whether the oven reaches the target, and any displayed code. Search the exact brand and model code before ordering a part.', result: 'Slow preheat, overshoot, and a code can point to different diagnostic paths.' },
        ],
        causes: ['Normal temperature cycling misunderstood as a fault', 'Calibration offset or incorrect cooking mode', 'Door gasket or closure issue', 'Temperature sensor or wiring fault', 'Bake element, igniter, or control fault'],
        stopWhen: 'Stop using the oven if you smell gas, see arcing, have repeated breaker trips, or notice a damaged element or wiring. Gas ignition and live electrical tests require qualified service.',
        faqs: [
            { question: 'How much can an oven temperature fluctuate?', answer: 'Many ovens cycle above and below the set temperature during normal operation. Compare the average over time with an oven thermometer and the manufacturer’s specifications rather than relying on one reading.' },
            { question: 'Can I calibrate my oven myself?', answer: 'Some models provide a user calibration offset in the settings. Use the owner manual and stay within the manufacturer’s allowed range.' },
        ],
        videoSearch: 'oven temperature inaccurate calibration official manufacturer support',
        relatedSearches: ['oven temperature not accurate', 'oven takes too long to preheat', 'oven temperature swings'],
    },
    {
        slug: 'range-oven-burner-not-heating',
        title: 'Electric Stove Burner Not Heating: Element & Connection Checks',
        appliance: 'Range & Cooktop',
        summary: 'Troubleshoot an electric surface element that stays cold, heats intermittently, or does not respond to its control.',
        intro: 'An electric cooktop element that will not heat may have a poor removable-element connection, a damaged element, a control switch fault, or an issue with the household supply. First determine whether one burner or every burner is affected.',
        quickAnswer: 'Turn the control off and let the surface cool. If your model has removable coil elements, inspect only the visible element and receptacle for obvious damage. Do not touch terminals or remove the cooktop while connected to power.',
        checks: [
            { title: 'Determine whether one or all elements are affected', detail: 'Check whether other surface elements and the oven work normally. Multiple dead elements may indicate a supply issue rather than several failed elements.', result: 'A single affected element narrows the fault to that element or its control path.' },
            { title: 'Inspect a removable coil element while cool', detail: 'If the owner manual says the element is user-removable, lift it out only as instructed and look for visible blistering, breaks, or damage. Do not bend or force the terminals.', result: 'Visible element damage is a reason to replace the correct model-specific part.' },
            { title: 'Check the receptacle for visible scorching', detail: 'Look without touching electrical contacts. A burnt or loose receptacle needs service; do not keep using that burner.', result: 'Scorching suggests a high-resistance connection that can overheat.' },
            { title: 'Record control behavior', detail: 'Note whether the indicator light works, whether the element heats intermittently, and whether the control feels loose. These details help distinguish the element from the infinite switch or wiring.', result: 'A glowing indicator does not prove the element is receiving correct power.' },
        ],
        causes: ['Failed surface heating element', 'Burned or loose element receptacle', 'Faulty infinite switch or electronic control', 'Supply or wiring fault'],
        stopWhen: 'Stop using the burner if you see scorching, sparks, melted material, or smell burning. Do not test live terminals or remove the cooktop unless qualified and power is isolated.',
        faqs: [
            { question: 'Can I swap two coil burners to test them?', answer: 'Only if the manufacturer identifies them as interchangeable and the manual permits removal. Turn the control off, allow the elements to cool, and never force a connection.' },
            { question: 'Why does my electric burner work sometimes?', answer: 'Intermittent operation can result from a worn element, loose or heat-damaged receptacle, switch, or wiring. Stop using a connection that shows signs of overheating.' },
        ],
        videoSearch: 'electric stove burner not heating manufacturer support',
        relatedSearches: ['electric stove burner not working', 'electric cooktop element not heating', 'stove burner works intermittently'],
    },
    {
        slug: 'refrigerator-ice-buildup',
        title: 'Refrigerator or Freezer Ice Buildup: Frost on Walls, Vents & Food',
        appliance: 'Refrigerator & Freezer',
        summary: 'Identify whether frost is caused by door air leaks, blocked airflow, a defrost issue, or normal moisture entering the compartment.',
        intro: 'A thin frost layer can form when warm, humid air enters a cold compartment. Heavy or recurring ice buildup, especially on a rear panel or around vents, can indicate a door-seal, airflow, or automatic defrost problem.',
        quickAnswer: 'Check that the door closes fully, the gasket seals around the opening, and food is not blocking vents. If heavy frost returns after the manufacturer-approved defrost procedure, arrange service rather than repeatedly chipping ice away.',
        checks: [
            { title: 'Check door closure and gasket contact', detail: 'Look for packages preventing closure, a torn gasket, or debris on the sealing surface. Clean the gasket gently according to the manual.', result: 'A door that leaks warm air can create recurring frost and temperature instability.' },
            { title: 'Keep vents clear', detail: 'Move food away from air outlets and returns. Use the manual to identify vent locations for your model.', result: 'Blocked vents can create uneven cooling and localized frost.' },
            { title: 'Note where ice forms', detail: 'Record whether frost appears on the freezer walls, around the evaporator cover, near the ice maker, or on food packages. Do not remove internal panels.', result: 'The frost location helps separate air-leak issues from defrost or water-system problems.' },
            { title: 'Check whether the problem returns', detail: 'If the manual permits a full manual defrost, follow its procedure and protect food. Never use sharp tools, open flames, or high-heat devices to remove ice.', result: 'Fast recurring frost suggests an underlying fault that needs diagnosis.' },
        ],
        causes: ['Door left open or damaged gasket', 'Blocked air vents or poor food placement', 'Defrost drain or defrost-system issue', 'Evaporator fan or air-circulation fault', 'Ice maker or water-line leak'],
        stopWhen: 'Stop if you see damaged wiring, water near electrical parts, or a need to access sealed-system or refrigerant components. Never chip ice with a knife or use a heat gun.',
        faqs: [
            { question: 'Why is my freezer frosting up so quickly?', answer: 'Frequent door opening, a poor gasket seal, warm food, blocked airflow, or a defrost-system fault can contribute. The pattern and location of frost matter.' },
            { question: 'Can I use a hair dryer to defrost it?', answer: 'Follow the manufacturer’s defrost instructions. Do not use high heat or electrical appliances around standing water; sharp tools and heat guns can damage the liner or refrigerant tubing.' },
        ],
        videoSearch: 'refrigerator freezer frost buildup door seal defrost official manufacturer support',
        relatedSearches: ['freezer icing up quickly', 'ice on back wall of refrigerator', 'refrigerator frost around vents'],
    },

    {
        slug: 'air-conditioner-not-cooling',
        title: 'Air Conditioner Not Cooling: Thermostat, Filter & Airflow Checks',
        appliance: 'Air Conditioner',
        summary: 'Start with thermostat settings, a dirty filter, blocked vents, and outdoor-unit airflow before assuming the AC needs refrigerant.',
        intro: 'An air conditioner that runs without cooling can have a simple airflow or control issue, but it can also have a frozen coil, electrical fault, or sealed-system problem. Check the easy external conditions first and avoid opening electrical compartments or refrigerant lines.',
        quickAnswer: 'Set the thermostat to Cool, confirm the set temperature is below the room temperature, replace or clean the filter as directed, and make sure supply and return vents are open. If the outdoor unit is not running, the coil is icing, or the breaker trips, stop and arrange HVAC service.',
        checks: [
            { title: 'Verify thermostat mode and setpoint', detail: 'Confirm the thermostat is set to Cool rather than Fan or Heat, the fan setting is appropriate, and the setpoint is below the current room temperature. Check batteries if the display is blank.', result: 'A setting or thermostat issue can prevent a normal cooling call.' },
            { title: 'Inspect the air filter', detail: 'Check the filter and replace it if dirty, using the size and type specified for the system. A heavily restricted filter can reduce airflow and contribute to coil icing.', result: 'If airflow improves after a filter change, monitor cooling and check whether ice returns.' },
            { title: 'Open registers and clear return-air paths', detail: 'Make sure supply registers and return grilles are not blocked by furniture, rugs, or stored items. Do not close many vents to force more air into other rooms.', result: 'Restricted airflow can make rooms warm and reduce system performance.' },
            { title: 'Look at the outdoor unit from a safe distance', detail: 'Check that leaves, grass, or stored items are not blocking the outdoor cabinet. Do not remove panels, reach through the grille, or spray electrical components.', result: 'Blocked airflow around the condenser can reduce heat rejection.' },
        ],
        causes: ['Incorrect thermostat mode or setpoint', 'Dirty air filter or blocked airflow', 'Frozen indoor coil or condensate issue', 'Outdoor fan, capacitor, or electrical fault', 'Refrigerant leak or compressor problem'],
        stopWhen: 'Turn cooling off and arrange HVAC service if ice forms on refrigerant lines or the indoor coil, the breaker trips, there is a burning smell, or the outdoor unit makes unusual electrical noises. Do not handle refrigerant or test live HVAC components.',
        faqs: [
            { question: 'Should I add refrigerant if my AC is not cooling?', answer: 'No. Low refrigerant usually indicates a leak, and refrigerant handling requires appropriate certification and equipment. Have the system inspected rather than adding refrigerant as a guess.' },
            { question: 'Why is my AC running but the house is still warm?', answer: 'A dirty filter, blocked return, thermostat setting, frozen coil, outdoor-unit issue, or sealed-system fault can all cause this. Check external airflow first and stop if ice or electrical symptoms appear.' },
        ],
        videoSearch: 'air conditioner not cooling thermostat filter airflow official HVAC manufacturer support',
        relatedSearches: ['AC running but not cooling', 'air conditioner blowing warm air', 'central AC not cooling house'],
],
        updatedAt: '2026-12-09',
    },
    {
        slug: 'furnace-not-heating',
        title: 'Furnace Not Heating: Thermostat, Filter & Safe First Checks',
        appliance: 'Furnace',
        summary: 'Check thermostat settings, airflow, the furnace power switch, and a tripped breaker before calling for heat-system service.',
        intro: 'A furnace that does not produce heat may not be receiving a call from the thermostat, may be shutting down on a safety condition, or may have an ignition, airflow, or control fault. The sequence differs between gas, electric, and heat-pump systems, so use the model manual and avoid bypassing safety devices.',
        quickAnswer: 'Confirm Heat mode and the thermostat setpoint, check the air filter, and verify the furnace switch and breaker are on. If the furnace repeatedly shuts down, the breaker trips, or you smell gas, stop troubleshooting and contact a qualified professional.',
        checks: [
            { title: 'Check thermostat mode and batteries', detail: 'Set the thermostat to Heat and raise the setpoint a few degrees above room temperature. Replace batteries if needed and check any schedule or hold setting.', result: 'If the thermostat is not calling for heat, the furnace may be operating normally.' },
            { title: 'Inspect the air filter and supply vents', detail: 'Replace a dirty filter with the specified size and type. Make sure supply registers are open and not blocked.', result: 'Restricted airflow can cause some furnaces to overheat and shut down on a safety limit.' },
            { title: 'Check the furnace switch and breaker once', detail: 'If accessible without removing a panel, confirm the service switch is on and inspect the breaker. If it trips again after one reset, leave it off and arrange service.', result: 'A repeated trip indicates an electrical fault and should not be reset repeatedly.' },
            { title: 'Record the indicator light or displayed fault', detail: 'If your furnace has a user-visible status light or display, note the flash pattern or code and look it up in the exact model manual. Do not remove sealed burner or electrical panels to view it.', result: 'The diagnostic code can help a technician identify the safety or ignition sequence that stopped.' },
        ],
        causes: ['Thermostat setting, schedule, or battery issue', 'Dirty filter or restricted airflow', 'Power supply or service-switch issue', 'Ignition, flame-sensing, or limit-switch fault', 'Blower, control board, or fuel-supply issue'],
        stopWhen: 'If you smell gas, leave the building without operating switches and call the gas utility or emergency services from outside. Stop for repeated breaker trips, soot, unusual combustion odors, or repeated ignition attempts. Do not bypass furnace safeties or open burner compartments.',
        faqs: [
            { question: 'Why does my furnace start and then shut off?', answer: 'Restricted airflow, a dirty filter, a flame-sensing or ignition problem, or a safety-limit condition can interrupt the heating cycle. Record the visible fault code and arrange service if it repeats.' },
            { question: 'Can I reset my furnace by turning the power off?', answer: 'A power cycle may clear a temporary control state, but it will not repair an underlying safety or ignition fault. Follow the manufacturer instructions and do not repeatedly reset a furnace that keeps shutting down.' },
        ],
        videoSearch: 'furnace not heating thermostat filter troubleshooting official manufacturer support',
        relatedSearches: ['furnace blowing cold air', 'heater not turning on', 'gas furnace starts then shuts off'],
],
        updatedAt: '2026-12-09',
    },
    {
        slug: 'garbage-disposal-humming',
        title: 'Garbage Disposal Humming but Not Spinning: Safe Jam Checks',
        appliance: 'Garbage Disposal',
        summary: 'A humming disposal may have a jammed grinding plate or a motor fault. Learn the safe power-off checks before using the manufacturer’s clearing tool.',
        intro: 'A disposal that hums but does not grind is often stalled by an object or jam in the grinding chamber. Leaving it powered while stalled can overheat the motor. Never put your hand into the disposal, even when the wall switch is off.',
        quickAnswer: 'Turn the wall switch off immediately. If the unit has a dedicated breaker, switch it off before inspecting anything. Use only the manufacturer-provided or specified jam-clearing wrench from the bottom socket if your model has one; never reach into the chamber.',
        checks: [
            { title: 'Switch the disposal off and isolate power', detail: 'Turn off the wall switch and, when accessible, switch off the dedicated breaker before clearing a jam. Verify the switch cannot be turned on accidentally.', result: 'A stalled disposal should not remain energized while you troubleshoot.' },
            { title: 'Use the model-approved jam-clearing method', detail: 'If the owner manual specifies a hex wrench or clearing tool, insert it into the bottom socket and work it as directed until the grinding plate moves freely. Not all models have this feature.', result: 'A plate that frees up may have been mechanically jammed.' },
            { title: 'Remove visible debris without using your hand', detail: 'With power isolated, use long pliers or tongs to remove visible foreign objects from the opening. Keep fingers and hands out of the chamber and do not force the grinding components.', result: 'Glass, bones, utensils, and other objects can prevent the plate from turning.' },
            { title: 'Reset only after the jam is cleared', detail: 'If your model has a reset button, follow the manual after the unit is clear and cool. Restore power and test briefly with cold running water; stop if it only hums again.', result: 'A repeat stall can indicate a remaining obstruction or motor fault.' },
        ],
        causes: ['Foreign object wedged in grinding chamber', 'Grinding plate or impeller jam', 'Motor thermal overload after stalling', 'Failed motor or internal electrical fault'],
        stopWhen: 'Never put your hand inside the disposal. Stop if the unit leaks, trips the breaker, smells burnt, or remains jammed after the approved clearing procedure. Do not use chemical drain cleaners in the disposal.',
        faqs: [
            { question: 'Can I put my hand in the disposal if the switch is off?', answer: 'No. Isolate power and use long-handled tools for visible debris. Hands should never enter the grinding chamber.' },
            { question: 'Why does the disposal hum and then stop?', answer: 'The motor may be stalled by a jam and then protected by its thermal overload. Clear the obstruction using the manufacturer-approved method before resetting.' },
        ],
        videoSearch: 'garbage disposal humming jam clearing manufacturer official support',
        relatedSearches: ['garbage disposal humming not spinning', 'garbage disposal jammed', 'garbage disposal reset button'],
    },
    {
        slug: 'washer-dryer-combo-not-drying',
        title: 'Washer-Dryer Combo Not Drying: Load Size, Filters & Condenser Care',
        appliance: 'Combination Washer / Dryer',
        summary: 'Troubleshoot a combo unit that washes normally but leaves clothes damp, taking account of vented and ventless designs.',
        intro: 'Washer-dryer combination units can use different drying systems. Many are ventless and rely on a condenser or heat-exchanger path, so advice for a conventional vented tumble dryer may not apply. Start with the model manual, load size, and user-maintenance filters.',
        quickAnswer: 'Reduce the load to the manufacturer’s drying capacity, select the correct dry cycle, and clean the user-serviceable lint, drain, or condenser filters exactly as the manual describes. Do not assume the unit has a conventional exterior dryer vent.',
        checks: [
            { title: 'Check the drying capacity separately from wash capacity', detail: 'Many combo units can wash a larger load than they can dry. Remove part of the load and run the recommended dry cycle for the smaller amount.', result: 'If a smaller load dries normally, overloading may be the main issue.' },
            { title: 'Confirm the selected drying program', detail: 'Check that the cycle includes drying rather than wash-only or a low-temperature option. Sensor-dry and timed-dry settings behave differently across models.', result: 'A cycle setting can leave laundry damp without a component failure.' },
            { title: 'Clean the user-serviceable filters and condenser path', detail: 'Follow the exact manual for lint filters, drain filters, and condenser or heat-exchanger cleaning. Some designs have a self-cleaning system; do not remove sealed panels.', result: 'Restricted lint or condenser airflow can lengthen drying time.' },
            { title: 'Check drainage and spin performance', detail: 'If clothes come out unusually wet at the end of the wash, check for a drain or spin problem first. The dryer stage cannot compensate for a load that retains excess water.', result: 'A washer-side drain or spin fault may be the real reason drying takes too long.' },
        ],
        causes: ['Drying load exceeds the combo unit’s rated capacity', 'Incorrect cycle or low-temperature setting', 'Blocked user-serviceable lint or condenser filter', 'Poor drain or spin performance', 'Heating, fan, sensor, or control fault'],
        stopWhen: 'Stop if you smell burning, see water near electrical components, or need to access internal heating, wiring, or sealed panels. Follow the manufacturer service guidance for the exact combo model.',
        faqs: [
            { question: 'Why does my washer-dryer combo wash well but not dry?', answer: 'Drying capacity is often lower than wash capacity, and lint or condenser maintenance may be required. Check the load size and maintenance steps for your exact model.' },
            { question: 'Does a ventless washer-dryer combo need an outside vent?', answer: 'Many combos are ventless, but designs vary. Do not install or troubleshoot it like a conventional dryer unless the manufacturer specifies an exhaust vent.' },
        ],
        videoSearch: 'washer dryer combo not drying condenser filter official manufacturer support',
        relatedSearches: ['washer dryer combo clothes still wet', 'all in one washer dryer not drying', 'ventless washer dryer drying slowly'],
    },

    {
        slug: 'refrigerator-ice-maker-not-working',
        title: 'Refrigerator Ice Maker Not Working: Safe Checks',
        appliance: 'Refrigerator ice maker',
        summary: 'Check the ice maker settings, water supply, filter, freezer temperature, and signs that service may be needed.',
        intro: 'An ice maker can stop producing ice because it is switched off, the freezer is too warm, water flow is restricted, or the ice maker itself has a fault. Start with settings and accessible water components before assuming an internal part has failed.',
        quickAnswer: 'Confirm the ice maker is switched on, the freezer is at the manufacturer-recommended temperature, and the water supply valve is open. Check whether the dispenser still provides water and replace an overdue filter with the correct model. Do not remove panels or work on water lines while the refrigerator is energized.',
        checks: [
            { title: 'Confirm the ice maker is turned on', detail: 'Check the control panel, wire shutoff arm, or ice maker switch described in the owner manual. Make sure a storage bin is seated correctly.', result: 'A disabled ice maker or mis-seated bin can stop production without a mechanical failure.' },
            { title: 'Check freezer temperature and airflow', detail: 'Use the display or an appliance thermometer and compare the reading with the manual. Avoid blocking freezer air vents with food.', result: 'A freezer that is too warm may not freeze water quickly enough to harvest ice.' },
            { title: 'Check water dispensing and the filter', detail: 'If the refrigerator has a water dispenser, see whether flow is normal. Check filter age and install only the specified replacement, following the manual.', result: 'Weak or absent water flow can point to a closed supply valve, clogged filter, frozen line, or water inlet issue.' }
        ],
        causes: ['Ice maker switched off or bin not seated', 'Freezer temperature too warm', 'Restricted water supply or overdue filter', 'Frozen fill tube or water inlet valve fault', 'Ice maker module or sensor failure'],
        stopWhen: 'Stop if you find a leaking water line, need to remove sealed panels, or suspect a frozen internal water line. Do not use sharp tools or heat guns to thaw components. Electrical and sealed-system repairs require a qualified technician.',
        faqs: [
            { question: 'Why does my refrigerator still dispense water but not make ice?', answer: 'The ice maker can have a separate shutoff, temperature, fill-tube, or module issue even when the dispenser works. Check the ice maker settings and freezer temperature first.' },
            { question: 'How long should a refrigerator take to make ice?', answer: 'Recovery time varies by model, temperature, and how often the door is opened. Consult the owner manual for the expected first harvest after installation or service.' }
        ],
        videoSearch: 'refrigerator ice maker not making ice manufacturer support troubleshooting',
        relatedSearches: ['fridge ice maker stopped making ice', 'refrigerator not producing ice', 'ice maker no water', 'ice maker not filling',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'dishwasher-smells-bad',
        title: 'Dishwasher Smells Bad: Remove Odors and Find the Cause',
        appliance: 'Dishwasher',
        summary: 'Track down sour or rotten odors by checking the filter, spray arms, door seal, drain area, and sink connection.',
        intro: 'Persistent dishwasher odors usually come from trapped food soil, standing water, a dirty filter, or a drainage issue. A hot cleaning cycle can help after the source is removed, but fragrance products alone will not solve a blocked drain or plumbing problem.',
        quickAnswer: 'Remove dishes, clean the user-removable filter according to the manual, wipe the door gasket, and check for visible debris around the drain. If water remains in the tub after a completed cycle, troubleshoot drainage rather than repeatedly running cleaner.',
        checks: [
            { title: 'Clean the removable filter', detail: 'Follow the manual to remove and rinse the filter assembly. Use a soft brush and avoid damaging fine mesh or seals.', result: 'Food residue in the filter is a common source of sour or rotten smells.' },
            { title: 'Inspect the spray arms and door seal', detail: 'Look for food particles in accessible spray-arm openings and wipe the door gasket and lower door edge with a damp cloth.', result: 'Debris around spray arms and seals can hold moisture and odor-causing residue.' },
            { title: 'Check for standing water and drain clues', detail: 'After a cycle, note whether water remains in the bottom. Check only the accessible sink air gap or disposal connection if your installation has one.', result: 'Standing water can indicate a clogged filter, kinked drain hose, blocked air gap, or drain pump issue.' }
        ],
        causes: ['Dirty or incorrectly seated filter', 'Food debris in spray arms or door gasket', 'Drain hose or air gap restriction', 'Dishwasher not reaching an effective wash temperature', 'Plumbing odor entering through an incorrect drain connection'],
        stopWhen: 'Stop if water leaks onto the floor, you smell burning or electrical odor, or clearing the drain requires removing panels or handling wiring. Persistent sewer-like odors may need a plumber to inspect the drain installation.',
        faqs: [
            { question: 'Can I use vinegar to clean my dishwasher?', answer: 'Check the manufacturer instructions first. Some manufacturers discourage vinegar because repeated use can affect rubber parts or finishes. Use a dishwasher cleaner approved for your model.' },
            { question: 'Why does my dishwasher smell like sewage?', answer: 'A drain connection, air gap, or plumbing trap issue may allow odors to enter. If filter cleaning does not resolve it, have the drain installation checked.' }
        ],
        videoSearch: 'dishwasher smells bad clean filter drain hose manufacturer support',
        relatedSearches: ['dishwasher smells like rotten eggs', 'dishwasher smells sour', 'dishwasher stinks after wash', 'dishwasher odor standing water',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'oven-not-heating',
        title: 'Oven Not Heating: Check Settings, Power, and Common Faults',
        appliance: 'Oven and range',
        summary: 'Find out why an electric or gas oven is not reaching temperature, while avoiding unsafe burner and electrical repairs.',
        intro: 'An oven that stays cold, heats slowly, or never reaches the set temperature may have a setting, power, igniter, heating element, sensor, or control issue. The safe first checks differ between electric and gas models, so identify the fuel type before troubleshooting.',
        quickAnswer: 'Confirm the oven is not in demo, Sabbath, delay-start, or self-clean mode, and verify the clock and selected cooking mode. For an electric range, check whether the home breaker has tripped. For a gas oven that will not ignite, do not attempt to light it manually; stop if you smell gas.',
        checks: [
            { title: 'Confirm the cooking mode and controls', detail: 'Check the clock, timer, delay-start, lock, and demo settings in the owner manual. Select a standard bake mode and a moderate temperature.', result: 'An unintended mode or delayed start can make a working oven appear unresponsive.' },
            { title: 'Check the household breaker safely', detail: 'If the oven is electric and the display or heating is abnormal, look at the labeled breaker without removing the electrical panel cover. Reset only according to the panel instructions.', result: 'Some electric ranges can show partial operation when one side of the supply is interrupted.' },
            { title: 'Note whether the oven heats at all', detail: 'Observe from outside during a normal preheat. Record any error code, unusual clicking, or whether the temperature rises slowly; do not touch heating elements or internal components.', result: 'The symptoms help a technician distinguish a control, sensor, igniter, or heating-element problem.' }
        ],
        causes: ['Incorrect mode, clock, or delayed-start setting', 'Tripped or incomplete household power supply', 'Failed bake element or temperature sensor', 'Gas igniter or safety-valve fault', 'Control board or wiring problem'],
        stopWhen: 'If you smell gas, leave the area, avoid switches or flames, and contact the gas utility or emergency services from a safe location. Do not remove the oven back panel, test live voltage, or replace gas components yourself.',
        faqs: [
            { question: 'Can I use the stovetop if my gas oven will not heat?', answer: 'Do not use the appliance if you smell gas or suspect a gas leak. Otherwise, follow the manufacturer guidance and arrange service for the oven fault.' },
            { question: 'Why does my oven take so long to preheat?', answer: 'A door seal issue, incorrect rack or cookware setup, weak heating component, or sensor problem may affect preheat. Compare performance with the model manual and avoid repeatedly changing calibration without diagnosis.' }
        ],
        videoSearch: 'oven not heating electric gas manufacturer support troubleshooting',
        relatedSearches: ['electric oven not heating up', 'gas oven not igniting', 'oven takes too long to preheat', 'oven not reaching temperature',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'microwave-not-heating',
        title: 'Microwave Not Heating: Safe Troubleshooting',
        appliance: 'Microwave',
        summary: 'Check power level, settings, door closure, and turntable operation without opening the microwave cabinet.',
        intro: 'A microwave that runs but does not warm food may be set to a low power level, have a door-latch problem, or have an internal high-voltage component fault. Microwave ovens can retain dangerous electrical energy even after unplugging, so internal repairs are not a DIY task.',
        quickAnswer: 'Verify the power level is set correctly, use a microwave-safe cup of water for a brief test, and confirm the door closes normally. If the unit runs but does not heat, stop using it and arrange qualified service. Never remove the outer cover.',
        checks: [
            { title: 'Check the selected power level', detail: 'Make sure the control is not set to defrost, keep-warm, or a reduced power level. Consult the manual for the correct setting.', result: 'A low-power or special mode can make heating seem weak or inconsistent.' },
            { title: 'Check the door and latch area', detail: 'Look for visible food debris around the door edge and confirm the door closes evenly. Do not bend hinges or defeat safety switches.', result: 'A door that does not close correctly may prevent normal operation.' },
            { title: 'Run a brief water test', detail: 'Place a microwave-safe cup of water inside and run a short heating cycle while observing from outside. Do not run the microwave empty.', result: 'If the oven runs normally but the water stays cold, an internal heating-system fault is likely.' }
        ],
        causes: ['Incorrect power or cooking mode', 'Door latch or interlock problem', 'Internal high-voltage component failure', 'Control or sensor fault'],
        stopWhen: 'Stop using the microwave if it sparks, smells burnt, makes unusual buzzing noises, or runs without heating. Never remove the cabinet or attempt capacitor, magnetron, or interlock repairs. Have a qualified appliance technician handle internal service.',
        faqs: [
            { question: 'Is it safe to use a microwave that runs but does not heat?', answer: 'Do not continue using it if it behaves abnormally. Stop the cycle and arrange service; internal components can be hazardous.' },
            { question: 'Can I replace a microwave fuse myself?', answer: 'Internal microwave service is not recommended as a DIY repair because hazardous voltage may remain after unplugging. Use a qualified technician.' }
        ],
        videoSearch: 'microwave runs but does not heat manufacturer support safety',
        relatedSearches: ['microwave runs but food stays cold', 'microwave not warming food', 'microwave no heat']
    },
    {
        slug: 'air-conditioner-not-cooling',
        title: 'Air Conditioner Not Cooling: Simple Checks First',
        appliance: 'Air conditioner',
        summary: 'Check thermostat settings, filters, airflow, outdoor-unit clearance, and warning signs that require HVAC service.',
        intro: 'An air conditioner can run without cooling effectively when airflow is restricted, settings are incorrect, the outdoor unit cannot reject heat, or the refrigeration system needs service. Start with accessible maintenance and do not open refrigerant lines or electrical compartments.',
        quickAnswer: 'Set the thermostat to Cool, choose a temperature below the room temperature, and check that the filter is clean and supply vents are open. Make sure the outdoor unit has clear space around it. If the system ices up, shut cooling off and call an HVAC professional if it does not recover after the manufacturer-recommended thaw period.',
        checks: [
            { title: 'Verify thermostat mode and settings', detail: 'Confirm the system is set to Cool rather than Fan or Heat, the schedule is not overriding the setpoint, and the batteries are good if applicable.', result: 'Incorrect settings can make the fan run without calling for cooling.' },
            { title: 'Inspect the air filter and vents', detail: 'Check the filter and replace or clean it as directed. Make sure return grilles and supply vents are not blocked by furniture or curtains.', result: 'Restricted airflow can reduce cooling and contribute to coil icing.' },
            { title: 'Check outdoor-unit airflow', detail: 'From a safe distance, look for leaves or objects blocking the outdoor unit. Do not remove panels, spray electrical parts, or reach through the grille.', result: 'Blocked airflow around the condenser can reduce heat transfer and cooling capacity.' }
        ],
        causes: ['Thermostat mode or schedule issue', 'Dirty air filter or blocked vents', 'Outdoor unit airflow obstruction', 'Frozen indoor coil or condensate issue', 'Refrigerant leak, compressor, or electrical fault'],
        stopWhen: 'Turn the system off and seek HVAC service if you see ice on refrigerant lines or coils, hear electrical buzzing, smell burning, or suspect a refrigerant leak. Do not handle refrigerant or open electrical panels.',
        faqs: [
            { question: 'Why is my AC running but blowing warm air?', answer: 'Check thermostat mode, filter condition, and outdoor-unit clearance. If these are correct, the system may have a refrigerant, compressor, or electrical fault that needs professional diagnosis.' },
            { question: 'Should I run my AC if the indoor coil is frozen?', answer: 'No. Turn cooling off and follow the manufacturer guidance. Continued operation can worsen the problem; have the cause checked if icing returns.' }
        ],
        videoSearch: 'air conditioner not cooling thermostat filter outdoor unit HVAC troubleshooting',
        relatedSearches: ['central air conditioner blowing warm air', 'AC running but not cooling', 'air conditioner frozen coil', 'AC weak airflow']
    },
    {
        slug: 'furnace-not-heating',
        title: 'Furnace Not Heating: Thermostat and Safe First Checks',
        appliance: 'Furnace',
        summary: 'Check thermostat settings, the air filter, supply vents, and visible status indicators before calling an HVAC technician.',
        intro: 'A furnace may fail to heat because of thermostat settings, restricted airflow, a power interruption, or a safety/control fault. Gas furnaces involve combustion and venting, so keep troubleshooting to user-level checks and never bypass a safety switch.',
        quickAnswer: 'Set the thermostat to Heat, raise the setpoint a few degrees, and check the furnace switch and breaker. Replace a dirty filter with the correct size and confirm supply vents are open. If you smell gas or a carbon-monoxide alarm sounds, leave the building and contact emergency services or the gas utility from outside.',
        checks: [
            { title: 'Check thermostat mode and batteries', detail: 'Confirm Heat mode, a setpoint above room temperature, and a working schedule. Replace thermostat batteries if the model uses them.', result: 'A setting or power issue can prevent a call for heat.' },
            { title: 'Check the air filter and vents', detail: 'Inspect the filter and replace it if dirty, using the size and type specified for the system. Make sure return and supply grilles are unobstructed.', result: 'Poor airflow can cause some furnaces to shut down on a safety limit.' },
            { title: 'Observe the status light without opening panels', detail: 'If the manufacturer provides an exterior viewing window, note the flash pattern and compare it with the manual. Do not remove safety panels while the furnace operates.', result: 'A diagnostic light code can help a technician identify the affected system.' }
        ],
        causes: ['Thermostat setting or power issue', 'Dirty filter or restricted airflow', 'Ignition or flame-sensing fault', 'Blocked venting or condensate drain', 'Control, blower, or safety-limit fault'],
        stopWhen: 'If you smell gas, hear a carbon-monoxide alarm, see soot, or suspect exhaust fumes, leave immediately and call for help from a safe location. Do not open gas components, bypass switches, or attempt combustion adjustments.',
        faqs: [
            { question: 'Why does my furnace start and then shut off?', answer: 'Restricted airflow, flame-sensing, venting, or safety-limit issues can cause short cycling. Check the filter and thermostat, then arrange service if it continues.' },
            { question: 'Can a dirty filter stop a furnace from heating?', answer: 'Yes. A severely restricted filter can reduce airflow and cause some systems to shut down to protect themselves.' }
        ],
        videoSearch: 'furnace not heating thermostat filter manufacturer HVAC safety troubleshooting',
        relatedSearches: ['gas furnace not turning on', 'furnace blowing cold air', 'furnace starts then stops', 'heater not working']
    },
    {
        slug: 'water-heater-no-hot-water',
        title: 'Water Heater Not Producing Hot Water: What to Check',
        appliance: 'Water heater',
        summary: 'Identify common electric and gas water-heater symptoms, check user settings, and recognize when professional service is needed.',
        intro: 'No hot water can result from a tripped breaker, thermostat setting, pilot or ignition issue, an empty or leaking tank, or a failed heating component. Electric and gas models have different hazards; do not remove access covers or attempt burner or wiring repairs.',
        quickAnswer: 'Check whether the issue affects every hot-water tap, look for a visible leak, and confirm the water-heater control has not been switched off. For electric models, inspect the labeled breaker only. For gas models, do not relight or service components unless the exact manufacturer instructions say the task is user-serviceable and there is no smell of gas.',
        checks: [
            { title: 'Confirm whether all hot-water taps are affected', detail: 'Test more than one faucet after allowing the system time to recover. If only one fixture is affected, the problem may be local to that faucet or mixing valve.', result: 'A whole-home hot-water problem points toward the heater or its supply rather than one tap.' },
            { title: 'Look for leaks or unusual discharge', detail: 'Check around the tank and visible piping for water, corrosion, or continuous discharge from the temperature-pressure relief pipe. Do not cap or block a discharge pipe.', result: 'Leaks or relief-valve discharge need prompt professional assessment.' },
            { title: 'Check accessible controls and breaker', detail: 'Confirm the control is set to the normal user setting. For electric units, look for a tripped labeled breaker; do not remove covers or touch wiring.', result: 'A power interruption or setting change may explain loss of hot water.' }
        ],
        causes: ['Power supply or breaker issue on electric models', 'Pilot, ignition, or gas supply issue', 'Heating element or thermostat fault', 'Sediment buildup or undersized capacity', 'Leak, relief-valve issue, or plumbing fault'],
        stopWhen: 'If you smell gas, leave and call the gas utility or emergency services from outside. If the tank is leaking, the relief valve is discharging continuously, or water is near electrical components, keep clear and contact a qualified plumber or technician.',
        faqs: [
            { question: 'Why is my water heater only producing lukewarm water?', answer: 'A thermostat setting, heating element, mixing valve, sediment, or capacity issue may be responsible. The exact diagnosis depends on whether the heater is gas or electric.' },
            { question: 'Should I drain my water heater to fix no hot water?', answer: 'Draining is a maintenance procedure that varies by model and can involve hot water and pressure hazards. Follow the manufacturer schedule or use a qualified professional.' }
        ],
        videoSearch: 'water heater no hot water electric gas manufacturer troubleshooting',
        relatedSearches: ['no hot water in house', 'water heater not heating', 'hot water runs out quickly', 'electric water heater no hot water',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'garage-door-opener-not-working',
        title: 'Garage Door Opener Not Working: Remote, Sensor, and Power Checks',
        appliance: 'Garage door opener',
        summary: 'Troubleshoot a nonresponsive opener, remote control, safety sensors, and door reversal without adjusting springs or cables.',
        intro: 'A garage door opener that will not respond may have a power, remote, wall-control, or safety-sensor issue. A door that is heavy, crooked, or has a broken spring is a mechanical hazard; do not try to lift or repair it yourself.',
        quickAnswer: 'Make sure the opener has power, replace the remote battery if needed, and check that the photo-eye safety sensors are aligned and unobstructed. If the door is crooked, unusually heavy, has a broken spring, or the cables are loose, stop using it and call a garage-door professional.',
        checks: [
            { title: 'Check opener power and wall control', detail: 'Confirm the outlet or dedicated circuit has power and check the wall control for a lock or vacation setting. Do not open the motor housing.', result: 'No response from both wall control and remote can indicate a power or opener issue.' },
            { title: 'Replace the remote battery and test close range', detail: 'Install the battery type specified by the remote manual and test near the opener. Reprogram only using the manufacturer procedure.', result: 'A weak battery or lost remote programming can prevent activation.' },
            { title: 'Inspect photo-eye safety sensors', detail: 'Look for blocked lenses, dirt, or visibly misaligned sensor indicators near the floor. Keep children and pets away while testing.', result: 'A blocked or misaligned beam can prevent the door from closing.' }
        ],
        causes: ['Power interruption or locked wall control', 'Remote battery or programming issue', 'Dirty or misaligned safety sensors', 'Door track obstruction or mechanical binding', 'Opener motor, logic board, spring, or cable failure'],
        stopWhen: 'Do not adjust torsion springs, extension springs, lift cables, or bottom brackets. These components are under high tension and can cause severe injury. Stop using the door if it is crooked, unusually heavy, or makes a sudden loud bang.',
        faqs: [
            { question: 'Why does my garage door start closing and then reverse?', answer: 'Photo-eye sensors, an obstruction, travel limits, or force settings may be involved. Check only the visible sensor lenses and clear obstructions; leave spring and force adjustments to a trained technician.' },
            { question: 'Can I open a garage door with a broken spring?', answer: 'Do not attempt to lift or operate it. A broken spring can make the door extremely heavy and unsafe.' }
        ],
        videoSearch: 'garage door opener remote safety sensors troubleshooting manufacturer',
        relatedSearches: ['garage door opener not responding', 'garage door will not close', 'garage door reverses when closing', 'garage door remote not working',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'vacuum-cleaner-lost-suction',
        title: 'Vacuum Cleaner Lost Suction: Filters, Hose, and Brush Checks',
        appliance: 'Vacuum cleaner',
        summary: 'Restore airflow by checking the dust bin, bag, filters, hose, floor head, and brush roll using the model manual.',
        intro: 'Weak suction is often caused by a full dust container, clogged filter, blocked hose, or tangled brush roll. Cordless models may also reduce power when the battery is low or a thermal protection system activates.',
        quickAnswer: 'Turn the vacuum off and unplug it or remove the battery before clearing blockages. Empty the bin or replace the bag, clean or replace filters as directed, and inspect accessible hose and floor-head openings. Let an overheated vacuum cool fully before restarting.',
        checks: [
            { title: 'Empty the bin or replace the bag', detail: 'Follow the fill indicator and avoid compacting debris above the marked line. Refit the container or bag door securely.', result: 'A full container can restrict airflow and reduce pickup.' },
            { title: 'Clean or replace the filters', detail: 'Check whether filters are washable or disposable. Wash only parts marked washable and let them dry completely before reinstalling.', result: 'A dirty or damp filter can cause poor airflow or damage.' },
            { title: 'Check the hose and floor head for blockages', detail: 'With power disconnected, inspect accessible openings for hair, paper, or debris. Do not push sharp objects through the hose.', result: 'A localized blockage can cause weak suction or unusual noise.' }
        ],
        causes: ['Full dust bin or bag', 'Clogged, incorrectly installed, or damp filter', 'Blocked hose, wand, or floor head', 'Tangled brush roll or worn belt', 'Battery, motor, or thermal-protection issue'],
        stopWhen: 'Stop if you smell burning, see sparks, hear grinding, or the cord or battery is damaged. Do not operate the vacuum with filters removed or wet. Battery-pack repairs should be handled by the manufacturer or qualified service provider.',
        faqs: [
            { question: 'Why does my vacuum have suction at the hose but not the floor head?', answer: 'The floor head, wand connection, brush roll, or an internal passage may be blocked. Check accessible parts with power disconnected.' },
            { question: 'Can I wash my vacuum filter?', answer: 'Only if the manufacturer identifies it as washable. Some filters must be replaced, and washable filters must dry completely before use.' }
        ],
        videoSearch: 'vacuum cleaner low suction clean filter hose manufacturer support',
        relatedSearches: ['vacuum has no suction', 'vacuum cleaner weak suction', 'vacuum losing suction', 'vacuum brush not spinning',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'coffee-maker-not-brewing',
        title: 'Coffee Maker Not Brewing: Water Flow and Cleaning Checks',
        appliance: 'Coffee maker',
        summary: 'Check the reservoir, brew settings, removable parts, and descaling needs when a coffee maker will not brew.',
        intro: 'A coffee maker that hums, drips slowly, or will not start may have an empty or mis-seated reservoir, clogged outlet, scale buildup, or a control issue. Cleaning and descaling instructions vary by machine, especially for espresso and pod systems.',
        quickAnswer: 'Check that the reservoir is filled and seated correctly, the brew basket or pod holder is installed, and the machine is not showing a descale or cleaning alert. Clean removable parts and run only the manufacturer-approved cleaning or descaling cycle.',
        checks: [
            { title: 'Check the water reservoir and brew setup', detail: 'Fill the reservoir to the marked level, reseat it, and confirm the basket, carafe, or pod holder is installed correctly.', result: 'A mis-seated reservoir or brew component can interrupt the brewing cycle.' },
            { title: 'Clean removable water-contact parts', detail: 'Wash the removable basket, pod holder, drip tray, and carafe as directed. Check for coffee grounds blocking an accessible outlet.', result: 'Coffee oils and grounds can obstruct flow and affect taste.' },
            { title: 'Run the approved descaling cycle', detail: 'Use the cleaning product and process specified for the model. Do not substitute vinegar unless the manufacturer explicitly permits it.', result: 'Mineral scale can slow or stop water flow through the heater and tubing.' }
        ],
        causes: ['Reservoir not seated or water level too low', 'Clogged brew outlet or removable component', 'Mineral scale buildup', 'Incorrect brew mode or cleaning lockout', 'Pump, heater, or control fault'],
        stopWhen: 'Unplug the machine if it leaks, trips a breaker, smells burnt, or has damaged wiring. Do not open the housing or work on internal heating and pump components while connected to power.',
        faqs: [
            { question: 'Why does my coffee maker make noise but no coffee comes out?', answer: 'The reservoir may not be seated, the water path may be blocked by scale, or the pump may have a fault. Check the manual-approved cleaning steps first.' },
            { question: 'Can I descale every coffee maker with vinegar?', answer: 'No. Some manufacturers warn against vinegar or require a specific descaling solution. Follow the instructions for your exact model.' }
        ],
        videoSearch: 'coffee maker not brewing descaling manufacturer support',
        relatedSearches: ['coffee machine not dispensing water', 'keurig not brewing', 'espresso machine no water flow', 'coffee maker clogged',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'air-fryer-not-turning-on',
        title: 'Air Fryer Not Turning On: Basket, Outlet, and Control Checks',
        appliance: 'Air fryer',
        summary: 'Check the outlet, basket seating, timer, and accessible cleaning points when an air fryer will not start.',
        intro: 'Air fryers commonly use basket-position interlocks and electronic controls. A unit that will not start may have a power issue, an incorrectly seated drawer, a control lock, or an internal fault. Do not bypass safety switches.',
        quickAnswer: 'Unplug the air fryer, allow it to cool, and check that the basket or drawer is fully seated and free of debris. Test the outlet with another small appliance and inspect the cord for visible damage. If the unit remains unresponsive, arrange service rather than opening the housing.',
        checks: [
            { title: 'Check the outlet and power cord', detail: 'Try a known-working outlet and inspect the cord and plug for cuts, discoloration, or heat damage. Avoid extension cords unless the manual permits them.', result: 'A power supply issue can make the air fryer appear completely dead.' },
            { title: 'Reseat the basket or drawer', detail: 'Remove crumbs around the accessible rails and reinstall the basket fully after the unit cools.', result: 'A safety interlock may prevent operation if the drawer is not seated.' },
            { title: 'Check the controls and lock setting', detail: 'Review the manual for child lock, pause, preheat, timer, and reset instructions. Do not repeatedly power-cycle a unit that trips the outlet.', result: 'A control setting or interrupted cycle may be preventing a new start.' }
        ],
        causes: ['Loose outlet connection or damaged cord', 'Basket or drawer interlock not engaged', 'Control lock or paused cycle', 'Overheat protection activated', 'Internal fuse, control, or wiring fault'],
        stopWhen: 'Stop using the appliance if the plug becomes hot, the outlet trips repeatedly, the unit smokes, or you smell burning plastic. Do not open the case or bypass the basket interlock.',
        faqs: [
            { question: 'Why does my air fryer turn on but not start cooking?', answer: 'The basket may not be seated, the timer may not be set, or the unit may be paused or locked. Check the exact model instructions.' },
            { question: 'Can I reset an air fryer?', answer: 'Some models have a reset or power-cycle procedure, while others do not. Use only the manufacturer instructions and stop if the appliance trips power or overheats.' }
        ],
        videoSearch: 'air fryer not turning on basket drawer interlock manufacturer troubleshooting',
        relatedSearches: ['air fryer wont turn on', 'air fryer display not working', 'air fryer not heating', 'air fryer basket not detected',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'sump-pump-not-working',
        title: 'Sump Pump Not Working: Power, Float, and Discharge Checks',
        appliance: 'Sump pump',
        summary: 'Check the power source, float movement, pit obstructions, and discharge outlet when a sump pump fails to run.',
        intro: 'A sump pump failure can lead to flooding, especially during heavy rain. Keep clear of standing water near electrical equipment and do not enter a flooded pit. A stuck float, loss of power, clogged discharge, or failed pump may be responsible.',
        quickAnswer: 'If water is rising, prioritize safety and move away from standing water near outlets or electrical equipment. Check the breaker and GFCI only from a dry, safe location. If safe, look for an obvious obstruction around the float and confirm the discharge outlet is not visibly blocked. Use a backup pump or professional help if flooding is imminent.',
        checks: [
            { title: 'Check power from a dry location', detail: 'Look for a tripped breaker or GFCI without stepping into water. Do not use a damaged extension cord or touch a wet plug.', result: 'A power interruption may explain why the pump is silent.' },
            { title: 'Observe the float switch', detail: 'If the pit area is dry and safe to access, look for debris that visibly prevents the float from moving. Do not reach into energized water or dismantle the pump.', result: 'A jammed float can prevent the pump from receiving a start signal.' },
            { title: 'Check the discharge outlet from outside', detail: 'Look for a visible blockage, frozen outlet, or kink in an accessible discharge hose. Do not disconnect pressurized or buried piping.', result: 'A blocked discharge can prevent water from being moved away from the pit.' }
        ],
        causes: ['Tripped GFCI or breaker', 'Float switch stuck or failed', 'Blocked or frozen discharge line', 'Pump intake clogged with debris', 'Worn pump motor or check-valve issue'],
        stopWhen: 'Never stand in water to reach a pump, plug, or electrical panel. If the pit is flooded around electrical equipment, keep away and contact an electrician or water-damage professional. Do not enter a sump pit or confined space.',
        faqs: [
            { question: 'Should a sump pump run all the time during rain?', answer: 'Run frequency depends on groundwater conditions and pump capacity. Continuous operation, unusual noise, or failure to lower water can indicate a problem that needs prompt attention.' },
            { question: 'Can I pour water into the sump pit to test the pump?', answer: 'Only follow the manufacturer’s test procedure and only if the area is dry and electrically safe. Never perform a test while standing in water or if wiring is damaged.' }
        ],
        videoSearch: 'sump pump not working float switch discharge line manufacturer troubleshooting',
        relatedSearches: ['sump pump not turning on', 'sump pump running but not pumping', 'sump pit water rising', 'sump pump float stuck',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'dehumidifier-not-collecting-water',
        title: 'Dehumidifier Not Collecting Water: Settings and Airflow Checks',
        appliance: 'Dehumidifier',
        summary: 'Check humidity settings, room temperature, filter, bucket position, and drain setup when a dehumidifier stops collecting water.',
        intro: 'A dehumidifier may run without collecting much water if the room is already dry, the set humidity is too high, the room is too cool for the model, or airflow is restricted. Some compressor models periodically defrost, while desiccant models work differently.',
        quickAnswer: 'Set the target humidity below the room’s current level, confirm the bucket is seated and not full, and clean the user-accessible filter. Check the manual for the model’s minimum operating temperature. If the unit is icing, leaking, or making unusual noises, turn it off and arrange service.',
        checks: [
            { title: 'Check humidity setting and room conditions', detail: 'Set the target humidity according to the manual and confirm the room is within the model’s operating temperature range.', result: 'The unit may not collect water if the room is already dry or too cold for the design.' },
            { title: 'Empty and reseat the bucket', detail: 'Empty the collection bucket and make sure the float and bucket are correctly positioned. If using a drain hose, check its routing and slope.', result: 'A full-bucket switch or mis-seated container can stop water collection.' },
            { title: 'Clean the air filter and intake', detail: 'Turn the unit off and clean the filter as instructed. Keep the intake and outlet clear of walls, curtains, and furniture.', result: 'Restricted airflow can reduce moisture removal and cause icing.' }
        ],
        causes: ['Humidity target already reached', 'Room temperature below the unit’s operating range', 'Dirty filter or blocked airflow', 'Bucket full or incorrectly seated', 'Defrost, sensor, fan, or compressor fault'],
        stopWhen: 'Unplug the unit if it leaks onto electrical components, repeatedly trips power, smells burnt, or has a damaged cord. Do not open refrigerant tubing or sealed panels.',
        faqs: [
            { question: 'Why is my dehumidifier running but not collecting water?', answer: 'The room may be too cool or already near the target humidity, or airflow may be restricted. Check the manual’s temperature range and clean the filter.' },
            { question: 'How much water should a dehumidifier collect?', answer: 'Collection varies with room size, humidity, temperature, and the rated capacity. Compare performance under similar conditions rather than expecting a fixed daily amount.' }
        ],
        videoSearch: 'dehumidifier running not collecting water filter humidity setting manufacturer support',
        relatedSearches: ['dehumidifier not pulling water', 'dehumidifier not working', 'dehumidifier bucket stays empty', 'dehumidifier icing up',
],
        updatedAt: '2026-12-09']
    },
    {
        slug: 'garbage-disposal-not-working',
        title: 'Garbage Disposal Not Working: Jam, Reset, and Power Checks',
        appliance: 'Garbage disposal',
        summary: 'Identify a silent, humming, or jammed disposal and learn which checks are safe without putting a hand inside the unit.',
        intro: 'A disposal that is silent may have lost power or tripped its overload protector. A humming unit may be jammed. Never put a hand into the disposal, even when it appears switched off, and never reach through the drain opening to remove an object.',
        quickAnswer: 'Turn the wall switch off. If the disposal hums, switch it off immediately to avoid motor damage. Disconnect power at the breaker or unplug it before using only the manufacturer-supplied jam-clearing tool from the designated access point. Never put your hand into the grinding chamber.',
        checks: [
            { title: 'Check the wall switch and power source', detail: 'Confirm the switch is off before inspecting. If the unit is plug-connected, check the outlet only from a dry location; do not touch wet electrical connections.', result: 'A tripped GFCI, breaker, or loose plug can cause a silent disposal.' },
            { title: 'Use the reset button only as directed', detail: 'With the switch off, locate the external reset button described in the manual. Allow the motor to cool before resetting; do not repeatedly reset a unit that trips again.', result: 'An overload protector may have shut the motor down after a jam or overheating.' },
            { title: 'Check for a jam using the specified tool', detail: 'Disconnect power at the breaker or unplug the unit. Use only the correct hex wrench or jam tool at the designated bottom access point, following the manual. Keep hands and tools out of the drain opening.', result: 'A jammed flywheel may be freed using the manufacturer’s external tool procedure.' }
        ],
        causes: ['Tripped GFCI or breaker', 'Overload protector activated', 'Foreign object or food waste jam', 'Worn motor or internal switch', 'Drain blockage downstream'],
        stopWhen: 'Never place your hand inside the disposal. Stop if the unit leaks, has damaged wiring, repeatedly trips the breaker, or cannot be cleared with the manufacturer procedure. Call a plumber or electrician as appropriate.',
        faqs: [
            { question: 'Why does my garbage disposal hum but not spin?', answer: 'A jammed flywheel is a common cause. Turn it off immediately and follow the manual’s power-isolation and external jam-tool procedure.' },
            { question: 'Can I use chemical drain cleaner in a garbage disposal?', answer: 'Do not use chemical drain cleaners unless the disposal and cleaner manufacturers explicitly approve them. They can damage components and create a hazard during service.' }
        ],
        videoSearch: 'garbage disposal humming jam reset button manufacturer instructions',
        relatedSearches: ['garbage disposal humming not spinning', 'garbage disposal wont turn on', 'garbage disposal jammed', 'garbage disposal reset button'],
],
        updatedAt: '2026-12-09'
    }

];

export function getRepairGuide(slug: string): RepairGuide | undefined {
    return repairGuides.find((guide) => guide.slug === slug);
}
