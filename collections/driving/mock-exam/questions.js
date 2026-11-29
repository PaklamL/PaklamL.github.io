// Original practice questions for Flanders under the 1975 road regulations.
// Each entry contains the prompt, correct answer, distractors and explanation.
// The optional fifth field sets the deduction for a wrong answer. A sixth adds a sign drawing.
const drivingQuestionGroups = [
  {
    topic: "Signs, lights and markings",
    count: 8,
    questions: [
      [
        "You reach this sign and the road looks empty. What must you do?",
        "Stop completely, then give way before proceeding.",
        ["Slow down and continue without stopping.", "Stop only if another vehicle is already at the junction."],
        "A B5 sign requires a full stop and then giving way. Stop at the line if there is one. (Art. 67.3.)",
        1, { style: "stop", text: "STOP", description: "Red octagonal sign bearing the word STOP" }
      ],
      [
        "Traffic is clear at this junction. What does this sign require?",
        "Give way. A full stop is only needed if the situation requires it.",
        ["Always come to a full stop.", "Proceed first because the sign gives you priority."],
        "A B1 sign requires you to yield to traffic on the road you approach. (Art. 67.3.)",
        1, { style: "yield", description: "Downward-pointing triangle with a red border and white centre" }
      ],
      [
        "The road beyond this sign is clear. May you enter in your car if there is no supplementary plate?",
        "No, this entrance is prohibited from my direction.",
        ["Yes, if I am going to an address on the street.", "Yes, as long as I drive slowly."],
        "The C1 sign prohibits entry from your direction. (Art. 68.3 and offences decree Art. 3.)",
        5, { style: "no-entry", description: "Red circular sign with a horizontal white bar across the centre" }
      ],
      [
        "Your light is red. You want to turn right and there is no directional arrow or officer directing you. What do you do?",
        "Wait before the stop line.",
        ["Turn after giving way.", "Turn if there are no pedestrians."],
        "A red signal prohibits passing the stop line or, where there is none, the light itself. (Art. 61.1 and offences decree Art. 3.)",
        5
      ],
      [
        "The signal turns steady amber. You have space to stop smoothly before the line. What must you do?",
        "Stop before the line.",
        ["Proceed at the same speed.", "Accelerate to clear it before red."],
        "Steady amber requires you to stop if you can stop safely. (Art. 61.1.)"
      ],
      [
        "A flashing amber light is above a give-way sign on your approach. How do you proceed?",
        "Approach carefully and follow the give-way sign.",
        ["Treat it as green and assume priority.", "Treat it as red and wait until the flashing ends."],
        "Flashing amber calls for particular care. It does not cancel the usual priority rules. (Art. 64.1.)"
      ],
      [
        "A solid orange temporary line overlaps an old broken white line at roadworks. May you cross to pass a slow car?",
        "No, the solid orange marking governs.",
        ["Yes, the broken white marking still permits it.", "Yes, if you cross it for less than one car length."],
        "The temporary marking replaces the white marking there. A solid longitudinal orange line may not be crossed. (Art. 73 and offences decree Art. 3.)",
        5
      ],
      [
        "The centre lines of a two-way road are side by side. The solid line is on your side. May you start an overtake across it?",
        "No, the solid line on my side applies.",
        ["Yes, because either broken line is enough.", "Yes, if the opposing lane is empty."],
        "Read the line on your side when starting an overtake. (Art. 72.4 and offences decree Art. 3.)",
        5
      ],
      [
        "Your traffic light is green but a police officer facing you clearly signals you to stop. What applies?",
        "The officer's instruction.",
        ["The green traffic light.", "The usual priority from the right."],
        "An authorised officer's instruction takes precedence over signs, lights and ordinary rules. (Art. 4 and 6, and offences decree Art. 3–4.)",
        5
      ],
      [
        "A red-bordered upright triangle shows an animal silhouette ahead. What type of sign is it?",
        "A danger warning.",
        ["A mandatory instruction.", "A sign giving you priority."],
        "The upright red-bordered triangle is the usual shape of danger signs. (Art. 66.)"
      ]
    ]
  },
  {
    topic: "Junctions and priority",
    count: 7,
    questions: [
      [
        "At an unsigned crossroads, a car approaches legally from your right on a narrower paved road. Neither driver is turning. Who has priority?",
        "The car approaching from the right.",
        ["You, because your road is wider.", "The driver who reached the junction first."],
        "Road width and arrival order do not remove priority from the right at an equal junction. (Art. 12.3.1.)"
      ],
      [
        "You drive along a paved road. A car approaches from the right out of a dirt track. Who must give way?",
        "The driver coming from the dirt track.",
        ["You must always give way to a driver from the right.", "The driver on the paved road must always stop."],
        "A driver coming from a dirt road or path onto a road with a carriageway must yield. (Art. 12.3.1.)"
      ],
      [
        "There are no signs or lights where a road crosses tram tracks. A tram is approaching from the left. Who must give way?",
        "You give way to the tram.",
        ["The tram gives way because it comes from the left.", "Whoever arrives second gives way."],
        "Road users must give way to rail vehicles and clear the tracks as soon as possible. (Art. 12.1.)"
      ],
      [
        "You approach a signed roundabout. A car already on it is about to pass your entrance. Who goes first?",
        "The car already on the roundabout.",
        ["You, because you are approaching from its right.", "You, if you signal before entering."],
        "Traffic entering a roundabout gives way to traffic already on it. (Art. 12.3.1.)"
      ],
      [
        "An ordinary green light lets you turn left. A car coming towards you on the same road is going straight. What do you do?",
        "Let the oncoming car go through before turning.",
        ["Turn first because you signalled.", "Turn first because both drivers have green."],
        "When turning left, yield to oncoming drivers travelling on the road you are leaving. (Art. 19.3 and offences decree Art. 3.)",
        5
      ],
      [
        "The light is green, but the queue beyond the junction leaves no space for your car. What do you do?",
        "Wait before the junction until there is room.",
        ["Enter and stop in the junction.", "Enter if the car behind you sounds its horn."],
        "Even on green, stay out if you are likely to stop in the junction and obstruct crossing traffic. (Art. 14.2.)"
      ],
      [
        "You indicate to leave a roadside parking space. A driver is approaching in the lane beside you. Who gives way?",
        "You, because you are pulling away from parking.",
        ["The approaching driver, because you are signalling.", "The driver behind must stop whenever a parked vehicle signals."],
        "Leaving a parking space is a manoeuvre. The driver making it must yield. (Art. 12.4.)"
      ],
      [
        "Traffic is crawling and the right lane ends ahead. Where do drivers in that lane merge under the zipper rule?",
        "Just before the lane ends, one at a time in turn.",
        ["As soon as the first warning sign appears.", "At the end, several cars at once."],
        "In heavily slowed traffic the zipper merge takes place immediately before the narrowing, one vehicle at a time. (Art. 12bis.)"
      ],
      [
        "You indicated to move into the left lane. A car is already alongside in that lane. What must you do?",
        "Wait until the lane change can be made without affecting the other driver.",
        ["Move left because your indicator was on first.", "Move left as soon as your front wheels are ahead."],
        "A lane change is a manoeuvre. Signalling shows intention and does not confer priority. (Art. 12.4 and 13.)"
      ],
      [
        "You want to take the next exit from a roundabout. Which signal should you give?",
        "Signal right in time for the exit.",
        ["Signal left to leave the roundabout.", "Give no signal if there is a marked exit lane."],
        "Leaving a roundabout requires indicating. (Art. 19.2.)"
      ]
    ]
  },
  {
    topic: "Speed and stopping distance",
    count: 7,
    questions: [
      [
        "You pass the built-up-area sign in Flanders. No lower speed, special zone or other limit applies. What is the car's maximum speed?",
        "50 km/h.", ["30 km/h.", "70 km/h."],
        "The general built-up-area limit in Flanders is 50 km/h. (Art. 11.1.)",
        5
      ],
      [
        "On a Flemish two-lane road outside a built-up area, no sign or special limit applies. What is the ordinary passenger car limit?",
        "70 km/h.", ["90 km/h.", "120 km/h."],
        "Outside Flemish built-up areas, the default for an ordinary road of this kind is 70 km/h. (Art. 11.2, Flemish Region.)",
        5
      ],
      [
        "Outside a Flemish built-up area, you see this sign on an ordinary road. The road is clear and no lower vehicle limit applies. What is the maximum?",
        "90 km/h.", ["70 km/h.", "120 km/h."],
        "In Flanders a 90 km/h sign can set that limit on an ordinary road outside a built-up area. (Art. 11.2, Flemish Region.)",
        5, { style: "speed", text: "90", description: "White circular sign with a red border and black number 90" }
      ],
      [
        "You are on a Flemish motorway in an ordinary passenger car. No lower limit is posted. What is the maximum?",
        "120 km/h.", ["90 km/h.", "130 km/h."],
        "The ordinary motorway maximum in Belgium is 120 km/h, subject to signs and vehicle limits. (Art. 11.2.)",
        5
      ],
      [
        "Outside a Flemish built-up area, two lanes each way are separated only by painted markings. There is no speed sign. What is the maximum?",
        "70 km/h.", ["90 km/h.", "120 km/h."],
        "Painted separation alone does not allow the 120 km/h default. (Art. 11.2, Flemish Region.)",
        5
      ],
      [
        "A Flemish road outside a built-up area has two lanes each way separated by a fixed median. No lower limit applies. What is the ordinary car limit?",
        "120 km/h.", ["70 km/h.", "90 km/h."],
        "At least two lanes per direction with physical separation qualify for the 120 km/h default on this road. (Art. 11.2, Flemish Region.)",
        5
      ],
      [
        "You enter a signed cycle zone. What is the maximum speed for your car?",
        "30 km/h.", ["20 km/h.", "50 km/h."],
        "The cycle zone maximum is 30 km/h. (Art. 22novies.)",
        5
      ],
      [
        "You enter a signed woonerf. No lower speed is posted. What is the maximum?",
        "20 km/h.", ["30 km/h.", "50 km/h."],
        "The maximum in a shared residential zone is 20 km/h. (Art. 22bis.)",
        5
      ],
      [
        "The limit is 70 km/h but fog cuts your view of the road ahead. How should you select your speed?",
        "Slow so you can stop for a foreseeable obstacle in the available distance.",
        ["Maintain 70 km/h because it is the legal minimum.", "Maintain 70 km/h if you know the road well."],
        "Speed must suit visibility and conditions, and allow you to stop for foreseeable obstacles. (Art. 10.1.)"
      ],
      [
        "At the same speed and with the same reaction time, what does a wet road usually change?",
        "It lengthens braking distance.",
        ["It shortens braking distance.", "It shortens reaction distance."],
        "Reduced tyre grip increases braking distance. Reaction distance depends on speed and reaction time."
      ]
    ]
  },
  {
    topic: "Sharing the road",
    count: 7,
    questions: [
      [
        "A pedestrian is about to step onto an uncontrolled zebra crossing. You can stop safely. What do you do?",
        "Give way and let the pedestrian cross.",
        ["Continue until the pedestrian steps onto your lane.", "Sound your horn so the pedestrian waits."],
        "Give way to pedestrians on or about to enter an uncontrolled pedestrian crossing. (Art. 40.4.2 and offences decree Art. 3.)",
        5
      ],
      [
        "A cyclist is already halfway across a marked cycle crossing. What is the correct response?",
        "Slow and stop if needed so the cyclist can complete the crossing.",
        ["Maintain speed because you have already reached the markings.", "Sound the horn and pass in front of the cyclist."],
        "Approach cycle crossings carefully and let people already crossing finish at a normal pace. (Art. 40ter and offences decree Art. 3.)",
        5
      ],
      [
        "You are pulling out of a private driveway across a cycle path. A rider on it is approaching. What do you do?",
        "Yield to the rider before crossing the path.",
        ["Go first because you have signalled.", "Go first if the carriageway is otherwise empty."],
        "A driver crossing a cycle path yields to lawful users of the path. (Art. 12.4bis.)"
      ],
      [
        "Outside a built-up area, there is 1.2 metres of clearance to a cyclist if you pass now. Should you pass?",
        "No, wait until you can leave at least 1.5 metres.",
        ["Yes, 1 metre is enough outside a built-up area.", "Yes, provided you use your indicator."],
        "The minimum side clearance outside a built-up area is 1.5 metres. (Art. 40ter.)"
      ],
      [
        "Inside a built-up area, what is the minimum side clearance when an ordinary car passes a cyclist?",
        "1 metre.", ["0.5 metre.", "0.75 metre."],
        "Leave at least 1 metre inside a built-up area, and more if safety requires it. (Art. 40ter and offences decree Art. 3.)",
        5
      ],
      [
        "The opposing lane is empty and a cyclist ahead is travelling at 18 km/h in a signed cycle zone. May you overtake by car?",
        "No, stay behind the cyclist.",
        ["Yes, if you remain below 30 km/h.", "Yes, if you leave one metre of space."],
        "Motor vehicles may enter a cycle zone but may not overtake cyclists there. (Art. 22novies.)"
      ],
      [
        "In a built-up area, a city bus ahead signals that it wants to leave its stop in your direction. What do you do?",
        "Slow down and stop if needed to let it leave.",
        ["Pass before it moves because you are in the traffic lane.", "Give way only if the bus has moved entirely into your lane."],
        "Drivers following the same direction in a built-up area must let the signalling bus leave its stop. (Art. 39.)"
      ],
      [
        "An ambulance approaches with its siren on. You have a safe place to move aside. What is required?",
        "Make way immediately and stop if necessary.",
        ["Wait until the ambulance sounds its horn as well.", "Continue unchanged if you are below the speed limit."],
        "A priority vehicle using the special audible signal must be given passage promptly. (Art. 38 and offences decree Art. 3.)",
        5
      ],
      [
        "You are parked next to a cycle path and about to open the driver's door. What do you check?",
        "Look for cyclists and other traffic before opening it.",
        ["Open first so cyclists can see the door.", "Check only the traffic in the lane on the opposite side."],
        "A door must not be opened in a way that endangers or obstructs other road users. (Art. 28.)"
      ],
      [
        "As you turn into a side street, a pedestrian is already crossing that street. There are no signals. What must you do?",
        "Give way to the pedestrian.",
        ["Continue because there is no zebra crossing.", "Continue if you have signalled."],
        "When changing direction, yield to pedestrians crossing the carriageway you are entering. (Art. 19.5 and offences decree Art. 3.)",
        5
      ]
    ]
  },
  {
    topic: "Manoeuvres, parking and motorways",
    count: 8,
    questions: [
      [
        "On an empty motorway you have finished overtaking. Where should you drive when you can safely return?",
        "In the right-hand lane.",
        ["In the middle lane indefinitely.", "In the left-hand lane because it is faster."],
        "In ordinary conditions, keep right after an overtake when you can return safely. (Art. 9.3 and 16.6.)"
      ],
      [
        "A parked van on your side narrows a two-way road. An oncoming car has already reached the narrow section. What do you do?",
        "Slow or stop and let the car through.",
        ["Move into its path because the obstruction is parked.", "Pass together even if there is insufficient space."],
        "When an obstruction makes passing difficult on your side, slow down or stop to allow oncoming traffic through. (Art. 15.2 and offences decree Art. 3.)",
        5
      ],
      [
        "You wait at the kerb for a friend who has not yet arrived. The engine is running. Is this parking under the road rules?",
        "Yes, waiting is parking even if I stay in the car.",
        ["No, the running engine makes it stopping.", "No, waiting under five minutes is always stopping."],
        "Stopping is strictly the time needed for actual boarding, alighting, loading or unloading. (Art. 2.22–2.23.)"
      ],
      [
        "Can you stop on the carriageway 3 metres before a zebra crossing to drop off a passenger?",
        "No, stopping is prohibited there.",
        ["Yes, because a passenger will get out immediately.", "Yes, with hazard lights on."],
        "Stopping and parking are prohibited on the carriageway within 5 metres before a marked pedestrian crossing. (Art. 24.)"
      ],
      [
        "You are 10 metres beyond a sign marking a bus stop. May you park there if there is no marked parking exception?",
        "No, the parking ban extends 15 metres on either side.",
        ["Yes, the ban only applies before the sign.", "Yes, if the next bus is not due yet."],
        "The parking prohibition applies within 15 metres on either side of the bus, trolleybus or tram stop sign. (Art. 25.1.)"
      ],
      [
        "A blue zone requires a parking disc. You arrive at 10:10 and the dial is marked every half hour. Where do you set the arrow?",
        "10:30.", ["10:00.", "11:00."],
        "Set the arrow to the mark immediately after the time you arrived. (Art. 27.1.2.)"
      ],
      [
        "You are on a motorway entrance ramp and a car occupies the lane you want to enter. What should you do?",
        "Adjust my speed and merge when there is a safe gap.",
        ["Merge immediately because ramp traffic has priority.", "Drive on the hard shoulder until there is a gap."],
        "Give way when moving into traffic from the slip road. Use the acceleration lane to match traffic and find space. (Art. 12.4.)"
      ],
      [
        "You missed your motorway exit by one car length. What should you do?",
        "Keep going to the next exit.",
        ["Reverse along the hard shoulder after checking traffic.", "Reverse in the exit lane with your hazard lights on."],
        "Reversing on a motorway is prohibited. (Art. 21.4 and offences decree Art. 4.)",
        5
      ],
      [
        "Traffic starts queueing in three lanes going the same way. Where is the emergency corridor?",
        "Between the leftmost lane and the middle lane.",
        ["Between the middle and rightmost lanes.", "Along the hard shoulder only."],
        "The leftmost lane moves left. All lanes to its right move right, leaving a corridor next to the leftmost lane. (Art. 9.8.)"
      ],
      [
        "In motorway congestion, can you drive along the hard shoulder to reach a petrol station more quickly?",
        "No, the hard shoulder is not an ordinary traffic lane.",
        ["Yes, provided you stay under 30 km/h.", "Yes, if you signal right as you move onto it."],
        "Ordinary drivers may not use the hard shoulder this way. The law gives narrow exceptions for designated responders. (Art. 9.7 and offences decree Art. 3.)",
        5
      ],
      [
        "Another driver is overtaking you on an ordinary two-way road. What should you do?",
        "Keep right and do not accelerate.",
        ["Accelerate so the other car can draft past.", "Move to the centre of the road."],
        "When being overtaken on the left, keep as far right as possible and do not accelerate. (Art. 16.7 and offences decree Art. 3.)",
        5
      ]
    ]
  },
  {
    topic: "Driver and vehicle",
    count: 7,
    questions: [
      [
        "You are taking your six-year-old, 123 cm tall, on a routine trip in your own car. What restraint is required?",
        "A child restraint appropriate to the child.",
        ["The ordinary adult belt alone is always enough.", "No restraint if they sit in the back."],
        "A child under 18 and below 135 cm generally needs a suitable child restraint. (Art. 35.1 and offences decree Art. 3.)",
        5
      ],
      [
        "You put a rear-facing child seat on the front passenger seat. What must be true of that seat's front airbag?",
        "It must be deactivated.",
        ["It must stay active.", "It may stay active if the seat is moved back."],
        "A rear-facing restraint cannot be used in front of an active front airbag. (Art. 35.1 and offences decree Art. 3.)",
        5
      ],
      [
        "The main grooves of one car tyre are 1.3 mm deep. What is the legal minimum for an ordinary car tyre?",
        "1.6 mm.", ["1.0 mm.", "1.3 mm."],
        "The main tread grooves of an ordinary car tyre must be at least 1.6 mm deep. (Art. 81.4.1.)"
      ],
      [
        "When should you check your tyre pressures against the manufacturer's cold-pressure recommendation?",
        "Before driving or after the tyres have had time to cool.",
        ["Immediately after a long high-speed trip.", "Only when the tyres look flat."],
        "Tyre pressure rises as tyres warm. A cold reading makes it comparable with the vehicle manufacturer's recommendation."
      ],
      [
        "You are packing a heavy toolbox for a journey. How should you carry it?",
        "Secure it low in the load area so it cannot shift.",
        ["Set it loose on the parcel shelf.", "Place it between the driver's feet."],
        "Secure the load so it cannot shift, fall, impair control or endanger occupants or other road users. (Art. 45.)"
      ],
      [
        "Your car has an authorised mass of 2,400 kg and your trailer has an authorised mass of 1,000 kg. The car can legally tow it. Is a standard Category B licence sufficient?",
        "Yes. Their combined authorised mass is 3,400 kg.",
        ["No. A standard B licence can never tow a trailer over 750 kg.", "Only if the actual weight of the trailer on this trip is 750 kg or less."],
        "For a trailer over 750 kg, a standard B licence is sufficient when the combined authorised mass is at most 3,500 kg. (Driving licence decree Art. 20.)"
      ],
      [
        "At what breath alcohol concentration does an ordinary car driver in Belgium reach the legal threshold?",
        "0.22 mg/L exhaled air.", ["0.50 mg/L exhaled air.", "0.80 mg/L exhaled air."],
        "The ordinary threshold is 0.22 mg/L of exhaled air or 0.5 g/L of blood. The units matter. (Road Traffic Act, Art. 34.)"
      ],
      [
        "You are waiting at a red light and holding your phone. Is it permitted to read a notification while waiting?",
        "No, wait until you are parked safely.",
        ["Yes, because the car is not moving.", "Yes, if you only use one hand."],
        "A stop forced by traffic is part of driving. A handheld screen may not be used, held or manipulated. (Art. 8.4 and offences decree Art. 3.)",
        5
      ],
      [
        "At night you meet an oncoming driver on an unlit road. Which headlights should you use as you approach?",
        "Dipped headlights so you do not dazzle them.",
        ["Full beam until the vehicles pass each other.", "Position lights alone."],
        "Switch to dipped beams in time to avoid dazzling an oncoming road user. (Art. 30.1.)"
      ],
      [
        "Fog has reduced visibility to 70 metres. Your car has rear fog lights. What should you do?",
        "Use the rear fog lights while those conditions last.",
        ["Leave them off unless visibility falls below 25 metres.", "Keep them on after the fog clears."],
        "Use rear fog lights in fog or snowfall reducing visibility below 100 metres, and in heavy rain. Switch them off when those conditions end. (Art. 30.1.)"
      ],
      [
        "You see a queue forming well ahead. Which approach uses less energy and leaves a better safety margin?",
        "Ease off early and leave a useful gap.",
        ["Maintain speed and brake hard at the end.", "Accelerate until you catch up with the last car."],
        "Anticipating slowing traffic reduces avoidable braking and gives you more time to react."
      ]
    ]
  },
  {
    topic: "Hazards, breakdowns and collisions",
    count: 6,
    questions: [
      [
        "A ball rolls from between two parked cars into your lane. What is your first response?",
        "Ease off, prepare to stop and look for a child running after it.",
        ["Maintain speed because the ball is small.", "Swerve into the oncoming lane without checking."],
        "An obscured child is a foreseeable hazard. Reduce speed and prepare to stop safely. (Art. 10.1.)"
      ],
      [
        "The railway crossing barriers start lowering. The train is not visible. May you cross?",
        "No, wait for the crossing to reopen.",
        ["Yes, if you can beat the barriers.", "Yes, if another car has just crossed safely."],
        "You must not enter while the barriers close, are closed or open, or while the relevant warnings are active. (Art. 20.3 and offences decree Art. 4.)",
        5
      ],
      [
        "There is a queue beyond a railway crossing. The lights are off but your car would have to stop on the tracks. What do you do?",
        "Wait until there is space for the entire car beyond the tracks.",
        ["Follow the car ahead and stop on the tracks if needed.", "Enter if you cannot see a train."],
        "Do not enter a level crossing if you are likely to stop on it. (Art. 20.4.)"
      ],
      [
        "You have broken down on a motorway. At what minimum distance should your warning triangle be placed for approaching traffic?",
        "100 metres.", ["30 metres.", "50 metres."],
        "The motorway minimum is 100 metres. Keep yourself out of live traffic when making the scene safe. (Art. 51.2.)"
      ],
      [
        "A crash has left someone injured. What information is most helpful when you call 112?",
        "The exact location or direction of travel and how many people are injured.",
        ["Only the number plates of the cars.", "Only the name of your insurer."],
        "Give the location, explain what happened and follow the call handler's instructions."
      ],
      [
        "You are drowsy and struggling to pay attention. What is the safest response?",
        "Stop at a safe place and rest or change drivers.",
        ["Open the window and keep driving for the rest of the trip.", "Drive faster so the trip is shorter."],
        "Fatigue reduces attention and reaction time. Stop safely before continuing when fit to drive."
      ],
      [
        "On a wet road, the car in front is closer than you need to stop safely. What should you do?",
        "Increase the gap gradually by easing off.",
        ["Stay close so other drivers cannot merge.", "Assume ABS makes the same gap as in dry weather safe."],
        "Keep sufficient distance for your speed and the conditions. Wet roads need a greater margin. (Art. 10.1.)"
      ],
      [
        "As you approach a blind bend, what should guide your speed?",
        "Whether you can stop in time for a foreseeable obstruction.",
        ["The highest speed shown on the last sign.", "The speed of the car approaching from behind."],
        "The posted limit is an upper bound. Slow enough for the distance you can use and the hazards you can foresee. (Art. 10.1.)"
      ],
      [
        "Your car breaks down and you get out on a motorway where you cannot remain in an authorised stopping or parking place. What must you wear?",
        "A high-visibility vest.", ["Only light-coloured shoes.", "A reflective vest only at night."],
        "The driver must wear a high-visibility vest when out of a breakdown vehicle in these circumstances. (Art. 51.4.)"
      ],
      [
        "You are in a minor collision with material damage only. Both drivers are present and the scene is safe. What should you do?",
        "Stop and exchange identity and relevant details so the incident can be recorded.",
        ["Leave immediately if your own car is undamaged.", "Wait to tell the other driver only if the insurer requests it."],
        "Traffic participants involved must stop and cooperate in making the necessary record. (Art. 52.2.)"
      ]
    ]
  }
];
