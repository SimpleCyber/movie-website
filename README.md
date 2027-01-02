### 🎬 Movie App 

App : Created with the react native using the tmdb api to showcase the Movies description and save the movies.

### 🖼️ App Screenshots

| Home | Details | Search | Profile | Saved |
|------|---------|--------|---------|-------|
| ![home](/image/home.jpg) | ![details](/image/detail.jpg) | ![search](/image/search.jpg) | ![profile](/image/profile.jpg) | ![saved](/image/saved.jpg) |

---

### ⬇️ Download the App

Choose whichever APK version fits your requirement:

- **Website:** [https://movie404.vercel.app/](https://movie404.vercel.app/)

| Version | Direct Download (GitHub) | Direct Download (Website) | Local Repo Directory |
|---------|--------------------------|---------------------------|----------------------|
| **APK 3 (Latest)** | [Download movieapk3.apk](https://github.com/SimpleCyber/movie-website/releases/download/movie3/movieapk3.apk) | [Download movieapk3.apk](https://movie404.vercel.app/movieapk3.apk) | [`public/movieapk3.apk`](./public/movieapk3.apk) |
| **APK 2** | [Download movieapp2.apk](https://github.com/SimpleCyber/movie-website/releases/download/Movie/movieapp2.apk) | [Download movieapp2.apk](https://movie404.vercel.app/movieapp2.apk) | [`public/movieapp2.apk`](./public/movieapp2.apk) |
| **APK 1** | [Download movieApp1.apk](https://github.com/SimpleCyber/movie-website/raw/main/public/movieApp1.apk) | [Download movieApp1.apk](https://movie404.vercel.app/movieApp1.apk) | [`public/movieApp1.apk`](./public/movieApp1.apk) |
---

#### ✅ **Phase 1: Setup & Configuration**
- **Initial Setup:**
  ```bash
  npx create-expo-app@latest
  npx expo start
  ```
- **Project Structure Highlights:**
  | File/Folder          | Description                                                  |
  |----------------------|--------------------------------------------------------------|
  | `tsconfig.json`      | TypeScript safety enforcement                                |
  | `README.md`          | Project information                                          |
  | `package.json`       | Project dependencies and scripts                             |
  | `package-lock.json`  | Exact dependency versions                                    |
  | `app.json`           | App configuration and metadata                               |
  | `.gitignore`         | Excluded files from Git tracking                             |
  | `/app`               | Contains app pages and routing logic                         |

- **Tailwind + Nativewind Integration:**
  - Installed packages:
    ```bash
    npm install nativewind tailwindcss react-native-reanimated react-native-safe-area-context
    ```
  - Setup files:
    - `tailwind.config.js`: Tailwind config with custom colors and paths
    - `globals.css`: Tailwind directives
    - `babel.config.js`: Add Nativewind presets
    - `metro.config.js`: Customized for Nativewind
    - `nativewind-env.d.ts`: Type definitions

---

#### 🚀 **Phase 2: Navigation Setup**
- **Implemented Pages**:
  - `Home`
  - `Search`
  - `Saved`
  - `Profile`

- **Bottom Navigation Bar:** ✅ Completed using React Navigation

---

#### 🎨 **Phase 3: App Customization**
- Customized **App Title** and **Icon**
- Playing videos integrated

---

#### 🔎 **Phase 4: Feature Development**
- **Search Movies** via TMDB API
- **Movie Details Page**: Poster, Trailer, Save Option
- **Saved/Watchlist Page**: View saved movies
- **Profile Page**: Login/Logout, Notes, Custom List

- **Data Sources:**
  - **TMDB API** – Trending movies, top 5 by user searches
  - **Appwrite DB** – Store and fetch saved movies
- **Technologies Used**: 
  - React Native, Expo, NativeWind, Appwrite, TMDB API

---