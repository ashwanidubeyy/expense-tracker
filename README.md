# Expense tracker

Fully **offline** personal expense ledger for India (UPI). Data lives in **on-device SQLite** only.

## Privacy

- No cloud, accounts, or analytics SDKs
- Ledger persisted with **AsyncStorage** on device (no SQLite native module)
- **Release Android builds** omit the `INTERNET` permission (no outbound network from the app)
- Payment alerts are parsed on your phone; only short preview text is kept in the capture inbox until you approve
- CSV export uses the system share sheet — you choose where the file goes

## Android auto-capture

1. Install and open the app
2. Settings → **Open notification settings**
3. Enable **Expense tracker** notification access
4. New GPay / Paytm / PhonePe / CRED payment alerts appear in **Inbox** (or auto-add if enabled)

## Manual / iOS

- **Add expense** from Home
- **Paste payment alert** from Settings (same parsers as Android)

## Run locally

```bash
cd ExpenseTracker
npm install
npm start
npm run android   # or npm run ios after pod install
```

Debug builds add `INTERNET` only for Metro during development.

## App icon

- Master icon: [`assets/app_icon.png`](assets/app_icon.png)
- Android: `android/app/src/main/res/mipmap-*` + adaptive icon (`mipmap-anydpi-v26`)
- iOS: `ios/ExpenseTracker/Images.xcassets/AppIcon.appiconset`

After changing the icon, rebuild the release APK so the launcher updates on device.

## Tests

```bash
npm test
npm run typecheck
```