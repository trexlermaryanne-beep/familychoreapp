export default function TownhouseChoreApp() {
  const today = new Date();
  const currentDay = today.toLocaleDateString('en-US', {
    weekday: 'long'
  });

  const currentDate = today.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric'
  });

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

  const getTaskColor = (status) => {
    if (status === 'complete') {
      return 'bg-green-100 border-green-400';
    }

    if (status === 'warning') {
      return 'bg-yellow-100 border-yellow-400';
    }

    if (status === 'overdue') {
      return 'bg-red-100 border-red-400';
    }

    return 'bg-white border-gray-200';
  };

  const TaskCard = ({ item, status = 'warning' }) => (
    <label
      className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all hover:scale-[1.01] ${getTaskColor(
        status
      )}`}
    >
      <input type="checkbox" className="h-5 w-5" />
      <span className="text-base font-medium">{item}</span>
    </label>
  );

  const Section = ({ title, items }) => (
    <div className="bg-white rounded-3xl shadow-lg p-5 space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>

      <div className="space-y-3">
        {items.map((item, index) => (
          <TaskCard
            key={index}
            item={item}
            status={index % 5 === 0 ? 'overdue' : index % 3 === 0 ? 'complete' : 'warning'}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-white rounded-[32px] shadow-xl p-8 text-center space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                Family Chore Dashboard
              </h1>

              <p className="text-lg text-gray-600 mt-2">
                {currentDay} • {currentDate}
              </p>
            </div>

            <div className="bg-yellow-100 border border-yellow-300 rounded-3xl px-6 py-4 text-left shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-yellow-700">
                Family Rewards
              </p>
              <p className="text-3xl font-black">1,240 Points</p>
              <p className="text-sm text-gray-600 mt-1">
                Next Reward: Family Movie Night 🍿
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          <button className="bg-black text-white px-5 py-3 rounded-2xl font-semibold shadow-md">
            Today
          </button>

          <button className="bg-white px-5 py-3 rounded-2xl font-semibold shadow-sm border">
            Monthly
          </button>

          <button className="bg-white px-5 py-3 rounded-2xl font-semibold shadow-sm border">
            Rewards
          </button>

          <button className="bg-white px-5 py-3 rounded-2xl font-semibold shadow-sm border">
            Notifications
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Section title="Daily Morning Reset" items={dailyMorning} />
          <Section title="Daily Evening Reset" items={dailyEvening} />
        </div>

        <div className="bg-white rounded-[32px] shadow-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black">
              {currentDay} Tasks
            </h2>

            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-2xl text-sm font-semibold">
              Auto-filtered for today
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {weekly[currentDay]?.map((task, index) => (
              <TaskCard
                key={index}
                item={task}
                status={index % 4 === 0 ? 'overdue' : 'warning'}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[32px] shadow-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black">Monthly Tasks</h2>

            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-2xl text-sm font-semibold">
              Resets on the 1st
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {monthly.map((task, index) => (
              <TaskCard
                key={index}
                item={task}
                status={index % 6 === 0 ? 'complete' : 'warning'}
              />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[32px] shadow-xl p-6 space-y-4">
            <h2 className="text-3xl font-black">Rewards System</h2>

            <div className="space-y-4">
              <div className="border rounded-2xl p-4 bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg">Movie Night</p>
                    <p className="text-sm text-gray-600">1,500 points</p>
                  </div>

                  <div className="text-2xl">🍿</div>
                </div>
              </div>

              <div className="border rounded-2xl p-4 bg-gradient-to-r from-pink-50 to-purple-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg">Takeout Night</p>
                    <p className="text-sm text-gray-600">2,500 points</p>
                  </div>

                  <div className="text-2xl">🍕</div>
                </div>
              </div>

              <div className="border rounded-2xl p-4 bg-gradient-to-r from-blue-50 to-cyan-50">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg">Weekend Adventure</p>
                    <p className="text-sm text-gray-600">5,000 points</p>
                  </div>

                  <div className="text-2xl">🎡</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[32px] shadow-xl p-6 space-y-4">
            <h2 className="text-3xl font-black">Live Notifications</h2>

            <div className="space-y-3">
              <div className="bg-green-100 border border-green-300 rounded-2xl p-4">
                ✅ Kitchen reset completed by Maryanne
              </div>

              <div className="bg-blue-100 border border-blue-300 rounded-2xl p-4">
                🔔 Bathroom cleaning due in 1 hour
              </div>

              <div className="bg-red-100 border border-red-300 rounded-2xl p-4">
                ⚠️ Trash removal overdue
              </div>
            </div>

            <div className="pt-2 text-sm text-gray-500">
              Firebase integration can later power real-time sync + push notifications.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
