export const BRAND_DRAIN_CODES = [
    {
        brand: 'LG',
        href: '/brand/lg',
        codes: 'OE',
        commonFix: 'Clogged front coin trap filter or seized drain pump impeller',
    },
    {
        brand: 'Samsung',
        href: '/brand/samsung',
        codes: '5E / nd / 5C',
        commonFix: 'Debris in debris filter, kinked drain hose, or open pump motor',
    },
    {
        brand: 'Whirlpool & Maytag',
        href: '/brand/whirlpool',
        codes: 'F9E1 / Sd',
        commonFix: 'Excess HE detergent suds, blocked tub-to-pump hose, or bad pump',
    },
    {
        brand: 'GE',
        href: '/brand/ge',
        codes: 'E22 / E23',
        commonFix: 'Clogged pump filter housing or broken wire at pump harness',
    },
    {
        brand: 'Bosch',
        href: '/brand/bosch',
        codes: 'E18',
        commonFix: 'Blocked service flap filter or jammed impeller blades',
    },
];

export const GUIDE_STEPS = [
    {
        id: 'step-1',
        title: '1. Drain the Drum Manually & Remove the Coin Trap Filter',
        intro: 'Front-load washers protect their drain pumps with a removable debris filter (coin trap). Coins, hairpins, and matted lint block water from reaching the pump blades.',
        bullets: [
            'Open the lower access panel at the bottom-left or bottom-right corner of the front cabinet (or remove the three 1/4-inch screws on the bottom toe-kick panel).',
            'Unclip the thin black rubber emergency drain tube, aim it into a shallow pan, and pull the plug to empty the drum slowly.',
            'Turn the round filter cap counterclockwise to remove it, and rinse all lint and scale off the mesh screen under warm tap water.',
        ],
    },
    {
        id: 'step-2',
        title: '2. Shine a Flashlight Inside to Check the Pump Impeller',
        intro: 'Before putting the filter cap back in, shine a flashlight deep into the back of the plastic housing where the filter sat to inspect the drain pump impeller blades.',
        bullets: [
            'Use needle-nose pliers to pull out bobby pins, toothpicks, or tangled threads wrapped around the impeller shaft.',
            'Spin the blades with your finger. A healthy magnetic pump impeller turns in slight, snappy quarter-turn increments rather than grinding or locking solid.',
        ],
    },
    {
        id: 'step-3',
        title: '3. Check the Rear Drain Hose & Standpipe Depth',
        intro: 'If the filter was clean, pull the washer forward slightly and inspect the corrugated gray drain hose behind the cabinet.',
        bullets: [
            'Leave 3 to 4 inches of clearance behind the cabinet so the drywall does not pinch the corrugated drain hose flat.',
            'Confirm the drain hose extends only 4 to 6 inches into the wall standpipe. Pushing it deeper submerges the end in trap water and causes airlocks or siphoning.',
            'If draining into a new under-sink garbage disposal, verify the plastic knockout plug inside the disposal inlet was removed.',
        ],
    },
    {
        id: 'step-4',
        title: '4. Inspect the Internal Tub-to-Pump Rubber Hose',
        intro: 'A thick black accordion-style rubber hose connects the bottom of the outer wash tub directly to the drain pump inlet. Baby socks and dryer sheets often slip past the door boot and lodge here.',
        bullets: [
            'With the washer unplugged, squeeze along the entire length of this black rubber hose to feel for solid lumps or metallic objects.',
            'If you feel a blockage, release the spring clamp with pliers, pull the hose off the pump housing, and clear the obstruction.',
        ],
    },
    {
        id: 'step-5',
        title: '5. Test the Drain Pump Motor with a Multimeter',
        intro: 'If there are zero blockages anywhere in the water path, test the electrical winding inside the drain pump motor before buying a replacement.',
        bullets: [
            'Unplug the washer from wall power and pull the two-wire plastic plug off the drain pump motor terminals.',
            'Set a digital multimeter to the lowest Ohms (Ω) setting (200Ω) and touch one probe to each metal terminal on the pump.',
            'A reading of 10Ω to 25Ω means the motor winding is good (check the bottom wire harness for broken wires). A reading of OL (open loop) means the pump motor is burned out and needs replacement.',
        ],
    },
    {
        id: 'step-6',
        title: '6. Check the Water Level Pressure Switch & Air Dome Tube',
        intro: 'Washers monitor water depth using a thin rubber hose running from an air chamber at the bottom of the tub up to a pressure sensor under the top lid.',
        bullets: [
            'Excess non-HE detergent creates thick soap scum that plugs this air chamber and tricks the control board into misreading water levels.',
            'Remove the rear top-lid screws, slide the lid back, pull the thin hose off the pressure sensor, and blow gently toward the tub to confirm air flows freely.',
        ],
    },
];

export const FAQS = [
    {
        question: 'Why does my front-load washer hum but not drain water?',
        answer: 'A loud humming or buzzing noise during the drain cycle means the pump motor is receiving 120V power from the control board, but the impeller blades are physically jammed by a coin, hairpin, or sock—or the impeller shaft has stripped off the motor spindle. Unplug the washer and inspect the coin trap filter housing.',
    },
    {
        question: 'How many ohms should a good washer drain pump read?',
        answer: 'Most standard 120V AC washer drain pumps measure between 10 and 25 ohms (Ω) across the two motor terminals when tested with a digital multimeter. Variable-speed 3-phase DC drain pumps typically read 12 to 20 ohms across each pair of terminals. A reading of OL (open loop) means the internal winding is burned out.',
    },
    {
        question: 'Why does water keep refilling my washer tub after it drains?',
        answer: 'If clean water slowly trickles back into the drum when the washer is turned off, the cold or hot water inlet valve is failing to close completely. If dirty gray drain water flows back in, the drain hose is pushed too far down into the wall standpipe (more than 6 inches) or lacks a proper anti-siphon air gap.',
    },
    {
        question: 'How do I reset a front-load washer after clearing a drain clog?',
        answer: 'Unplug the washer from the wall outlet for 2 full minutes to discharge the main control board capacitors, plug it back in, and run a Rinse & Spin or Drain & Spin cycle with an empty drum to verify normal water flow.',
    },
];
