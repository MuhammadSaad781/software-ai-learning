
/*
=========================================================
        JAVASCRIPT: DEBOUNCING AND THROTTLING
=========================================================

Topics:
1. setTimeout()
2. clearTimeout()
3. Debouncing
4. Throttling
5. Practical implementations
6. Differences and use cases
7. Interview questions
*/


// =======================================================
// 1. setTimeout()
// =======================================================

// setTimeout executes a function after a specified delay.
// Delay is measured in milliseconds.

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);


// =======================================================
// 2. clearTimeout()
// =======================================================

// clearTimeout cancels a timer before it executes.

const timer = setTimeout(() => {
    console.log("This message will not appear");
}, 2000);

clearTimeout(timer);


// =======================================================
// 3. DEBOUNCING
// =======================================================

/*
WHAT IS DEBOUNCING?

Debouncing delays the execution of a function until
a specified amount of time has passed without another
call to that function.

Every new call resets the timer.

Example:
A user types in a search box.

Instead of sending an API request after every
keystroke, we wait until the user stops typing.

If the delay is 500ms:

Typing: J
Typing: Ja
Typing: Jav
Typing: Java

The previous timers are cancelled.

Only after 500ms without another keystroke,
the search function executes.
*/


// Basic debounce implementation

function debounce(callback, delay) {
    let timer;

    return function (...args) {

        // Cancel the previous timer.
        clearTimeout(timer);

        // Start a new timer.
        timer = setTimeout(() => {

            // Execute the callback after the delay.
            callback.apply(this, args);

        }, delay);
    };
}


// =======================================================
// 4. PRACTICAL DEBOUNCING EXAMPLE
// =======================================================

function searchDevelopers(searchTerm) {
    console.log("Searching for:", searchTerm);

    // In a real application, an API request
    // would be made here.
}

const debouncedSearch = debounce(searchDevelopers, 500);

/*
Example calls:

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("Rea");
debouncedSearch("React");

If these calls happen within 500ms of each other,
only the last call executes.

Expected output:

Searching for: React
*/


// =======================================================
// 5. THROTTLING
// =======================================================

/*
WHAT IS THROTTLING?

Throttling limits how frequently a function
can execute within a specified time interval.

Unlike debouncing, throttling does not wait
for the user to stop triggering an event.

Example:
A user continuously scrolls a webpage.

We don't want our scroll handler to execute
hundreds of times per second.

We can limit it to once every 1000ms.

This implementation uses leading execution:
the first call executes immediately, and
subsequent calls are allowed after the delay.
*/


// Basic throttle implementation

function throttle(callback, delay) {
    let lastExecution = 0;
    let isFirstCall = true;

    return function (...args) {

        const now = Date.now();

        // Execute on the first call or when
        // the specified interval has passed.
        if (isFirstCall || now - lastExecution >= delay) {

            callback.apply(this, args);

            lastExecution = now;
            isFirstCall = false;
        }
    };
}


// =======================================================
// 6. PRACTICAL THROTTLING EXAMPLE
// =======================================================

function handleScroll() {
    console.log("Scroll event handled");
}

const throttledScroll = throttle(handleScroll, 1000);

/*
In a browser:

window.addEventListener("scroll", throttledScroll);

The function executes immediately on the first
scroll event.

Further executions are limited to once every 1000ms.

This version does not execute a trailing call
automatically after the final blocked event.
*/


// =======================================================
// 7. DEBOUNCING VS THROTTLING
// =======================================================

/*

DEBOUNCING:

- Waits until activity stops.
- Resets the timer after every call.
- Executes after the specified delay.
- Useful for search inputs and autocomplete.

THROTTLING:

- Limits execution frequency.
- Does not reset a timer after every call.
- Executes at most once per specified interval.
- Useful for scroll and resize handlers.

*/


// =======================================================
// 8. COMPARISON TABLE (REFERENCE)
// =======================================================

/*

---------------------------------------------------------
Feature          | Debouncing       | Throttling
---------------------------------------------------------
Execution        | After activity   | At controlled
                 | stops            | intervals

Timer            | Resets           | No reset timer
                 | on each call     | in this version

Search input     | Excellent        | Less suitable

Scroll event     | Sometimes useful | Excellent

Resize event     | Often useful     | Often useful

---------------------------------------------------------

Remember:

Debouncing = Wait until the activity stops.

Throttling = Control how frequently something executes.

*/


// =======================================================
// 9. INTERVIEW QUESTIONS
// =======================================================

/*

Q1. What is debouncing?

Answer:
Debouncing delays function execution until a specified
period has passed without another call.

Q2. What is throttling?

Answer:
Throttling limits how frequently a function executes
within a specified time interval.

Q3. What is the difference between them?

Answer:
Debouncing waits for activity to stop.
Throttling controls execution frequency during activity.

Q4. Why do we use closures in debouncing?

Answer:
The returned function needs to remember the same timer
variable across multiple calls.

The timer is declared outside the returned function,
allowing it to retain access through a closure.

Q5. Why do we use clearTimeout()?

Answer:
It cancels the previous timer so that only the latest
debounced call executes.

Q6. Why do we use Date.now() in throttling?

Answer:
It gives the current timestamp in milliseconds.
We compare it with the previous execution time to
determine whether enough time has passed.

Q7. Where is debouncing commonly used?

Answer:
- Search inputs
- Autocomplete
- Form validation
- Saving user input after typing stops

Q8. Where is throttling commonly used?

Answer:
- Scroll events
- Mouse movement
- Window resize handling
- Repeated event processing

*/


// =======================================================
// 10. IMPORTANT INTERVIEW TAKEAWAYS
// =======================================================

/*

1. Both techniques are used to control function execution.

2. Both can improve frontend application performance.

3. Debouncing uses setTimeout() and clearTimeout().

4. Debouncing relies on closure to remember the timer.

5. Throttling can use Date.now() to track execution time.

6. JavaScript timers are asynchronous.

7. setTimeout(callback, 500) does not guarantee
   execution at exactly 500ms. It schedules the callback
   after at least that delay, when the event loop allows.

8. The throttle implementation above is leading-only.
   Other throttle implementations can also support a
   trailing execution.

*/


// =======================================================
// END OF FILE
// =======================================================
