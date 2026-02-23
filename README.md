<!-- =============================
README - Questions & Answers
=============================

1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll

- getElementById(): Selects one element using its ID.
  Example: document.getElementById("box")

- getElementsByClassName(): Returns a live HTMLCollection of elements with the same class name.
  Example: document.getElementsByClassName("item")

- querySelector(): Selects the first element that matches a CSS selector.
  Example: document.querySelector(".item")

- querySelectorAll(): Returns a static NodeList of all matching elements.
  Example: document.querySelectorAll(".item")

2. How do you create and insert a new element into the DOM?

Steps:
- Create element using createElement()
- Add text or attributes
- Insert it using appendChild() or prepend()

Example:
const div = document.createElement("div");
div.textContent = "Hello";
document.body.appendChild(div);

3. What is Event Bubbling? How does it work?

Event Bubbling means when an event starts from the target element and then moves upward through its parent elements.

Example order:
button → div → body → document

4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation means attaching one event listener to a parent element instead of many child elements and using event bubbling to handle events.

Benefits:
- Improves performance
- Uses less memory
- Works with dynamic elements
- Makes code cleaner

5. Difference between preventDefault() and stopPropagation()

- preventDefault(): Stops the browser’s default behavior.
  Example: Stop form submit

- stopPropagation(): Stops the event from bubbling to parent elements.
  Example: Stop parent click event

=============================
End of README
=============================
-->