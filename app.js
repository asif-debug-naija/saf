// Store assignments using const for immutability
const assignments = [];

// DOM Elements
const assignmentForm = document.getElementById('assignmentForm');
const assignmentsList = document.getElementById('assignmentsList');
const pendingCountElement = document.getElementById('pendingCount');
const filterButtons = document.querySelectorAll('.btn-filter');

// Event Listeners using arrow functions
assignmentForm.addEventListener('submit', e => {
    e.preventDefault();
    addAssignment();
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterAssignments(filter);
        
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

// Add new assignment
const addAssignment = () => {
    // Get form values
    const title = document.getElementById('title').value.trim();
    const subject = document.getElementById('subject').value;
    const dueDate = document.getElementById('dueDate').value;
    const status = document.getElementById('status').value;

    // Validate inputs
    if (!title || !subject || !dueDate || !status) {
        alert('Please fill in all fields');
        return;
    }

    // Create assignment object
    const assignment = {
        id: Date.now(), // Unique ID for each assignment
        title,
        subject,
        dueDate,
        status
    };

    // Add to assignments array
    assignments.push(assignment);

    // Reset form
    assignmentForm.reset();

    // Update display
    displayAssignments(assignments);
    updatePendingCount();
};

// Display assignments using map
const displayAssignments = assignmentsToDisplay => {
    const assignmentHTML = assignmentsToDisplay.map(assignment => `
        <tr>
            <td>${assignment.title}</td>
            <td>${assignment.subject}</td>
            <td>${formatDate(assignment.dueDate)}</td>
            <td>
                <span class="status-badge status-${assignment.status.toLowerCase()}">
                    ${assignment.status}
                </span>
            </td>
            <td>
                <button class="btn btn-delete" onclick="deleteAssignment(${assignment.id})">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14" stroke-width="2"/>
                    </svg>
                </button>
            </td>
        </tr>
    `).join('');

    assignmentsList.innerHTML = assignmentHTML;
};

// Filter assignments
const filterAssignments = filter => {
    let filteredAssignments;

    if (filter === 'all') {
        filteredAssignments = assignments;
    } else {
        filteredAssignments = assignments.filter(assignment => 
            assignment.subject === filter || assignment.status === filter
        );
    }

    displayAssignments(filteredAssignments);
};

// Delete assignment using splice
const deleteAssignment = id => {
    const index = assignments.findIndex(assignment => assignment.id === id);
    if (index !== -1) {
        assignments.splice(index, 1);
        displayAssignments(assignments);
        updatePendingCount();
    }
};

// Update pending count using reduce
const updatePendingCount = () => {
    const pendingCount = assignments.reduce((count, assignment) => 
        assignment.status === 'Pending' ? count + 1 : count, 0
    );
    pendingCountElement.textContent = pendingCount;
};

// Format date for display
const formatDate = dateString => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

// Initial display
displayAssignments(assignments);
updatePendingCount();