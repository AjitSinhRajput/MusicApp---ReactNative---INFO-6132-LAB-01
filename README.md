## My Music App

### Installation

1. Clone the repository:

```bash
git clone <your-repo-link>
```

2. Navigate to the project folder:

```bash
cd my-music-app
```

3. Install dependencies:

```bash
npm install
# or
yarn install
```

4. Run the app:

```bash
npx react-native run-android
# or
npx react-native run-ios
```

> Make sure you have React Native CLI set up on your system.

### File Structure

```
my-music-app/
│
├── assets/           # Images and icons
├── components/       # Reusable components (Tabs, RecentCard, Audiobooks, etc.)
├── App.js            # Main entry point
├── package.json
├── README.md
└── ...
```

### Features

* Horizontal scrollable tabs (All, Music, Podcasts, Audiobooks)
* Responsive Recent Cards (3 per row, truncated text)
* Responsive Audiobook Cards (2 per row, square inner card with heart icon)
* Playlist Cards with icons

### Contributing

Contributions are welcome. Please submit pull requests with clear descriptions.

### License

This project is for educational purposes.
