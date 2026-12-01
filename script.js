function getRealToday() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, "0");
    var d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
}

function addDays(dateStr, days) {
    var parts = dateStr.split("-");
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    dt.setDate(dt.getDate() + days);

    var y = dt.getFullYear();
    var m = String(dt.getMonth() + 1).padStart(2, "0");
    var d = String(dt.getDate()).padStart(2, "0");

    return y + "-" + m + "-" + d;
}

function daysBetween(laterDateStr, earlierDateStr) {
    var p1 = laterDateStr.split("-");
    var p2 = earlierDateStr.split("-");

    var t1 = Date.UTC(Number(p1[0]), Number(p1[1]) - 1, Number(p1[2]));
    var t2 = Date.UTC(Number(p2[0]), Number(p2[1]) - 1, Number(p2[2]));

    return Math.floor((t1 - t2) / 86400000);
}

function getInitialBooks() {
    var base = getRealToday();

    return [
        {
            id: "B001",
            title: "Data Structures and Algorithms in C",
            author: "Reema Thareja",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B002",
            title: "Introduction to Algorithms",
            author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
            status: "Borrowed",
            student: "Lira Mae Aguilar",
            priority: "Regular",
            due: addDays(base, 2)
        },
        {
            id: "B003",
            title: "Data Structures and Algorithm Analysis in Java",
            author: "Mark Allen Weiss",
            status: "Borrowed",
            student: "Prof. Elena Reyes",
            priority: "Faculty",
            due: addDays(base, -3)
        },
        {
            id: "B004",
            title: "Computer Networking: A Top-Down Approach",
            author: "James F. Kurose, Keith W. Ross",
            status: "Borrowed",
            student: "Denver De Nava",
            priority: "Regular",
            due: addDays(base, 5)
        },
        {
            id: "B005",
            title: "Data Communications and Networking",
            author: "Behrouz A. Forouzan",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B006",
            title: "Computer Networks",
            author: "Andrew S. Tanenbaum, David J. Wetherall",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B007",
            title: "HTML and CSS: Design and Build Websites",
            author: "Jon Duckett",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B008",
            title: "Learning Web Design: A Beginner's Guide to HTML, CSS, JavaScript, and Web Graphics",
            author: "Jennifer Niederst Robbins",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B009",
            title: "Eloquent JavaScript: A Modern Introduction to Programming",
            author: "Marijn Haverbeke",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B010",
            title: "Enterprise Integration Patterns",
            author: "Gregor Hohpe, Bobby Woolf",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B011",
            title: "RESTful Web APIs",
            author: "Leonard Richardson, Mike Amundsen, Sam Ruby",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B012",
            title: "Designing Data-Intensive Applications",
            author: "Martin Kleppmann",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B013",
            title: "Environmental Science: Toward a Sustainable Future",
            author: "Richard T. Wright, Dorothy F. Boorse",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B014",
            title: "Living in the Environment",
            author: "G. Tyler Miller, Scott E. Spoolman",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B015",
            title: "Ethics: Theory and Contemporary Issues",
            author: "Barbara MacKinnon, Andrew Fiala",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B016",
            title: "Ethics for the Information Age",
            author: "Michael J. Quinn",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B017",
            title: "The Elements of Moral Philosophy",
            author: "James Rachels, Stuart Rachels",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B018",
            title: "José Rizal: Life, Works, and Writings of a Genius, Writer, Scientist, and National Hero",
            author: "Gregorio F. Zaide, Sonia M. Zaide",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B019",
            title: "Noli Me Tángere",
            author: "Dr. José Rizal",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        },
        {
            id: "B020",
            title: "The First Filipino: A Biography of José Rizal",
            author: "León Ma. Guerrero",
            status: "Available",
            student: "",
            priority: "",
            due: ""
        }
    ];
}

function getInitialQueue() {
    return [
        {
            name: "Ralph Dominic Sorral",
            book: "Data Structures and Algorithm Analysis in Java",
            priority: "Regular",
            addedOrder: 1
        },
        {
            name: "Prof. Armando Cruz",
            book: "Data Structures and Algorithm Analysis in Java",
            priority: "Faculty",
            addedOrder: 2
        },
        {
            name: "Joy Nicole Trilles",
            book: "Introduction to Algorithms",
            priority: "Regular",
            addedOrder: 3
        }
    ];
}

var books = JSON.parse(localStorage.getItem("books")) || getInitialBooks();
var queue = JSON.parse(localStorage.getItem("queue")) || getInitialQueue();
var overdueQueue = JSON.parse(localStorage.getItem("overdueQueue")) || [];
var content = document.getElementById("pageContent");
var currentPage = "dashboard";
var penaltyPerDay = 5;
var returnedCount = Number(localStorage.getItem("returnedCount")) || 0;
var totalPenaltiesSettled = Number(localStorage.getItem("totalPenaltiesSettled")) || 0;
var simulatedDate = localStorage.getItem("simulatedDate") || "";

var recentLogs = JSON.parse(localStorage.getItem("recentLogs")) || [
    "Prof. Elena Reyes borrowed Data Structures and Algorithm Analysis in Java",
    "Lira Mae Aguilar borrowed Introduction to Algorithms",
    "Denver De Nava borrowed Computer Networking: A Top-Down Approach"
];

function currentDate() {
    return simulatedDate || getRealToday();
}

function addLog(text) {
    recentLogs.unshift({
        text: text,
        date: currentDate()
    });

    if (recentLogs.length > 6) {
        recentLogs.pop();
    }
}

function save() {
    localStorage.setItem("books", JSON.stringify(books));
    localStorage.setItem("queue", JSON.stringify(queue));
    localStorage.setItem("overdueQueue", JSON.stringify(overdueQueue));
    localStorage.setItem("returnedCount", returnedCount);
    localStorage.setItem("totalPenaltiesSettled", totalPenaltiesSettled);
    localStorage.setItem("recentLogs", JSON.stringify(recentLogs));

    if (simulatedDate) {
        localStorage.setItem("simulatedDate", simulatedDate);
    } else {
        localStorage.removeItem("simulatedDate");
    }
}

function dueTime(book) {
    if (!book.due) return Number.POSITIVE_INFINITY;

    var parts = book.due.split("-");

    return Date.UTC(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
    );
}

function moveDueHeap(heap, index, size) {
    var smallest = index;
    var left = 2 * index + 1;
    var right = 2 * index + 2;

    if (left < size && dueTime(heap[left]) < dueTime(heap[smallest])) {
        smallest = left;
    }

    if (right < size && dueTime(heap[right]) < dueTime(heap[smallest])) {
        smallest = right;
    }

    if (smallest !== index) {
        var temp = heap[index];
        heap[index] = heap[smallest];
        heap[smallest] = temp;

        moveDueHeap(heap, smallest, size);
    }
}

function sortByDueDate(list) {
    var heap = list.slice();

    for (var i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
        moveDueHeap(heap, i, heap.length);
    }

    var sorted = [];

    while (heap.length > 0) {
        sorted.push(heap[0]);

        var last = heap.pop();

        if (heap.length > 0) {
            heap[0] = last;
            moveDueHeap(heap, 0, heap.length);
        }
    }

    return sorted;
}

function updateOverdueBook() {
    var refDate = currentDate();
    var prevMap = {};

    overdueQueue.forEach(function(entry) {
        prevMap[entry.bookId] = entry;
    });

    var nextOverdueQueue = [];

    books.forEach(function(book) {
        if (book.status === "Borrowed" || book.status === "Overdue") {
            if (book.due && book.due < refDate) {
                book.status = "Overdue";

                var late = Math.max(0, daysBetween(refDate, book.due));
                var old = prevMap[book.id];

                nextOverdueQueue.push({
                    bookId: book.id,
                    title: book.title,
                    student: book.student,
                    priority: book.priority || "Regular",
                    due: book.due,
                    daysLate: late,
                    fine: late * penaltyPerDay,
                    enqueuedAt: old ? old.enqueuedAt : Date.now()
                });
            } else {
                book.status = "Borrowed";
            }
        }
    });

    nextOverdueQueue.sort(function(a, b) {
        return a.enqueuedAt - b.enqueuedAt;
    });

    overdueQueue = nextOverdueQueue;
    save();
}

function lateDays(book) {
    if (!book.due || book.status !== "Overdue") return 0;

    var diff = daysBetween(currentDate(), book.due);

    return diff > 0 ? diff : 0;
}

function fine(book) {
    return lateDays(book) * penaltyPerDay;
}

function sortPriorityQueue(list) {
    return list.slice().sort(function(a, b) {
        var pA = a.priority === "Faculty" ? 0 : 1;
        var pB = b.priority === "Faculty" ? 0 : 1;

        if (pA !== pB) return pA - pB;

        return (a.addedOrder || 0) - (b.addedOrder || 0);
    });
}

function total(status) {
    return books.filter(function(book) {
        return book.status === status;
    }).length;
}

function donutStyle(overdue) {
    var borrowed = total("Borrowed");
    var returned = returnedCount;
    var totalItems = borrowed + returned + overdue.length;

    if (!totalItems) {
        return "--donut-background: #dfe1ea";
    }

    var borrowedEnd = (borrowed / totalItems) * 100;
    var returnedEnd = borrowedEnd + (returned / totalItems) * 100;

    return (
        "--donut-background: conic-gradient(" +
        "#2456a6 0 " +
        borrowedEnd +
        "%, " +
        "#e3bd2b " +
        borrowedEnd +
        "% " +
        returnedEnd +
        "%, " +
        "#d75c4d " +
        returnedEnd +
        "% 100%)"
    );
}

function message(text) {
    var box = document.getElementById("message");

    box.textContent = text;
    box.classList.add("show");

    clearTimeout(box._timer);

    box._timer = setTimeout(function() {
        box.classList.remove("show");
    }, 3400);
}

function dateToolbarHtml() {
    var activeDate = currentDate();

    return `
        <div class="date-controls">
            <span class="muted">Date: <b>${activeDate}</b>${simulatedDate ? " (Simulated)" : " (Today)"}</span>
            <input type="date" id="simDateInput" class="sim-date-input" value="${activeDate}" />
            <button type="button" id="applySimDate" class="small-button">Set Date</button>
            ${simulatedDate ? `<button type="button" id="clearSimDate" class="small-button">Reset Date</button>` : ""}
        </div>
    `;
}

function bindDateToolbar() {
    var applyBtn = document.getElementById("applySimDate");

    if (applyBtn) {
        applyBtn.onclick = function() {
            var chosen = document.getElementById("simDateInput").value;

            if (!chosen) return;

            simulatedDate = chosen === getRealToday() ? "" : chosen;

            updateOverdueBook();
            addLog("Evaluated loans for date " + currentDate());
            save();

            message("Evaluation date updated to " + currentDate() + ".");
            openPage(currentPage);
        };
    }

    var clearBtn = document.getElementById("clearSimDate");

    if (clearBtn) {
        clearBtn.onclick = function() {
            simulatedDate = "";

            updateOverdueBook();
            save();

            message("Reverted to real system date (" + getRealToday() + ").");
            openPage(currentPage);
        };
    }
}

function openPage(page) {
    currentPage = page;
    localStorage.setItem("lastPage", page);

    document.getElementById("pageName").textContent = page;

    document.querySelectorAll("[data-page]").forEach(function(button) {
        button.classList.toggle("active", button.dataset.page === page);
    });

    updateOverdueBook();

    if (page === "dashboard") dashboard();
    if (page === "books") bookList();
    if (page === "borrow") borrowForm();
    if (page === "returns") returnsPage();
    if (page === "queue") queuePage();
    if (page === "reports") reportsPage();
}

function escapeActivityText(value) {
    return String(value || "").replace(/[&<>"']/g, function(char) {
        var characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[char];
    });
}

function dashboard() {
    var activeBorrowed = sortByDueDate(books.filter(function(book) {
        return book.status === "Borrowed" || book.status === "Overdue";
    }));

    var overdue = overdueQueue.slice();

    var totalPendingFine = overdue.reduce(function(sum, item) {
        return sum + item.fine;
    }, 0);

    content.innerHTML = `
    <div class="heading">
        <div>
            <h1>Admin Dashboard</h1>
        </div>
        ${dateToolbarHtml()}
    </div>

    <div class="cards">
        <div class="card">
            <p>Books Available</p>
            <strong>${total("Available")}</strong>
            <small>In the library</small>
        </div>
        <div class="card">
            <p>Borrowed Books</p>
            <strong>${total("Borrowed")}</strong>
            <small>Active (on time)</small>
        </div>
        <div class="card">
            <p>Returned Books</p>
            <strong>${returnedCount}</strong>
            <small>Completed returns</small>
        </div>
        <div class="card">
            <p>Overdue Books</p>
            <strong>${overdue.length}</strong>
            <small>₱${totalPendingFine} pending fine (₱5/day)</small>
        </div>
    </div>

    <div class="dashboard-grid">
        <div class="panel recent-activity-panel">
            <div class="recent-activity-heading">
                <div>
                    <h2>Recent Activity</h2>
                    <p>Latest borrowing, returns, and queue updates</p>
                </div>
                <span class="activity-count">${recentLogs.length} updates</span>
            </div>

            <div class="activity-list">
            ${recentLogs.map(function(entry) {
                var detail = typeof entry === "string" ? entry : (entry.text || "");
                var stamp = typeof entry === "string" ? "Previous activity" : (entry.date || "Recently");
                var returned = /returned/i.test(detail);
                var queued = /queued|waiting/i.test(detail);
                var kind = returned ? "activity-return" : (queued ? "activity-wait" : "activity-borrow");
                var label = returned ? "RETURNED" : (queued ? "WAITING LIST" : "BORROWED");
                var icon = returned ? "↩" : (queued ? "◷" : "↗");
                var activityTitle = returned ? "Book successfully returned" : (queued ? "Added to waiting queue" : "Book borrowing recorded");

                return `<article class="activity-item ${kind}">
                    <span class="activity-icon">${icon}</span>
                    <div class="activity-copy">
                        <div class="activity-meta">
                            <span class="activity-type">${label}</span>
                            <time>${escapeActivityText(stamp)}</time>
                        </div>
                        <strong class="activity-title">${activityTitle}</strong>
                        <p class="activity-description">${escapeActivityText(detail)}</p>
                    </div>
                </article>`;
            }).join("")}
            </div>
        </div>

        <div class="panel circulation-panel">
            <div class="circulation-heading">
                <div>
                    <h2>Circulation Report</h2>
                    <p>Overview of book circulation status</p>
                </div>
                <span class="report-period">ALL TIME</span>
            </div>

            <div class="circulation-chart-wrap">
                <div class="donut circulation-donut"
                    style="${donutStyle(overdue)}"
                    role="img"
                    aria-label="Circulation report: ${total("Borrowed")} borrowed, ${returnedCount} returned, ${overdue.length} overdue">
                    <div class="donut-center">
                        <strong>${total("Borrowed") + returnedCount + overdue.length}</strong>
                        <span>Total records</span>
                    </div>
                </div>
            </div>

            <div class="legend circulation-legend" aria-label="Circulation breakdown">
                <div class="legend-row legend-borrowed">
                    <span class="legend-label"><i></i><span>Borrowed</span></span>
                    <strong>${total("Borrowed")}</strong>
                    <small>Currently on loan</small>
                </div>
                <div class="legend-row legend-returned">
                    <span class="legend-label"><i></i><span>Returned</span></span>
                    <strong>${returnedCount}</strong>
                    <small>Completed returns</small>
                </div>
                <div class="legend-row legend-overdue">
                    <span class="legend-label"><i></i><span>Overdue</span></span>
                    <strong>${overdue.length}</strong>
                    <small>Past due date</small>
                </div>
            </div>
        </div>
    </div>

    <div class="panel bottom-panel">
        <h2>Active Borrowed Records (Min-Heap: Earliest Due Date First)</h2>
        ${activeBorrowed.length ? activeHeapRows(activeBorrowed) : "<p class='muted'>No active borrowed or overdue books.</p>"}
    </div>
    `;

    bindDateToolbar();
    returnButtons();
}

function activeHeapRows(list) {
    return `
        <div class="table-box">
            <table>
                <tr>
                    <th>Heap #</th>
                    <th>Book</th>
                    <th>Borrower</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Status / Fine</th>
                    <th>Action</th>
                </tr>

                ${list.map(function(book, idx) {
                    var amount = fine(book);
                    var badgeClass = book.priority === "Faculty" ? "faculty-badge" : "regular-badge";

                    return `<tr>
                    <td>#${idx + 1}</td>
                    <td><strong>${book.title}</strong><br><small>${book.id}</small></td>
                    <td>${book.student}</td>
                    <td><span class="status ${badgeClass}">${book.priority === "Faculty" ? "Faculty" : "Regular Student"}</span></td>
                    <td>
                        <div class="due-date-card ${book.status === "Overdue" ? "is-late" : "is-on-time"}">
                            <span class="due-date-icon">▣</span>
                            <span><small>RETURN BY</small><strong>${book.due || "Not set"}</strong></span>
                        </div>
                    </td>
                    <td>
                        <div class="fine-status-card ${book.status === "Overdue" ? "fine-late" : "fine-clear"}">
                            <span class="fine-status-icon">${book.status === "Overdue" ? "!" : "✓"}</span>
                            <span>
                                <strong>${book.status === "Overdue" ? "Overdue" : "On time"}</strong>
                                <small>${book.status === "Overdue" ? lateDays(book) + " day(s) late · ₱" + amount : "No fine · ₱0.00"}</small>
                            </span>
                        </div>
                    </td>
                    <td><button class="small-button return" data-id="${book.id}">Return</button></td>
                </tr>`;
                }).join("")}
            </table>
        </div>
    `;
}

var bookSearchTerm = "";
var preselectedBorrowBookId = "";

function bookList() {
    var search = bookSearchTerm.toLowerCase();

    var result = books.filter(function(book) {
        return (
            book.id.toLowerCase().includes(search) ||
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search)
        );
    });

    content.innerHTML = `
    <div class="heading">
        <div>
            <h1>Books</h1>
            <p>All registered library books</p>
        </div>

        <div class="date-controls">
            <input
                id="searchBox"
                type="search"
                value="${bookSearchTerm.replace(/"/g, "&quot;")}"
                placeholder="Search by ID, title, or author..."
                style="width: 260px; min-height: 36px; padding: 6px 12px; font-size: 13px;"
            />
            <span class="muted">${result.length} of ${books.length} books shown</span>
        </div>
    </div>

    <div class="panel table-box">
        <table class="books-table">
            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Status</th>
                <th>Borrower &amp; Due Date</th>
                <th>Action</th>
            </tr>

            ${result.map(function(book) {
                return `<tr>
                <td><strong>${book.id}</strong></td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td><span class="status ${book.status.toLowerCase()}">${book.status}</span></td>
                <td>
                    ${book.student ? `${book.student} (${book.priority || "Regular"})` : "-"}
                    ${book.due ? `<br><small>Due: ${book.due}${book.status === "Overdue" ? " · ₱" + fine(book) : ""}</small>` : ""}
                </td>
                <td>
                    ${book.status === "Available"
                        ? `<button class="small-button go-borrow" data-id="${book.id}">Borrow</button>`
                        : `<button class="small-button return" data-id="${book.id}">Return</button>`}
                </td>
                </tr>`;
            }).join("")}
        </table>
    </div>
    `;

    var searchInput = document.getElementById("searchBox");

    if (searchInput) {
        searchInput.focus();
        searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);

        searchInput.oninput = function() {
            bookSearchTerm = searchInput.value;
            bookList();
        };
    }

    document.querySelectorAll(".go-borrow").forEach(function(btn) {
        btn.onclick = function() {
            preselectedBorrowBookId = btn.dataset.id || "";
            openPage("borrow");
        };
    });

    returnButtons();
}

function borrowForm() {
    var options = books.map(function(book) {
        return `<option value="${book.id}">${book.id} - ${book.title} (${book.status})</option>`;
    }).join("");

    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Borrow Book</h1>
                <p>Select a book to borrow or join its waiting list.</p>
            </div>
            ${dateToolbarHtml()}
        </div>

        <div class="panel form-panel borrow-panel">
            <form id="borrowForm">
                <label for="borrowBook">Select Book</label>
                <select id="borrowBook" required>
                    <option value="">Choose a book</option>
                    ${options}
                </select>

                <div id="selectedBookInfo" class="selected-book-info">
                    <span class="muted">Book details and availability will appear here.</span>
                </div>

                <label for="studentName">Borrower's Name</label>
                <input id="studentName" placeholder="Enter borrower's full name" required>

                <label for="borrowerPriority">Borrower Category</label>
                <select id="borrowerPriority" required>
                    <option value="Regular">Regular Student</option>
                    <option value="Faculty">Faculty</option>
                </select>

                <button class="button" id="borrowSubmitBtn" type="submit" disabled>Select a Book First</button>
            </form>
        </div>
    `;

    bindDateToolbar();

    var bookSelect = document.getElementById("borrowBook");
    var info = document.getElementById("selectedBookInfo");
    var submitButton = document.getElementById("borrowSubmitBtn");

    function showBookDetails() {
        var book = books.find(function(item) {
            return item.id === bookSelect.value;
        });

        if (!book) {
            info.innerHTML = '<span class="muted">Book details and availability will appear here.</span>';
            submitButton.disabled = true;
            submitButton.textContent = "Select a Book First";
            return;
        }

        var waitingCount = queue.filter(function(item) {
            return item.book.toLowerCase() === book.title.toLowerCase();
        }).length;

        info.innerHTML = `<p><strong>${book.title}</strong></p>
            <p>Status: <strong>${book.status}</strong></p>
            <p>${waitingCount} borrower(s) waiting for this book.</p>`;

        submitButton.disabled = false;
        submitButton.textContent = book.status === "Available" ? "Borrow Book" : "Join Waiting List";
    }

    bookSelect.onchange = showBookDetails;
    document.getElementById("borrowForm").onsubmit = borrow;

    if (preselectedBorrowBookId) {
        bookSelect.value = preselectedBorrowBookId;
        preselectedBorrowBookId = "";
        showBookDetails();
    }
}

function borrow(event) {
    event.preventDefault();

    var book = books.find(function(item) {
        return item.id === document.getElementById("borrowBook").value;
    });

    if (!book) return message("Selected book not found.");

    var borrowerName = document.getElementById("studentName").value.trim();
    var priority = document.getElementById("borrowerPriority").value;

    if (!borrowerName) return;

    if (book.status === "Available") {
        var due = addDays(currentDate(), 7);

        book.status = "Borrowed";
        book.student = borrowerName;
        book.priority = priority;
        book.due = due;

        addLog(borrowerName + " (" + priority + ") borrowed " + book.title + " — Due " + due);

        updateOverdueBook();
        save();

        message('Borrowed "' + book.title + '" — Due on ' + due + '.');
        openPage("dashboard");
    } else {
        var maxOrder = queue.reduce(function(m, q) {
            return (q.addedOrder || 0) > m ? (q.addedOrder || 0) : m;
        }, 0);

        queue.push({
            name: borrowerName,
            book: book.title,
            priority: priority,
            addedOrder: maxOrder + 1
        });

        addLog(borrowerName + " (" + priority + ") queued for unavailable book " + book.title);

        save();

        message('"' + book.title + '" is ' + book.status + '. Added ' + borrowerName + ' (' + priority + ') to Waiting List.');
        openPage("queue");
    }
}

function returnsPage() {
    var borrowed = sortByDueDate(books.filter(function(book) {
        return book.status !== "Available";
    }));

    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Returns &amp; Overdue Queue</h1>
                <p>Track active loans, overdue balances, and priority hand-offs.</p>
            </div>
            ${dateToolbarHtml()}
        </div>

        <div class="return-category-strip">
            <div class="return-category faculty-return">
                <span class="category-icon">F</span>
                <div>
                    <strong>Faculty borrowers</strong>
                    <small>Priority category</small>
                </div>
                <b>${books.filter(function(b) {
                    return b.status !== "Available" && b.priority === "Faculty";
                }).length}</b>
            </div>

            <div class="return-category student-return">
                <span class="category-icon">S</span>
                <div>
                    <strong>Regular student borrowers</strong>
                    <small>Standard category</small>
                </div>
                <b>${books.filter(function(b) {
                    return b.status !== "Available" && b.priority !== "Faculty";
                }).length}</b>
            </div>
        </div>

        <div class="panel table-box">
            <div class="panel-heading-row">
                <div>
                    <h2>Active Borrowed Books</h2>
                    <p class="table-subtitle">Review due dates, overdue fines, and the next person in line before processing a return.</p>
                </div>
                <span class="count-pill">${borrowed.length} active</span>
            </div>

            <table class="returns-table">
                <tr>
                    <th>Book</th>
                    <th>Borrower</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                    <th>Late / Fine (₱5/day)</th>
                    <th>Next Waiting (Faculty &gt; Regular)</th>
                    <th>Action</th>
                </tr>

                ${borrowed.map(function(book) {
                    var days = lateDays(book);
                    var amount = fine(book);

                    var nextWait = sortPriorityQueue(queue).find(function(q) {
                        return q.book.toLowerCase() === book.title.toLowerCase();
                    });

                    var badgeClass = book.priority === "Faculty" ? "faculty-badge" : "regular-badge";

                    return `<tr>
                    <td>
                        <div class="loan-book-cell">
                            <strong>${book.title}</strong>
                            <small>${book.id}</small>
                        </div>
                    </td>
                    <td>
                        <div class="loan-borrower-cell">
                            <strong>${book.student}</strong>
                            <small>Current borrower</small>
                        </div>
                    </td>
                    <td><span class="status ${badgeClass}">${book.priority === "Faculty" ? "Faculty" : "Regular Student"}</span></td>
                    <td>
                        <div class="due-date-card ${book.status === "Overdue" ? "is-late" : "is-on-time"}">
                            <span class="due-date-icon">▣</span>
                            <span><small>RETURN BY</small><strong>${book.due}</strong></span>
                        </div>
                    </td>
                    <td>
                        <div class="fine-status-card ${book.status === "Overdue" ? "fine-late" : "fine-clear"}">
                            <span class="fine-status-icon">${book.status === "Overdue" ? "!" : "✓"}</span>
                            <span>
                                <strong>${book.status === "Overdue" ? "Overdue" : "On time"}</strong>
                                <small>${book.status === "Overdue" ? days + " day(s) late · ₱" + amount : "No fine · ₱0.00"}</small>
                            </span>
                        </div>
                    </td>
                    <td>
                        ${nextWait
                            ? `<strong>${nextWait.name}</strong><br><span class="status ${nextWait.priority === "Faculty" ? "faculty-badge" : "regular-badge"}">${nextWait.priority === "Faculty" ? "Faculty" : "Regular Student"}</span>`
                            : "<span class='muted'>No one waiting</span>"}
                    </td>
                    <td class="return-action-cell">
                        <button class="small-button return return-action-button" data-id="${book.id}">Return &amp; Settle</button>
                    </td>
                    </tr>`;
                }).join("") || `<tr><td colspan="7" class="muted">No borrowed or overdue books to return.</td></tr>`}
            </table>
        </div>
    `;

    bindDateToolbar();
    returnButtons();
}

function returnButtons() {
    document.querySelectorAll(".return").forEach(function(button) {
        button.onclick = function() {
            var book = books.find(function(item) {
                return item.id === button.dataset.id;
            });

            if (!book) return;

            updateOverdueBook();

            var amount = fine(book);
            var prevBorrower = book.student;
            var bookTitle = book.title;

            book.status = "Available";
            book.student = "";
            book.priority = "";
            book.due = "";

            overdueQueue = overdueQueue.filter(function(o) {
                return o.bookId !== book.id;
            });

            returnedCount++;
            totalPenaltiesSettled += amount;

            var nextItem = sortPriorityQueue(queue.filter(function(q) {
                return q.book.toLowerCase() === bookTitle.toLowerCase();
            }))[0];

            var nextBorrowerMsg = "";

            if (nextItem) {
                queue = queue.filter(function(q) {
                    return q.addedOrder !== nextItem.addedOrder;
                });

                var newDue = addDays(currentDate(), 7);

                book.status = "Borrowed";
                book.student = nextItem.name;
                book.priority = nextItem.priority;
                book.due = newDue;

                nextBorrowerMsg = " Automatically assigned to " + nextItem.name + " (" + nextItem.priority + "), due " + newDue + ".";
            }

            addLog(
                prevBorrower + " returned " + bookTitle +
                (amount ? " (Settled ₱" + amount + " fine)" : " (On time)") +
                nextBorrowerMsg
            );

            save();

            var summaryText = amount > 0
                ? 'Returned "' + bookTitle + '" — Overdue penalty settled: ₱' + amount + '.' + nextBorrowerMsg
                : 'Returned "' + bookTitle + '"' + (nextItem ? ' — next waiting borrower has been assigned the book.' : ' — Book is now Available.') + nextBorrowerMsg;

            message(summaryText);
            openPage(currentPage);
        };
    });
}

function queuePage() {
    var prioritized = sortPriorityQueue(queue);

    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Waiting List</h1>
            </div>
            <button class="button" id="goBorrowFromQueue" type="button">+ New Borrow / Waitlist Request</button>
        </div>

        <div class="queue-summary">
            <div class="queue-category faculty-category">
                <span class="category-icon">F</span>
                <div class="category-copy">
                    <strong>Faculty Requests</strong>
                    <small>Served first · First come, first served within category</small>
                </div>
                <b class="category-total">${queue.filter(function(q) {
                    return q.priority === "Faculty";
                }).length}</b>
            </div>

            <div class="queue-category regular-category">
                <span class="category-icon">S</span>
                <div class="category-copy">
                    <strong>Regular Student Requests</strong>
                    <small>Served after faculty · First come, first served</small>
                </div>
                <b class="category-total">${queue.filter(function(q) {
                    return q.priority === "Regular";
                }).length}</b>
            </div>
        </div>

        <div class="panel table-box">
            <div class="panel-heading-row">
                <div>
                    <h2>Prioritized Waiting Queue</h2>
                    <p class="table-subtitle">Faculty requests appear first. Within each category, earlier requests keep their position.</p>
                </div>
                <span class="count-pill">${prioritized.length} requests</span>
            </div>

            <div class="queue-table-scroll">
                <table class="queue-table">
                    <tr>
                        <th>Queue Position</th>
                        <th>Borrower</th>
                        <th>Requested Book</th>
                        <th>Borrower Category</th>
                        <th>Action</th>
                    </tr>

                    ${prioritized.map(function(item, index) {
                        var badgeClass = item.priority === "Faculty" ? "faculty-badge" : "regular-badge";

                        return `<tr>
                        <td><span class="queue-position">${index === 0 ? "NEXT UP" : "#" + (index + 1)}</span></td>
                        <td>${item.name}</td>
                        <td>${item.book}</td>
                        <td><span class="status ${badgeClass}">${item.priority === "Faculty" ? "Faculty" : "Regular Student"}</span></td>
                        <td><button class="small-button remove-queue" data-order="${item.addedOrder}">Remove</button></td>
                        </tr>`;
                    }).join("") || `<tr><td colspan="5" class="muted">No borrowers on the waiting list.</td></tr>`}
                </table>
            </div>
        </div>
    `;

    var goBtn = document.getElementById("goBorrowFromQueue");

    if (goBtn) {
        goBtn.onclick = function() {
            openPage("borrow");
        };
    }

    removeQueueButtons();
}

function removeQueueButtons() {
    document.querySelectorAll(".remove-queue").forEach(function(button) {
        button.onclick = function() {
            var orderVal = Number(button.dataset.order);

            var idx = queue.findIndex(function(q) {
                return Number(q.addedOrder) === orderVal;
            });

            if (idx === -1) return;

            var removed = queue[idx];

            queue.splice(idx, 1);
            save();

            message(removed.name + " removed from the waiting list.");
            queuePage();
        };
    });
}

function reportsPage() {
    var activeBorrowedCount = total("Borrowed") + total("Overdue");

    var pendingFines = overdueQueue.reduce(function(sum, item) {
        return sum + item.fine;
    }, 0);

    content.innerHTML = `
        <div class="heading">
            <div>
                <h1>Reports</h1>
            </div>
            ${dateToolbarHtml()}
        </div>

        <div class="cards">
            <div class="card">
                <p>Active Borrowed Books</p>
                <strong>${activeBorrowedCount}</strong>
                <small>${total("Borrowed")} on time · ${total("Overdue")} overdue</small>
            </div>

            <div class="card">
                <p>Overdue Items</p>
                <strong>${overdueQueue.length}</strong>
                <small>₱${pendingFines} pending fine</small>
            </div>

            <div class="card">
                <p>Waiting List Requests</p>
                <strong>${queue.length}</strong>
                <small>${queue.filter(function(q) {
                    return q.priority === "Faculty";
                }).length} Faculty · ${queue.filter(function(q) {
                    return q.priority === "Regular";
                }).length} Regular</small>
            </div>

            <div class="card">
                <p>Total Penalties</p>
                <strong>₱${pendingFines + totalPenaltiesSettled}</strong>
                <small>₱${pendingFines} pending · ₱${totalPenaltiesSettled} settled</small>
            </div>
        </div>
    `;

    bindDateToolbar();
}

document.getElementById("loginForm").onsubmit = function(event) {
    event.preventDefault();

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email === "lira@libreturn.com" && password === "lira123") {
        localStorage.setItem("isLoggedIn", "true");

        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("appPage").classList.remove("hidden");

        openPage("dashboard");
    } else {
        document.getElementById("loginMessage").textContent = "Wrong login details.";
    }
};

document.querySelectorAll("[data-page]").forEach(function(button) {
    button.onclick = function() {
        openPage(button.dataset.page);
    };
});

document.getElementById("resetDataButton").onclick = function() {
    localStorage.removeItem("lastPage");
    localStorage.removeItem("books");
    localStorage.removeItem("queue");
    localStorage.removeItem("overdueQueue");
    localStorage.removeItem("returnedCount");
    localStorage.removeItem("totalPenaltiesSettled");
    localStorage.removeItem("recentLogs");
    localStorage.removeItem("simulatedDate");

    localStorage.setItem("isLoggedIn", "true");

    simulatedDate = "";
    books = getInitialBooks();
    queue = getInitialQueue();
    overdueQueue = [];
    returnedCount = 0;
    totalPenaltiesSettled = 0;

    recentLogs = [
        "Reset to default library catalog and queues",
        "Prof. Elena Reyes borrowed Data Structures and Algorithm Analysis in Java",
        "Lira Mae Aguilar borrowed Introduction to Algorithms"
    ];

    updateOverdueBook();
    save();

    message("Default library data restored.");
    openPage(currentPage);
};

document.getElementById("logoutButton").onclick = function() {
    localStorage.removeItem("isLoggedIn");

    document.getElementById("appPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
};

if (localStorage.getItem("isLoggedIn") === "true") {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("appPage").classList.remove("hidden");

    openPage(localStorage.getItem("lastPage") || "dashboard");
}
