// script.js

document.addEventListener("DOMContentLoaded", () => {
    const planner = document.getElementById("planner");
    const datePicker = document.getElementById("datePicker");
    const hours = Array.from({ length: 16 }, (_, i) => i + 7); // 7 AM to 10 PM

    // Set today's date as default
    datePicker.value = new Date().toISOString().split("T")[0];
    datePicker.addEventListener("change", loadPlanner);

    function getKey() {
        return `planner-${datePicker.value}`;
    }

    function loadPlanner() {
        const tasks = JSON.parse(localStorage.getItem(getKey())) || {};
        planner.innerHTML = "";

        hours.forEach((hour) => {
            const timeLabel = `${hour}:00`;
            const task = tasks[timeLabel]?.text || "";
            const done = tasks[timeLabel]?.done || false;
            const priority = tasks[timeLabel]?.priority || "low";

            const block = document.createElement("div");
            block.className = `time-block ${priority}`;
            if (done) block.classList.add("complete");

            block.innerHTML = `
        <div class="time">${timeLabel}</div>
        <input type="text" class="task-input" value="${task}" data-time="${timeLabel}">
        <select class="priority-select" data-time="${timeLabel}">
          <option value="low" ${priority === "low" ? "selected" : ""}>Low</option>
          <option value="medium" ${priority === "medium" ? "selected" : ""}>Medium</option>
          <option value="high" ${priority === "high" ? "selected" : ""}>High</option>
        </select>
        <input type="checkbox" class="complete-checkbox" data-time="${timeLabel}" ${done ? "checked" : ""}>
      `;

            planner.appendChild(block);
        });
    }

    function saveTask(time, text, done, priority) {
        const key = getKey();
        const tasks = JSON.parse(localStorage.getItem(key)) || {};
        tasks[time] = { text, done, priority };
        localStorage.setItem(key, JSON.stringify(tasks));
    }

    // ✍️ Typing = Save only (no UI reload!)
    planner.addEventListener("input", (e) => {
        const time = e.target.dataset.time;
        if (!time) return;

        const text = document.querySelector(`.task-input[data-time="${time}"]`).value;
        const done = document.querySelector(`.complete-checkbox[data-time="${time}"]`).checked;
        const priority = document.querySelector(`.priority-select[data-time="${time}"]`).value;

        saveTask(time, text, done, priority);
        // No UI reload here
    });

    // ✅ Reload only when priority/checkbox changes
    planner.addEventListener("change", (e) => {
        const time = e.target.dataset.time;
        if (!time) return;

        const text = document.querySelector(`.task-input[data-time="${time}"]`).value;
        const done = document.querySelector(`.complete-checkbox[data-time="${time}"]`).checked;
        const priority = document.querySelector(`.priority-select[data-time="${time}"]`).value;

        saveTask(time, text, done, priority);
        loadPlanner();
    });

    loadPlanner(); // Load on page load
});
