export default function TownhouseChoreApp() {
  const dailyMorning = [
    'Make all beds',
    'Open curtains/blinds',
    'Quick bedroom pickup',
    'Unload dishwasher',
    'Start/load breakfast dishes',
    'Wipe counters',
    'Put away clean bottles/cups/snacks',
    'Empty sink',
    'Pick up toddler toys',
    'Fold blankets/pillows',
    'Quick dog toy pickup',
    'Feed/water dog',
    'Short dog walk/potty break',
    'Quick bathroom wipe/reset',
    'Start laundry load if needed'
  ];

  const dailyEvening = [
    'Clear sink completely of dirty dishes',
    'Run dishwasher every night',
    'Hand wash remaining items',
    'Wipe counters + stove',
    'Clean highchair',
    'Sweep kitchen floor',
    'Take out trash if full',
    '10-minute toy reset',
    'Put away clutter',
    'Vacuum visible crumbs/dog hair',
    'Evening dog walk/potty break',
    'Refill water bowl',
    'Prep daycare/work items for tomorrow',
    'Fold/put away one basket of laundry',
    'Quick house walkthrough'
  ];

  const weekly = {
    Monday: [
      'Clean all toilets',
      'Wipe mirrors',
      'Scrub sinks',
      'Replace towels',
      'Mop bathroom floors',
      'Restock bathroom supplies'
    ],
    Tuesday: [
      'Vacuum entire townhouse',
      'Mop main level',
      'Vacuum stairs',
      'Wash dog blankets',
      'Clean vacuum filter/bin'
    ],
    Wednesday: [
      'Change sheets',
      'Dust furniture',
      'Put away laundry',
      'Declutter nightstands',
      'Rotate toddler toys/books'
    ],
    Thursday: [
      'Clean microwave',
      'Wipe cabinet fronts',
      'Clean fridge leftovers',
      'Sanitize sink',
      'Deep mop kitchen',
      'Organize toddler snacks/cups'
    ],
    Friday: [
      'Sort mail/papers',
      'Empty bags',
      'Refill diaper/wipe stations',
      'Tidy entryway',
      'Make grocery list',
      'Check household supplies'
    ],
    Saturday: [
      'Grocery shopping',
      'Meal prep/snack prep',
      'Wash towels',
      'Clean toddler play areas',
      'Bathe dog if needed',
      'Outdoor cleanup'
    ],
    Sunday: [
      'Fold laundry',
      'Prep clothes for week',
      'Recharge devices',
      'Empty all trash cans',
      'Relax/reset night'
    ]
  };

  const monthly = [
    'Wash shower curtains/liners',
    'Deep scrub tubs/showers',
    'Clean bathroom exhaust fans',
    'Deep clean refrigerator',
    'Wipe pantry shelves',
    'Clean oven',
    'Rotate toddler clothes sizes',
    'Donate unused items',
    'Vacuum under beds',
    'Dust baseboards',
    'Wash throw blankets/pillow covers',
    'Wash dog bed',
    'Deep clean dog bowls',
    'Change HVAC filter',
    'Test smoke detectors'
  ];

  const toddler = [
    'Put toys in bins',
    'Throw diapers away',
    'Put pajamas in hamper',
    'Help feed dog',
    'Carry wipes/diapers',
    'Match socks',
    'Put books back on shelves'
  ];

  const nonNegotiable = [
    'Dishes',
    'Trash',
    'One laundry load',
    'Toy pickup',
    'Kitchen wipe/sweep'
  ];

  const Section = ({ title, items }) => (
    <div className="bg-white rounded-3xl shadow-md p-5 space-y-3">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="space-y-2">
        {items.map((item, index) => (
          <label
            key={index}
            className="flex items-center gap-3 p-3 rounded-2xl border hover:bg-gray-50 transition"
          >
            <input type="checkbox" className="h-5 w-5" />
            <span className="text-base">{item}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold">
            Family Chore Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Daily resets. Weekly maintenance. Monthly deep cleans.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Section title="Daily Morning Reset" items={dailyMorning} />
          <Section title="Daily Evening Reset" items={dailyEvening} />
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold">Weekly Chores</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Object.entries(weekly).map(([day, tasks]) => (
              <Section key={day} title={day} items={tasks} />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Section title="Monthly Chores" items={monthly} />
          <Section title="Toddler Helper Tasks" items={toddler} />
        </div>

        <div className="bg-red-50 border border-red-200 rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold mb-4">
            Non-Negotiable Minimum Days
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {nonNegotiable.map((item, index) => (
              <label
                key={index}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white border"
              >
                <input type="checkbox" className="h-5 w-5" />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-600">
            On hard days, focus only on these essentials.
          </p>
        </div>
      </div>
    </div>
  );
}