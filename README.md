# Week 9–10 — Restaurant Chooser (Final Polish)

## Overview
This phase completes the Restaurant Chooser application by adding
full validation, data cleaning, and user experience improvements to
the screens created in earlier stages.

The app now supports:
• Managing restaurant entries  
• Managing people attending  
• Selecting who is going  
• Vetoing restaurants  
• Picking a random restaurant from approved choices

All features persist using device storage.

## Enhancements Implemented in Week 9–10

### 1. Data Validation
All input fields now include validation rules.
Invalid entries are rejected with clear error messages.

#### Restaurants validation:
- Name required (min 2 characters)
- Phone required and formatted correctly
- Address must include a street number
- Website must begin with http:// or https://

#### People validation:
- First and last name required
- Minimum character length rules
- Only letters, spaces, hyphens, and apostrophes allowed

### 2. Unique Keys Standardized
All items now use:
```
key: Date.now().toString()
```
Keys are stored as **strings**, ensuring compatibility across:
• Web  
• Android  
• iOS

### 3. Stable State Data
The app now reliably:
- Adds new entries
- Deletes entries
- Refreshes lists on navigation focus
- Saves and loads from AsyncStorage correctly

### 4. Decision Screen Polish
- Select which people are participating
- Toggle veto on restaurants
- Veto status persists between sessions
- Random choice excludes vetoed options
- Prevents choosing if no one attends
- Handles empty restaurant lists cleanly

### 5. Technology Used
- React Native
- Expo CLI (web + mobile)
- AsyncStorage
- React Navigation (Tab + Stack)
- Custom reusable UI components

### 6. How to Run the App
Install dependencies:
```
npm install
```
Start development:
```
npx expo start
```

Test using:
• Expo Go on mobile  
• Web browser (`w` after start)

### 7. Status Summary
Week 3–5 completed  
Week 6–8 completed  
Week 9–10 completed  
Full requirements met

## Conclusion
The Restaurant Chooser application now supports a full workflow:
adding people and restaurants, selecting who attends,
vetoing choices, and producing a fair recommendation.

Validation ensures quality data entry
and the user experience is polished for both mobile and web.
