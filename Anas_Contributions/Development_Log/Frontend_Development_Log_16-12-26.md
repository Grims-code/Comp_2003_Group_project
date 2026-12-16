# COMP2003 – Front-End Development Log

**Date:** 16/12/26

## 1\. Development Structure

The front end is split into three files:

-   `index.html` – Contains the website structure and content.
-   `styles.css` – Controls the appearance, layouts and responsiveness.
-   `script.js` – Handles navigation, interactions and booking functionality.

**Reason:** Keeping these separate makes the code easier to organise, maintain and debug.

## 2\. HTML Development

### 2.1 Structure and Navigation

I used semantic HTML elements such as `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>` to organise the website. Separate sections are used for the Therapist Dashboard, Room Selector, Room Information and Booking Confirmation, each with its own ID.

**Reason:** This keeps the HTML organised and makes the website easier to navigate and understand.

### 2.2 Forms and Room Cards

HTML forms are used to collect booking dates and times, with labels and required attributes to help users enter information correctly. Room cards display the room name, floor, photograph, description, facilities, location, availability and View Room button. The current prototype includes Room 101, Room 102 and Room 103.

**Reason:** Forms make entering information straightforward, while room cards help therapists compare rooms before making a selection.

### 2.3 Accessibility

I added accessibility features such as descriptive image `alt` attributes, `aria-label`, `aria-current`, `aria-hidden` and `role="status"`. Visible keyboard focus indicators are also included in the CSS.

**Reason:** These features make the website easier to use, particularly for people using screen readers or keyboard navigation.

## 3\. CSS Development

### 3.1 Colour Scheme and Themes

The website now supports both light and dark modes. Both use consistent blue accents, green availability indicators and red unavailable indicators. CSS variables such as `--background`, `--surface`, `--blue` and `--text` manage the colours, with alternative values under `body.dark-mode`. I also added a theme toggle to the header, which switches between moon and sun icons.

**Reason:** This creates a consistent appearance while allowing users to choose their preferred theme and making future colour changes easier.

### 3.2 Layout and Responsiveness

I used Flexbox for navigation, forms, buttons and dashboard lists, while CSS Grid is used for room cards and information layouts. Media queries at 800px and 500px adjust the website for tablets and mobile devices by changing layouts, resizing images and stacking content vertically where needed.

**Reason:** These changes help the website remain usable on different screen sizes.

### 3.3 Interactive Styling

I added hover effects, disabled button styling, different appearances for unavailable time slots and visible keyboard focus indicators.

**Reason:** These make it easier for users to recognise interactive elements and understand which actions are available.

## 4\. JavaScript Development

### 4.1 Date Restrictions

JavaScript calculates today's date and the maximum booking date, which is 42 days ahead. The `formatDate()` function converts dates into the required `YYYY-MM-DD` format, while `formatDisplayDate()` displays them in a readable UK format.

**Reason:** This enforces the six-week booking limit, although the back end will also need to check dates.

### 4.2 Theme Management

The `setTheme()` function switches between light and dark mode by adding or removing the `dark-mode` class. An event listener handles the toggle, while `localStorage` saves the selected theme and restores it when the website is reopened.

**Reason:** Users can change themes without reloading the page and keep their preference between visits.

### 4.3 Page Navigation

The `showPage()` function hides the current section and displays the selected one, while also updating the active navigation link. `history.replaceState()` updates the URL without reloading the page, and `loadInitialPage()` checks the URL hash when the website opens.

**Reason:** This makes moving between sections smoother and helps keep track of the current page.

### 4.4 Account and Logout

Account and Logout links are included in the header. At the moment, these display demonstration messages, with a confirmation prompt before logout.

**Reason:** They show how the account interface will work, but will need connecting to the authentication system.

### 4.5 Room Information

Room details are stored in a JavaScript object called `rooms`, containing each room's name, floor, description, facilities and image. The `openRoom()` function retrieves the selected room and updates its information page, including the photograph and facilities list.

**Reason:** This avoids creating separate pages for every room and will make it easier to connect room information to the database later.

### 4.6 Room Search

The search form collects the booking date, start time and end time. JavaScript checks that a date has been selected and that the end time is later than the start time, displaying a message if something is incorrect.

**Reason:** This helps prevent invalid search information, although actual room filtering still needs to be implemented.

### 4.7 Time Slots and Availability

The `generateTimeSlots()` function creates hourly booking options between 09:00 and 17:00. Unavailable slots are disabled, while available ones can be selected. For now, availability is simulated using the selected room and date rather than actual database records.

**Reason:** Generating the slots through JavaScript avoids manually creating each option and will make it easier to use real availability data later.

### 4.8 Time Slot Selection

The `selectTimeSlot()` function highlights the selected slot, stores its start and end times, updates the booking information and enables the booking button.

**Reason:** This ensures users only select one time slot and cannot continue without making a selection.

### 4.9 Booking Review and Confirmation

The booking process has two stages: Review and Success. The `populateBookingDetails()` function displays the selected room, floor, date, start and end times, and duration before the therapist confirms the booking.

**Reason:** This gives therapists a chance to check their details before confirming, although the current confirmation process is still simulated.

### 4.10 Dashboard and Cancellation

The `addBookingToDashboard()` function creates booking cards displaying the room, date, time, location and status. The cancellation feature asks for confirmation before changing the status to Cancelled, updating its appearance and moving it into past bookings.

**Reason:** This demonstrates how bookings will be managed on the dashboard, although changes are not yet saved to the database.

## 5\. Current Limitations

-   Room availability and filtering currently use demonstration data.
-   Bookings and cancellations are not permanently saved.
-   Account and authentication functionality is not yet implemented.

## 6\. Future Improvements

-   Connect the front end to the SQL database.
-   Implement genuine room availability and booking validation.
-   Connect the authentication system.
-   Improve accessibility and responsiveness.
-   Complete integration and testing.
