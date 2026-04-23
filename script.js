document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const todoListEl = document.getElementById('todo-list');
    const emptyStateEl = document.getElementById('empty-state');
    
    const addBtn = document.getElementById('add-btn');
    
    // Add Modal Elements
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const saveBtn = document.getElementById('save-btn');
    const titleInput = document.getElementById('todo-title-input');
    const descInput = document.getElementById('todo-desc-input');
    
    // View Modal Elements
    const viewModalOverlay = document.getElementById('view-modal-overlay');
    const closeViewModalBtn = document.getElementById('close-view-modal-btn');
    const viewTitleEl = document.getElementById('view-modal-title');
    const viewDescEl = document.getElementById('view-modal-desc');
    const viewDateEl = document.getElementById('view-modal-date');
    const viewIdEl = document.getElementById('view-modal-id');
    const copyIdBtn = document.getElementById('copy-id-btn');

    // State
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Initialize
    renderTodos();
    registerWebMCPTools();

    // Event Listeners
    addBtn.addEventListener('click', openAddModal);
    closeModalBtn.addEventListener('click', closeAddModal);
    cancelBtn.addEventListener('click', closeAddModal);
    saveBtn.addEventListener('click', saveTodo);
    
    closeViewModalBtn.addEventListener('click', closeViewModal);
    
    if (copyIdBtn) {
        copyIdBtn.addEventListener('click', async () => {
            const id = viewIdEl.textContent;
            try {
                await navigator.clipboard.writeText(id);
                const originalHTML = copyIdBtn.innerHTML;
                copyIdBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
                setTimeout(() => { copyIdBtn.innerHTML = originalHTML; }, 2000);
            } catch (err) {
                console.error('Failed to copy ID: ', err);
            }
        });
    }

    // Close modals on overlay click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeAddModal();
    });
    viewModalOverlay.addEventListener('click', (e) => {
        if (e.target === viewModalOverlay) closeViewModal();
    });

    // Functions
    function saveTodosToLocal() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodos() {
        todoListEl.innerHTML = '';
        
        if (todos.length === 0) {
            emptyStateEl.classList.remove('hidden');
        } else {
            emptyStateEl.classList.add('hidden');
            
            // Sort: undone first, then newest first
            const sortedTodos = [...todos].sort((a, b) => {
                if (a.done === b.done) {
                    return b.createdAt - a.createdAt;
                }
                return a.done ? 1 : -1;
            });

            sortedTodos.forEach(todo => {
                const todoEl = document.createElement('div');
                todoEl.className = `todo-item ${todo.done ? 'done' : ''}`;
                
                // Content click to view
                todoEl.innerHTML = `
                    <button class="icon-btn check ${todo.done ? 'done' : ''}" data-id="${todo.id}" aria-label="Toggle done">
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="${todo.done ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            ${todo.done ? '<polyline points="9 12 11 14 15 10" stroke="var(--bg-color)" stroke-width="3"></polyline>' : ''}
                        </svg>
                    </button>
                    <div class="todo-content" data-id="${todo.id}">
                        <div class="todo-title">${escapeHTML(todo.title)}</div>
                        ${todo.description ? `<div class="todo-desc-preview">${escapeHTML(todo.description)}</div>` : ''}
                    </div>
                    <div class="todo-actions">
                        <button class="icon-btn delete" data-id="${todo.id}" aria-label="Delete">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                `;

                // Add event listeners inside the created element
                const checkBtn = todoEl.querySelector('.check');
                checkBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleTodo(todo.id);
                });

                const deleteBtn = todoEl.querySelector('.delete');
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteTodo(todo.id);
                });

                const contentEl = todoEl.querySelector('.todo-content');
                contentEl.addEventListener('click', () => {
                    openViewModal(todo);
                });

                todoListEl.appendChild(todoEl);
            });
        }
    }

    function openAddModal() {
        titleInput.value = '';
        descInput.value = '';
        modalOverlay.classList.remove('hidden');
        setTimeout(() => titleInput.focus(), 100);
    }

    function closeAddModal() {
        modalOverlay.classList.add('hidden');
    }

    function saveTodo() {
        const title = titleInput.value.trim();
        const description = descInput.value.trim();

        if (!title) {
            titleInput.focus();
            return;
        }

        addTodoProgrammatic(title, description);
        closeAddModal();
    }

    function addTodoProgrammatic(title, description) {
        if (!title) return "Error: Title is required";
        const newTodo = {
            id: Date.now().toString(),
            title,
            description: description || '',
            done: false,
            createdAt: Date.now()
        };

        todos.unshift(newTodo);
        saveTodosToLocal();
        renderTodos();
        return `Task "${title}" added successfully.`;
    }

    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.done = !todo.done;
            saveTodosToLocal();
            renderTodos();
            return `Task "${todo.title}" marked as ${todo.done ? 'completed' : 'incomplete'}.`;
        }
        return `Error: Task with id ${id} not found.`;
    }

    function deleteTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todos = todos.filter(t => t.id !== id);
            saveTodosToLocal();
            renderTodos();
            return `Task "${todo.title}" deleted.`;
        }
        return `Error: Task with id ${id} not found.`;
    }

    function openViewModal(todo) {
        viewTitleEl.textContent = todo.title;
        viewDescEl.textContent = todo.description || 'No description provided.';
        viewDescEl.style.color = todo.description ? 'var(--text-primary)' : 'var(--text-secondary)';
        
        const date = new Date(todo.createdAt);
        viewDateEl.textContent = `Created on: ${date.toLocaleDateString()} at ${date.toLocaleTimeString()}`;
        
        if (viewIdEl) {
            viewIdEl.textContent = todo.id;
        }
        
        viewModalOverlay.classList.remove('hidden');
    }

    function closeViewModal() {
        viewModalOverlay.classList.add('hidden');
    }

    // WebMCP Integration
    function registerWebMCPTools() {
        if (!navigator.modelContext) {
            console.log("WebMCP not supported in this browser.");
            return;
        }

        const controller = new AbortController();

        const listTasksTool = {
            name: "listTasks",
            description: "Get the list of all tasks including their IDs, titles, completion status, and descriptions.",
            inputSchema: {
                type: "object",
                properties: {}
            },
            execute: () => {
                return JSON.stringify(todos.map(t => ({ 
                    id: t.id, 
                    title: t.title, 
                    done: t.done, 
                    description: t.description 
                })));
            }
        };

        const addTaskTool = {
            name: "addTask",
            description: "Add a new task to the todo list.",
            inputSchema: {
                type: "object",
                properties: { 
                    title: { type: "string", description: "The title of the task" },
                    description: { type: "string", description: "The details or description of the task (optional)" }
                },
                required: ["title"]
            },
            execute: ({ title, description }) => {
                return addTodoProgrammatic(title, description);
            }
        };

        const toggleTaskTool = {
            name: "toggleTask",
            description: "Toggle a task's completion status (mark as done or undone). Requires the task ID.",
            inputSchema: {
                type: "object",
                properties: {
                    id: { type: "string", description: "The ID of the task to toggle" }
                },
                required: ["id"]
            },
            execute: ({ id }) => {
                return toggleTodo(id);
            }
        };

        const deleteTaskTool = {
            name: "deleteTask",
            description: "Delete a task from the todo list. Requires the task ID.",
            inputSchema: {
                type: "object",
                properties: {
                    id: { type: "string", description: "The ID of the task to delete" }
                },
                required: ["id"]
            },
            execute: ({ id }) => {
                return deleteTodo(id);
            }
        };

        navigator.modelContext.registerTool(listTasksTool, { signal: controller.signal });
        navigator.modelContext.registerTool(addTaskTool, { signal: controller.signal });
        navigator.modelContext.registerTool(toggleTaskTool, { signal: controller.signal });
        navigator.modelContext.registerTool(deleteTaskTool, { signal: controller.signal });
    }

    // Utility
    function escapeHTML(str) {
        const p = document.createElement('p');
        p.appendChild(document.createTextNode(str));
        return p.innerHTML;
    }
});
