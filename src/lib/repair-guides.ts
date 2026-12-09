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
];

export function getRepairGuide(slug: string): RepairGuide | undefined {
    return repairGuides.find((guide) => guide.slug === slug);
}
