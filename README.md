# React Navigation JS stack modal animation reproduction

Minimal Expo/React Native reproduction for a skipped opening animation when a
second Android modal is pushed with `@react-navigation/stack`.

## Environment

- Expo 53.0.27
- React Native 0.79.6
- `@react-navigation/native` 7.3.16
- `@react-navigation/stack` 7.10.22
- `react-native-screens` 4.11.1

## Run

```sh
npm install
npm run android
```

The Android command clears Metro's cache. If Metro is already running, stop it
before starting this project.

## Reproduce

1. Tap **Open modal 1**.
2. Wait for the first modal's bottom-sheet opening animation to finish.
3. Tap **Open modal 2**.

Expected: modal 2 animates upward using
`CardStyleInterpolators.forBottomSheetAndroid`.

Actual: modal 2 appears immediately at its final position. Closing modal 2
still animates normally.

The two modal instances use the same route name with distinct `getId` values.
No local package patch or `detachPreviousScreen` override is included.
