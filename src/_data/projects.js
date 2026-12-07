// Apps on the App Store. Facts come from each app's store listing and README.
module.exports = [
  {
    name: "Line by Line",
    kind: "iOS · Education",
    lede: "A night-shift game about reading code you didn't write.",
    body: [
      "Most of the code you are responsible for, you didn't write. It is a pull request from someone else, a stack trace at midnight, or whatever the AI just handed you. Line by Line teaches that skill.",
      "You work the night shift at a delivery company whose software keeps breaking. Each floor teaches one thing, like what a diff is telling you or which line of an error message matters. Then it asks you to find it in real code. Tap the line that breaks. Pick the value that comes back.",
      "It is a native SwiftUI app for iPhone and iPad. The game's rules run in a JavaScript engine inside the app.",
    ],
    facts: [
      ["Content", "30 floors, 731 challenges, 12 incidents"],
      ["Privacy", "No account, no network, no ads"],
      ["Built with", "SwiftUI · JavaScriptCore"],
      ["Platform", "iPhone and iPad, iOS 17 or later"],
      ["Price", "Free · released Nov 2026"],
    ],
    store: "https://apps.apple.com/us/app/line-by-line-read-code/id6816521700",
    links: [
      { label: "Support", href: "/line-by-line/support/" },
      { label: "Privacy", href: "/line-by-line/privacy/" },
    ],
    icon: "/apps/line-by-line-icon.jpg",
    shots: [
      { src: "/apps/line-by-line-1.jpg", alt: "Line by Line title screen: Read the code you didn't write" },
      { src: "/apps/line-by-line-2.jpg", alt: "The tower: 30 floors and 731 challenges to climb" },
      { src: "/apps/line-by-line-3.jpg", alt: "A question asking what the name value is in a short function" },
      { src: "/apps/line-by-line-4.jpg", alt: "An incident to work: tap the line of a browser error that matters first" },
    ],
  },
  {
    name: "Shiplog",
    kind: "iOS · Developer tools",
    lede: "A ship's log for your code.",
    body: [
      "Name a GitHub repository and every day gets a page: what you committed, which pull requests merged, when CI failed, and what your coding agents did while you were away. Then you add what GitHub can't know: what you were thinking, what you tried, and what's next.",
      "It also tracks the one bug you can't kill. Tie it to a GitHub issue, log each attempt, and the white whale sinks when the issue closes. A weekly sea chart, a standup written from the log, and Markdown reports sit on top.",
      "The look is a whaling log from Moby Dick: engraved line art on night-sea navy, with brass and sea-glass accents.",
    ],
    facts: [
      ["Reads", "GitHub, read-only. A token is optional and stays in the Keychain"],
      ["Privacy", "No account. Data Not Collected"],
      ["Built with", "SwiftUI · WidgetKit · App Intents"],
      ["Platform", "iPhone and iPad, iOS 17 or later"],
      ["Price", "Free · released Nov 2026"],
    ],
    store: "https://apps.apple.com/us/app/shiplog-dev-journal/id6835615524",
    links: [
      { label: "Support", href: "/shiplog/support/" },
      { label: "Privacy", href: "/shiplog/privacy/" },
    ],
    icon: "/apps/shiplog-icon.jpg",
    shots: [
      { src: "/apps/shiplog-1.jpg", alt: "Shiplog's daily page with commits, merges, the day's course, and a captain's note" },
      { src: "/apps/shiplog-2.jpg", alt: "The white whale: a flaky test tracked with harpoon attempts and sightings" },
      { src: "/apps/shiplog-3.jpg", alt: "The voyage: a week of merges and CI runs drawn as a sea chart" },
      { src: "/apps/shiplog-4.jpg", alt: "The index: a month calendar of log pages with search" },
    ],
  },
  {
    name: "Palate",
    kind: "iOS · Food & Drink",
    lede: "Dinner for everyone, even when everyone eats differently.",
    body: [
      "Palate is a meal planner for families with allergies, picky eaters and different diets. Say what each person can't or won't eat, and it finds dinners that work for the whole table and suggests swaps for the ones that almost do.",
      "Point the camera at an ingredients list or a restaurant menu to see who can eat what. It catches the hidden names too: whey is milk, semolina is wheat. For sensitive eaters there are safe foods, texture preferences and a way to try new food in small steps.",
      "The AI chef runs on the phone with Apple Intelligence, so family details never go to a server.",
    ],
    facts: [
      ["Free", "Every allergy and food-rule check, and label and menu scanning"],
      ["Privacy", "No account, no ads, no tracking"],
      ["Built with", "Apple Intelligence · CloudKit · WidgetKit"],
      ["Platform", "iPhone and iPad, iOS 26 or later"],
      ["Price", "Free, optional Palate Plus · released Dec 2026"],
    ],
    store: "https://apps.apple.com/us/app/palate-family-meal-planner/id6838452428",
    links: [
      { label: "Support", href: "/palate/support/" },
      { label: "Privacy", href: "/palate/privacy/" },
    ],
    icon: "/apps/palate-icon.jpg",
    shots: [
      { src: "/apps/palate-1.jpg", alt: "Palate home screen: who is eating tonight and a dinner that fits everyone" },
      { src: "/apps/palate-2.jpg", alt: "A scanned food label flagged as not safe for one person because it contains shrimp" },
      { src: "/apps/palate-3.jpg", alt: "Ingredient swaps offered for ricotta so the recipe works for everyone" },
      { src: "/apps/palate-4.jpg", alt: "A week of planned dinners with cooking time per day" },
    ],
  },
];
