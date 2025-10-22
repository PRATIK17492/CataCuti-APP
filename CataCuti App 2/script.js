// Data storage
let currentUser = null;
let users = JSON.parse(localStorage.getItem('studyAppUsers') || '[]');
let subjects = JSON.parse(localStorage.getItem('studyAppSubjects') || '[]');
let chapters = JSON.parse(localStorage.getItem('studyAppChapters') || '[]');
let videos = JSON.parse(localStorage.getItem('studyAppVideos') || '[]');
let questions = JSON.parse(localStorage.getItem('studyAppQuestions') || '[]');
let notes = JSON.parse(localStorage.getItem('studyAppNotes') || '[]');
let userProgress = JSON.parse(localStorage.getItem('studyAppUserProgress') || '{}');
let chatMessages = [];
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let searchQuery = '';
let currentSubject = 'math';
let currentSection = 'chapters';

// Initialize demo data
function initializeData() {
    if (users.length === 0) {
        users = [
            {
                id: '1',
                email: 'student@gmail.com',
                password: '123456',
                displayName: 'Demo Student',
                streak: 5,
                coins: 250,
                level: 2,
                isAdmin: false
            },
            {
                id: '2',
                email: 'pratikpreetam1714@gmail.com',
                password: 'pratik17',
                displayName: 'Dr. Pratik Platinum',
                streak: 100,
                coins: 1000,
                level: 10,
                isAdmin: true
            }
        ];
        localStorage.setItem('studyAppUsers', JSON.stringify(users));
    }

    if (subjects.length === 0) {
        subjects = [
            {
                id: 'math',
                name: 'Mathematics',
                description: 'Learn math concepts from basic to advanced',
                color: '#4361ee'
            },
            {
                id: 'science',
                name: 'Science',
                description: 'Explore scientific concepts and experiments',
                color: '#4CAF50'
            },
            {
                id: 'english',
                name: 'English',
                description: 'Improve language and communication skills',
                color: '#FF9800'
            },
            {
                id: 'hindi',
                name: 'Hindi',
                description: 'Learn Hindi language and literature',
                color: '#FF5722'
            },
            {
                id: 'sst',
                name: 'Social Studies',
                description: 'Study history, geography, and civics',
                color: '#9C27B0'
            },
            {
                id: 'sanskrit',
                name: 'Sanskrit',
                description: 'Learn ancient Sanskrit language',
                color: '#795548'
            },
            {
                id: 'pe',
                name: 'Physical Education',
                description: 'Physical fitness and sports',
                color: '#607D8B'
            },
            {
                id: 've',
                name: 'Value Education',
                description: 'Moral values and ethics',
                color: '#009688'
            },
            {
                id: 'art',
                name: 'Art',
                description: 'Creative arts and crafts',
                color: '#E91E63'
            }
        ];
        localStorage.setItem('studyAppSubjects', JSON.stringify(subjects));
    }

    if (chapters.length === 0) {
        chapters = [
            {
                id: '1',
                subjectId: 'math',
                title: 'Algebra Basics',
                description: 'Introduction to algebraic expressions and equations',
                difficulty: 'beginner',
                questions: 5,
                duration: 45
            },
            {
                id: '2',
                subjectId: 'math',
                title: 'Trigonometry',
                description: 'Learn about triangles, angles, and trigonometric functions',
                difficulty: 'intermediate',
                questions: 5,
                duration: 60
            }
        ];
        localStorage.setItem('studyAppChapters', JSON.stringify(chapters));
    }

    if (videos.length === 0) {
        videos = [
            {
                id: '1',
                subjectId: 'math',
                title: 'Introduction to Algebra',
                description: 'Learn the basics of algebraic expressions',
                url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                duration: '15:30'
            }
        ];
        localStorage.setItem('studyAppVideos', JSON.stringify(videos));
    }

    if (questions.length === 0) {
        questions = [
            {
                id: '1',
                chapterId: '1',
                question: 'What is 2 + 2?',
                options: ['3', '4', '5', '6'],
                correctAnswer: 1,
                explanation: '2 + 2 equals 4'
            }
        ];
        localStorage.setItem('studyAppQuestions', JSON.stringify(questions));
    }

    if (notes.length === 0) {
        notes = [
            {
                id: '1',
                chapterId: '1',
                content: '# Algebra Basics\n\nAlgebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols.',
                files: []
            }
        ];
        localStorage.setItem('studyAppNotes', JSON.stringify(notes));
    }
}

// Auth functions
function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const isSignup = document.getElementById('switchBtn').textContent.includes('Login');
    
    if (isSignup) {
        const name = document.getElementById('loginName').value;
        signup(email, password, name);
    } else {
        login(email, password);
    }
}

function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        localStorage.setItem('studyAppCurrentUser', JSON.stringify(user));
        showHomeScreen();
    } else {
        alert('Invalid email or password.');
    }
}

function signup(email, password, displayName) {
    if (users.find(u => u.email === email)) {
        alert('User already exists with this email. Please login instead.');
        return;
    }

    if (!email || !password || !displayName) {
        alert('Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }

    const newUser = {
        id: Date.now().toString(),
        email: email,
        password: password,
        displayName: displayName || 'Student',
        streak: 0,
        coins: 100,
        level: 1,
        isAdmin: email.toLowerCase() === 'pratikpreetam1714@gmail.com'
    };

    users.push(newUser);
    currentUser = newUser;
    localStorage.setItem('studyAppUsers', JSON.stringify(users));
    localStorage.setItem('studyAppCurrentUser', JSON.stringify(newUser));
    
    alert(`Welcome ${displayName}! Account created successfully.`);
    showHomeScreen();
}

function toggleSignup() {
    const switchBtn = document.getElementById('switchBtn');
    const loginBtn = document.getElementById('loginBtn');
    const nameInput = document.getElementById('loginName');
    
    if (switchBtn.textContent.includes('Register')) {
        switchBtn.textContent = 'Already have an account? Login';
        loginBtn.textContent = 'Create Account';
        nameInput.style.display = 'block';
    } else {
        switchBtn.textContent = 'Register as Student';
        loginBtn.textContent = 'Login';
        nameInput.style.display = 'none';
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('studyAppCurrentUser');
    showLoginScreen();
}

// Screen management
function showLoginScreen() {
    document.getElementById('loginModal').style.display = 'flex';
    document.getElementById('app').innerHTML = '';
}

function showHomeScreen() {
    document.getElementById('loginModal').style.display = 'none';
    
    const subjectChapters = chapters.filter(ch => ch.subjectId === currentSubject);
    const subjectVideos = videos.filter(vid => vid.subjectId === currentSubject);
    
    const userProgressData = userProgress[currentUser.id] || {};
    const overallAccuracy = calculateOverallAccuracy(userProgressData);
    const chaptersCompleted = calculateChaptersCompleted(userProgressData);
    
    let contentHTML = '';
    
    if (currentSection === 'chapters') {
        contentHTML = `
            <div class="content-section">
                <h3>📚 Chapters (${filterChapters(subjectChapters).length})</h3>
                <div class="content-grid">
                    ${filterChapters(subjectChapters).map(chapter => `
                        <div class="content-card" onclick="showChapterNotes('${chapter.id}')">
                            <h4>${chapter.title}</h4>
                            <p>${chapter.description}</p>
                            <div class="content-meta">
                                <span>📊 ${chapter.questions} questions</span>
                                <span>⏱️ ${chapter.duration} min</span>
                                <span style="background: ${chapter.difficulty === 'beginner' ? '#4CAF50' : chapter.difficulty === 'intermediate' ? '#FF9800' : '#F44336'}; color: white;">
                                    ${chapter.difficulty}
                                </span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (currentSection === 'videos') {
        contentHTML = `
            <div class="content-section">
                <h3>🎥 Video Lessons (${filterVideos(subjectVideos).length})</h3>
                <div class="content-grid">
                    ${filterVideos(subjectVideos).map(video => `
                        <div class="content-card" onclick="playVideo('${video.id}')">
                            <h4>${video.title}</h4>
                            <p>${video.description}</p>
                            <div class="content-meta">
                                <span>⏱️ ${video.duration}</span>
                                <span>🎬 Video Lesson</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (currentSection === 'progress') {
        contentHTML = `
            <div class="progress-grid">
                <div class="progress-card">
                    <div class="progress-number">${overallAccuracy}%</div>
                    <div class="progress-label">Overall Accuracy</div>
                </div>
                <div class="progress-card">
                    <div class="progress-number">${chaptersCompleted}/${chapters.length}</div>
                    <div class="progress-label">Chapters Completed</div>
                </div>
                <div class="progress-card">
                    <div class="progress-number">${Math.round(currentUser.coins / 10)}h</div>
                    <div class="progress-label">Total Study Time</div>
                </div>
                <div class="progress-card">
                    <div class="progress-number">${currentUser.streak}</div>
                    <div class="progress-label">Current Streak</div>
                </div>
            </div>

            <div class="content-section">
                <h3>Subject-wise Performance</h3>
                <div class="content-grid">
                    ${subjects.map(subject => {
                        const subjectChapters = chapters.filter(ch => ch.subjectId === subject.id);
                        const completed = subjectChapters.filter(ch => {
                            const progress = userProgress[currentUser.id] || {};
                            return progress[ch.id] && progress[ch.id].completed;
                        }).length;
                        const percentage = subjectChapters.length > 0 ? Math.round((completed / subjectChapters.length) * 100) : 0;
                        
                        return `
                            <div class="content-card">
                                <h4>${subject.name}</h4>
                                <p>${completed}/${subjectChapters.length} chapters completed</p>
                                <div class="content-meta">
                                    <span>${percentage}% Complete</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }
    
    document.getElementById('app').innerHTML = `
        <div class="home-container">
            <div class="home-header">
                <div>
                    <h1>Welcome back${currentUser.displayName ? ', ' + currentUser.displayName : ''}! 👋</h1>
                    <p>${currentUser.email} • 🔥 ${currentUser.streak} day streak • ⭐ ${currentUser.coins} coins • Level ${currentUser.level}</p>
                </div>
                <div class="header-actions">
                    ${currentUser.isAdmin ? '<button class="admin-btn" onclick="showAdminPanel()">Admin Panel</button>' : ''}
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>

            <div class="nav-menu">
                <button class="nav-item ${currentSection === 'chapters' ? 'active' : ''}" onclick="changeSection('chapters')">📚 Chapter Practice</button>
                <button class="nav-item" onclick="showAIDoubtSolver()">🤖 AI Doubt Solver</button>
                <button class="nav-item ${currentSection === 'progress' ? 'active' : ''}" onclick="changeSection('progress')">📊 Progress Tracking</button>
                <button class="nav-item ${currentSection === 'videos' ? 'active' : ''}" onclick="changeSection('videos')">🎥 Video Lessons</button>
                <button class="nav-item" onclick="showQuizSelection()">🧠 Take Quiz</button>
                <button class="nav-item" onclick="showCertificate()">🏆 My Certificate</button>
            </div>

            <div class="selector-container">
                <p>What do you want to study today?</p>
                <div class="selector-scroll">
                    ${subjects.map(subject => `
                        <button class="selector-btn ${currentSubject === subject.id ? 'active' : ''}" 
                                onclick="changeSubject('${subject.id}')">
                            ${subject.name}
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="search-container">
                <input type="text" class="search-bar" placeholder="Search chapters, videos, or notes..." 
                       oninput="handleSearch(this.value)" id="searchInput" value="${searchQuery}">
            </div>

            <div class="subject-content">
                ${contentHTML}
            </div>

            <div class="streak-card">
                <h3>🔥 ${currentUser.streak} Day Streak! • ⭐ ${currentUser.coins} Coins</h3>
                <p>Complete today's quiz to keep your streak going and earn coins!</p>
                <button class="streak-btn" onclick="showQuizSelection()">Take Daily Quiz</button>
            </div>
        </div>
    `;
}

// Feature functions
function changeSubject(subjectId) {
    currentSubject = subjectId;
    showHomeScreen();
}

function changeSection(section) {
    currentSection = section;
    showHomeScreen();
}

function handleSearch(query) {
    searchQuery = query;
    showHomeScreen();
}

function filterChapters(chapterList) {
    if (!searchQuery) return chapterList;
    const query = searchQuery.toLowerCase();
    return chapterList.filter(chapter => 
        chapter.title.toLowerCase().includes(query) || 
        chapter.description.toLowerCase().includes(query)
    );
}

function filterVideos(videoList) {
    if (!searchQuery) return videoList;
    const query = searchQuery.toLowerCase();
    return videoList.filter(video => 
        video.title.toLowerCase().includes(query) || 
        video.description.toLowerCase().includes(query)
    );
}

function showAIDoubtSolver() {
    document.getElementById('aiModal').style.display = 'flex';
    loadAIChat();
}

function closeAIModal() {
    document.getElementById('aiModal').style.display = 'none';
}

function showQuizSelection() {
    document.getElementById('quizModal').style.display = 'flex';
    document.querySelector('.quiz-content').innerHTML = `
        <div class="quiz-selection">
            ${subjects.map(subject => `
                <div class="quiz-card" onclick="selectSubjectForQuiz('${subject.id}')">
                    <h3>${subject.name}</h3>
                    <p>Take ${subject.name} quiz</p>
                </div>
            `).join('')}
        </div>
    `;
}

function closeQuizModal() {
    document.getElementById('quizModal').style.display = 'none';
    currentQuiz = null;
    currentQuestionIndex = 0;
    userAnswers = [];
}

function selectSubjectForQuiz(subjectId) {
    const subjectChapters = chapters.filter(ch => ch.subjectId === subjectId);
    
    document.querySelector('.quiz-content').innerHTML = `
        <h3>Select Chapter for ${subjects.find(s => s.id === subjectId).name}</h3>
        <div class="quiz-selection">
            ${subjectChapters.map(chapter => `
                <div class="quiz-card" onclick="startQuiz('${chapter.id}')">
                    <h4>${chapter.title}</h4>
                    <p>${chapter.questions} questions</p>
                    <small>${chapter.difficulty}</small>
                </div>
            `).join('')}
        </div>
        <button class="streak-btn" onclick="showQuizSelection()" style="margin-top: 1rem;">Back to Subjects</button>
    `;
}

function startQuiz(chapterId) {
    const chapterQuestions = questions.filter(q => q.chapterId === chapterId);
    
    if (chapterQuestions.length === 0) {
        alert('No questions available for this chapter yet.');
        return;
    }
    
    currentQuiz = {
        chapterId: chapterId,
        questions: chapterQuestions
    };
    currentQuestionIndex = 0;
    userAnswers = [];
    
    showQuestion();
}

function showQuestion() {
    if (!currentQuiz || currentQuestionIndex >= currentQuiz.questions.length) {
        showQuizResults();
        return;
    }
    
    const question = currentQuiz.questions[currentQuestionIndex];
    
    document.querySelector('.quiz-content').innerHTML = `
        <div class="quiz-question">
            <h3>Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}</h3>
            <p>${question.question}</p>
        </div>
        <div class="quiz-options">
            ${question.options.map((option, index) => `
                <div class="quiz-option ${userAnswers[currentQuestionIndex] === index ? 'selected' : ''}" 
                     onclick="selectAnswer(${index})">
                    ${option}
                </div>
            `).join('')}
        </div>
        <div class="quiz-navigation">
            <button class="streak-btn" onclick="previousQuestion()" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
                Previous
            </button>
            <button class="streak-btn" onclick="nextQuestion()">
                ${currentQuestionIndex === currentQuiz.questions.length - 1 ? 'Finish Quiz' : 'Next'}
            </button>
        </div>
    `;
}

function selectAnswer(answerIndex) {
    userAnswers[currentQuestionIndex] = answerIndex;
    showQuestion();
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    if (!currentQuiz) return;
    
    let correctAnswers = 0;
    currentQuiz.questions.forEach((question, index) => {
        if (userAnswers[index] === question.correctAnswer) {
            correctAnswers++;
        }
    });
    
    const score = Math.round((correctAnswers / currentQuiz.questions.length) * 100);
    const badge = getBadge(score);
    
    if (!userProgress[currentUser.id]) {
        userProgress[currentUser.id] = {};
    }
    
    if (!userProgress[currentUser.id][currentQuiz.chapterId]) {
        userProgress[currentUser.id][currentQuiz.chapterId] = {
            completed: false,
            score: 0,
            attempts: 0
        };
    }
    
    userProgress[currentUser.id][currentQuiz.chapterId].attempts++;
    userProgress[currentUser.id][currentQuiz.chapterId].score = Math.max(
        userProgress[currentUser.id][currentQuiz.chapterId].score,
        score
    );
    
    if (score >= 70) {
        userProgress[currentUser.id][currentQuiz.chapterId].completed = true;
    }
    
    currentUser.coins += Math.round(score / 10);
    currentUser.streak++;
    
    localStorage.setItem('studyAppUserProgress', JSON.stringify(userProgress));
    localStorage.setItem('studyAppUsers', JSON.stringify(users));
    localStorage.setItem('studyAppCurrentUser', JSON.stringify(currentUser));
    
    document.querySelector('.quiz-content').innerHTML = `
        <div class="quiz-result">
            <div class="badge">${badge.emoji}</div>
            <h2>${badge.name} Badge!</h2>
            <p>You scored ${score}%</p>
            <p>${correctAnswers} out of ${currentQuiz.questions.length} correct</p>
            
            <div class="progress-report">
                <h3>Progress Report</h3>
                ${currentQuiz.questions.map((question, index) => {
                    const isCorrect = userAnswers[index] === question.correctAnswer;
                    return `
                        <div class="progress-item">
                            <span>Q${index + 1}: ${isCorrect ? '✅' : '❌'}</span>
                            <span>${isCorrect ? 'Correct' : 'Incorrect'}</span>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <button class="streak-btn" onclick="closeQuizModal()" style="margin-top: 2rem;">
                Close
            </button>
        </div>
    `;
}

function getBadge(score) {
    if (score >= 90) return { name: 'Platinum', emoji: '🏆' };
    if (score >= 80) return { name: 'Gold', emoji: '🥇' };
    if (score >= 70) return { name: 'Silver', emoji: '🥈' };
    return { name: 'Bronze', emoji: '🥉' };
}

function playVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (!video) return;
    
    document.getElementById('videoModal').style.display = 'flex';
    document.querySelector('.video-content').innerHTML = `
        <div class="video-player">
            <iframe width="100%" height="100%" src="${video.url}" frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
            </iframe>
        </div>
        <div style="margin-top: 1rem;">
            <h3>${video.title}</h3>
            <p>${video.description}</p>
        </div>
    `;
}

function closeVideoModal() {
    document.getElementById('videoModal').style.display = 'none';
}

// WORKING NOTES AND FILE UPLOAD SYSTEM
function showChapterNotes(chapterId) {
    const chapter = chapters.find(c => c.id === chapterId);
    const chapterNotes = notes.find(n => n.chapterId === chapterId) || { content: '', files: [] };
    
    document.getElementById('notesModal').style.display = 'flex';
    document.querySelector('.notes-content').innerHTML = `
        <h3>${chapter.title}</h3>
        <div class="notes-viewer">
            ${chapterNotes.content ? `<div style="white-space: pre-wrap; line-height: 1.6;">${chapterNotes.content}</div>` : '<p>No notes available for this chapter yet.</p>'}
            
            ${chapterNotes.files && chapterNotes.files.length > 0 ? `
                <div style="margin-top: 2rem;">
                    <h4>📎 Attached Files:</h4>
                    ${chapterNotes.files.map(file => `
                        <div class="file-item">
                            <div class="file-info">
                                <span class="file-icon">${getFileIcon(file.name)}</span>
                                <span>${file.name}</span>
                                <small style="color: #666; margin-left: 10px;">(${file.size} bytes)</small>
                            </div>
                            ${currentUser.isAdmin ? `<button class="delete-btn" onclick="deleteFile('${chapterId}', '${file.name}')">Delete</button>` : ''}
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        </div>
        
        ${currentUser.isAdmin ? `
            <div class="admin-form" style="margin-top: 2rem;">
                <h4>Add/Edit Notes (Admin Only)</h4>
                <textarea id="notesContent" placeholder="Enter notes content here... You can use markdown formatting like # Heading, **bold**, *italic*" rows="8">${chapterNotes.content || ''}</textarea>
                
                <div class="notes-actions">
                    <button class="note-action-btn pdf" onclick="showFileUpload('pdf', '${chapterId}')">
                        📕 Upload PDF
                    </button>
                    <button class="note-action-btn docs" onclick="showFileUpload('docs', '${chapterId}')">
                        📄 Upload DOCS
                    </button>
                    <button class="note-action-btn ppt" onclick="showFileUpload('ppt', '${chapterId}')">
                        📊 Upload PPT
                    </button>
                    <button class="note-action-btn text" onclick="showTextNotes('${chapterId}')">
                        📝 Write Notes
                    </button>
                </div>
                
                <div id="fileUploadArea" style="display: none;">
                    <div class="file-upload-area" 
                         ondragover="handleDragOver(event)" 
                         ondragleave="handleDragLeave(event)" 
                         ondrop="handleFileDrop(event, '${chapterId}')"
                         onclick="document.getElementById('fileInput').click()">
                        <p>📁 <strong>Drag and drop files here</strong></p>
                        <p style="margin: 10px 0; font-size: 1.2rem;">🎯 Drop PPT, PDF, DOC, or TXT files</p>
                        <p><small>or click to select files</small></p>
                        <input type="file" id="fileInput" multiple style="display: none;" 
                               accept=".pdf,.ppt,.pptx,.doc,.docx,.txt" 
                               onchange="handleFileSelect(event, '${chapterId}')">
                    </div>
                </div>
                
                <div id="filePreview" style="margin-top: 1rem;"></div>
                
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    <button class="streak-btn" onclick="saveNotes('${chapterId}')" style="flex: 1;">
                        💾 Save Notes & Files
                    </button>
                    <button class="streak-btn" onclick="clearLocalStorage()" style="background: #dc3545;">
                        🗑️ Clear All Data
                    </button>
                </div>
            </div>
        ` : ''}
        
        <button class="streak-btn" onclick="startQuiz('${chapterId}')" style="margin-top: 1rem; width: 100%; background: #28a745;">
            🧠 Take Chapter Quiz
        </button>
    `;
}

function showFileUpload(type, chapterId) {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const filePreview = document.getElementById('filePreview');
    
    fileUploadArea.style.display = 'block';
    filePreview.innerHTML = `<p>Ready to upload ${type.toUpperCase()} files for chapter ${chapterId}</p>`;
}

function showTextNotes(chapterId) {
    const notesContent = document.getElementById('notesContent');
    notesContent.focus();
    alert('Start typing your notes in the text area above!');
}

function getFileIcon(fileName) {
    const ext = fileName.toLowerCase().split('.').pop();
    const icons = {
        'pdf': '📕',
        'ppt': '📊',
        'pptx': '📊',
        'doc': '📄',
        'docx': '📄',
        'txt': '📝'
    };
    return icons[ext] || '📎';
}

function closeNotesModal() {
    document.getElementById('notesModal').style.display = 'none';
}

// DRAG AND DROP HANDLERS - WORKING PERFECTLY
function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('dragover');
}

function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('dragover');
}

function handleFileDrop(event, chapterId) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        handleFiles(files, chapterId);
    }
}

function handleFileSelect(event, chapterId) {
    const files = event.target.files;
    if (files.length > 0) {
        handleFiles(files, chapterId);
    }
}

function handleFiles(files, chapterId) {
    let noteIndex = notes.findIndex(n => n.chapterId === chapterId);
    if (noteIndex === -1) {
        notes.push({
            id: Date.now().toString(),
            chapterId: chapterId,
            content: '',
            files: []
        });
        noteIndex = notes.length - 1;
    }
    
    const filePreview = document.getElementById('filePreview');
    filePreview.innerHTML = '<h4>Selected Files:</h4>';
    
    Array.from(files).forEach(file => {
        const fileExtension = file.name.toLowerCase().split('.').pop();
        const allowedExtensions = ['pdf', 'ppt', 'pptx', 'doc', 'docx', 'txt'];
        
        if (allowedExtensions.includes(fileExtension)) {
            if (!notes[noteIndex].files) {
                notes[noteIndex].files = [];
            }
            
            // Check if file already exists
            const fileExists = notes[noteIndex].files.some(f => f.name === file.name);
            if (!fileExists) {
                const fileInfo = {
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    uploaded: new Date().toLocaleDateString(),
                    data: 'demo_file_data' // In real app, you'd store actual file data
                };
                notes[noteIndex].files.push(fileInfo);
                
                // Show file preview
                filePreview.innerHTML += `
                    <div class="file-item" style="margin: 5px 0;">
                        <div class="file-info">
                            <span class="file-icon">${getFileIcon(file.name)}</span>
                            <span>${file.name}</span>
                            <small style="color: #666;">(${Math.round(file.size/1024)} KB)</small>
                        </div>
                        <span style="color: #28a745;">✅ Ready to upload</span>
                    </div>
                `;
            } else {
                filePreview.innerHTML += `
                    <div class="file-item" style="margin: 5px 0;">
                        <div class="file-info">
                            <span class="file-icon">${getFileIcon(file.name)}</span>
                            <span>${file.name}</span>
                        </div>
                        <span style="color: #dc3545;">❌ Already exists</span>
                    </div>
                `;
            }
        } else {
            filePreview.innerHTML += `
                <div class="file-item" style="margin: 5px 0;">
                    <div class="file-info">
                        <span>❌ ${file.name}</span>
                    </div>
                    <span style="color: #dc3545;">Unsupported file type</span>
                </div>
            `;
        }
    });
    
    // Show success message
    setTimeout(() => {
        alert('Files added successfully! Click "Save Notes & Files" to confirm.');
    }, 500);
}

function deleteFile(chapterId, fileName) {
    const noteIndex = notes.findIndex(n => n.chapterId === chapterId);
    if (noteIndex === -1) return;
    
    notes[noteIndex].files = notes[noteIndex].files.filter(f => f.name !== fileName);
    localStorage.setItem('studyAppNotes', JSON.stringify(notes));
    showChapterNotes(chapterId);
    alert('File deleted successfully!');
}

function saveNotes(chapterId) {
    const content = document.getElementById('notesContent').value;
    let noteIndex = notes.findIndex(n => n.chapterId === chapterId);
    
    if (noteIndex === -1) {
        notes.push({
            id: Date.now().toString(),
            chapterId: chapterId,
            content: content,
            files: []
        });
    } else {
        notes[noteIndex].content = content;
    }
    
    localStorage.setItem('studyAppNotes', JSON.stringify(notes));
    alert('✅ Notes and files saved successfully!');
    showChapterNotes(chapterId);
}

function clearLocalStorage() {
    if (confirm('⚠️ Are you sure you want to clear ALL data? This will reset the entire app to its initial state and you will lose all your progress.')) {
        localStorage.clear();
        alert('🗑️ All data cleared! The app will now reload.');
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

function showCertificate() {
    const overallAccuracy = calculateOverallAccuracy(userProgress[currentUser.id] || {});
    const chaptersCompleted = calculateChaptersCompleted(userProgress[currentUser.id] || {});
    const totalChapters = chapters.length;
    
    let certificateLevel = 'Student';
    let badge = '📜';
    let title = currentUser.displayName;
    
    if (chaptersCompleted === totalChapters && overallAccuracy >= 90) {
        certificateLevel = 'Dr. CataCuti Platinum';
        badge = '🏆';
    } else if (chaptersCompleted >= totalChapters * 0.8 && overallAccuracy >= 80) {
        certificateLevel = 'Mr. CataCuti Gold';
        badge = '🥇';
    } else if (chaptersCompleted >= totalChapters * 0.6 && overallAccuracy >= 70) {
        certificateLevel = 'Mr. CataCuti Silver';
        badge = '🥈';
    } else if (chaptersCompleted >= totalChapters * 0.4 && overallAccuracy >= 60) {
        certificateLevel = 'Mr. CataCuti Bronze';
        badge = '🥉';
    }
    
    document.getElementById('certificateModal').style.display = 'flex';
    document.querySelector('.certificate-content').innerHTML = `
        <div class="certificate">
            <h1>CERTIFICATE OF ACHIEVEMENT</h1>
            <h2>This is to certify that</h2>
            <h3>${title}</h3>
            <h2>has successfully completed the</h2>
            <h3>${certificateLevel} Program</h3>
            <div class="certificate-badge">${badge}</div>
            <p>With an overall accuracy of ${overallAccuracy}%</p>
            <p>Completed ${chaptersCompleted} out of ${totalChapters} chapters</p>
            <p style="margin-top: 2rem;">Date: ${new Date().toLocaleDateString()}</p>
        </div>
    `;
}

function closeCertificateModal() {
    document.getElementById('certificateModal').style.display = 'none';
}

// Progress calculation functions
function calculateOverallAccuracy(progress) {
    const chaptersWithProgress = Object.values(progress).filter(p => p.score > 0);
    if (chaptersWithProgress.length === 0) return 0;
    
    const totalScore = chaptersWithProgress.reduce((sum, p) => sum + p.score, 0);
    return Math.round(totalScore / chaptersWithProgress.length);
}

function calculateChaptersCompleted(progress) {
    return Object.values(progress).filter(p => p.completed).length;
}

function loadAIChat() {
    document.querySelector('.ai-content').innerHTML = `
        <div class="ai-chat">
            <div class="chat-messages" id="chatMessages">
                ${chatMessages.length === 0 ? `
                    <div class="message ai">
                        <strong>AI Tutor:</strong> Hello! I'm here to help with your studies. Ask me any question about your subjects! 🤖
                    </div>
                ` : chatMessages.map(msg => `
                    <div class="message ${msg.type}">
                        <strong>${msg.type === 'user' ? 'You' : 'AI Tutor'}:</strong> ${msg.content}
                    </div>
                `).join('')}
            </div>
            <div class="chat-input">
                <input type="text" id="aiQuestion" placeholder="Ask your doubt here..." onkeypress="if(event.key=='Enter') sendAIQuestion()">
                <button onclick="sendAIQuestion()">Send</button>
            </div>
        </div>
    `;
}

function sendAIQuestion() {
    const questionInput = document.getElementById('aiQuestion');
    const question = questionInput.value.trim();
    
    if (!question) return;
    
    chatMessages.push({ type: 'user', content: question });
    
    let response = generateAIResponse(question);
    
    setTimeout(() => {
        chatMessages.push({ 
            type: 'ai', 
            content: response
        });
        loadAIChat();
        questionInput.value = '';
    }, 1000);
    
    loadAIChat();
    questionInput.value = '';
}

function generateAIResponse(question) {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('algebra') || lowerQuestion.includes('equation')) {
        return "Algebra is about finding unknown values. For equations, remember to perform the same operation on both sides to maintain balance. Would you like me to explain a specific algebraic concept?";
    }
    
    if (lowerQuestion.includes('trigonometry') || lowerQuestion.includes('triangle')) {
        return "Trigonometry deals with relationships between angles and sides of triangles. The main functions are sine, cosine, and tangent. SOH-CAH-TOA is a helpful mnemonic: Sine=Opposite/Hypotenuse, Cosine=Adjacent/Hypotenuse, Tangent=Opposite/Adjacent.";
    }
    
    return "That's an interesting question! To help you better, could you specify which subject this relates to? I can provide detailed explanations for Math, Science, English, Hindi, Social Studies, Sanskrit, and other subjects.";
}

// Admin functions
function showAdminPanel() {
    document.getElementById('adminModal').style.display = 'flex';
    loadAdminContent('chapters');
}

function closeAdminPanel() {
    document.getElementById('adminModal').style.display = 'none';
}

function loadAdminContent(tab) {
    const adminContent = document.querySelector('.admin-content');
    
    if (tab === 'chapters') {
        adminContent.innerHTML = `
            <div class="admin-tabs">
                <button class="admin-tab active" onclick="loadAdminContent('chapters')">Chapters</button>
                <button class="admin-tab" onclick="loadAdminContent('videos')">Videos</button>
                <button class="admin-tab" onclick="loadAdminContent('subjects')">Subjects</button>
                <button class="admin-tab" onclick="loadAdminContent('quiz')">Add Quiz</button>
                <button class="admin-tab" onclick="loadAdminContent('notes')">Notes</button>
            </div>
            
            <button class="add-btn" onclick="showAddChapterForm()">Add New Chapter</button>
            
            <div id="addChapterForm" class="admin-form" style="display: none;">
                <input type="text" id="chapterTitle" placeholder="Chapter Title">
                <textarea id="chapterDesc" placeholder="Description"></textarea>
                <select id="chapterSubject">
                    <option value="">Select Subject</option>
                    ${subjects.map(sub => `<option value="${sub.id}">${sub.name}</option>`).join('')}
                </select>
                <select id="chapterDifficulty">
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
                <input type="number" id="chapterQuestions" placeholder="Number of Questions">
                <input type="number" id="chapterDuration" placeholder="Duration (minutes)">
                <button onclick="addChapter()">Add Chapter</button>
            </div>
            
            <div class="content-list">
                ${chapters.map(chapter => {
                    const subject = subjects.find(s => s.id === chapter.subjectId);
                    return `
                        <div class="content-item">
                            <div>
                                <strong>${chapter.title}</strong>
                                <p>${chapter.description} (${subject?.name})</p>
                                <small>${chapter.questions} questions • ${chapter.duration} min • ${chapter.difficulty}</small>
                            </div>
                            <button class="delete-btn" onclick="deleteChapter('${chapter.id}')">Delete</button>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } else if (tab === 'videos') {
        adminContent.innerHTML = `
            <div class="admin-tabs">
                <button class="admin-tab" onclick="loadAdminContent('chapters')">Chapters</button>
                <button class="admin-tab active" onclick="loadAdminContent('videos')">Videos</button>
                <button class="admin-tab" onclick="loadAdminContent('subjects')">Subjects</button>
                <button class="admin-tab" onclick="loadAdminContent('quiz')">Add Quiz</button>
                <button class="admin-tab" onclick="loadAdminContent('notes')">Notes</button>
            </div>
            
            <button class="add-btn" onclick="showAddVideoForm()">Add New Video</button>
            
            <div id="addVideoForm" class="admin-form" style="display: none;">
                <input type="text" id="videoTitle" placeholder="Video Title">
                <textarea id="videoDesc" placeholder="Description"></textarea>
                <select id="videoSubject">
                    <option value="">Select Subject</option>
                    ${subjects.map(sub => `<option value="${sub.id}">${sub.name}</option>`).join('')}
                </select>
                
                <div class="file-upload-area" id="videoUploadArea"
                     ondragover="handleVideoDragOver(event)"
                     ondragleave="handleVideoDragLeave(event)"
                     ondrop="handleVideoDrop(event)"
                     onclick="document.getElementById('videoFileInput').click()">
                    <p>🎥 <strong>Drag and drop video files here</strong></p>
                    <p style="margin: 10px 0; font-size: 1.2rem;">🎯 Drop MP4, WebM files or paste YouTube URL below</p>
                    <p><small>or click to select video files</small></p>
                    <input type="file" id="videoFileInput" style="display: none;" accept="video/*" onchange="handleVideoFileSelect(event)">
                </div>
                
                <input type="text" id="videoUrl" placeholder="Or paste YouTube Embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID)">
                <input type="text" id="videoDuration" placeholder="Duration (e.g., 15:30)">
                <button onclick="addVideo()">Add Video</button>
            </div>
            
            <div class="content-list">
                ${videos.map(video => {
                    const subject = subjects.find(s => s.id === video.subjectId);
                    return `
                        <div class="content-item">
                            <div>
                                <strong>${video.title}</strong>
                                <p>${video.description} (${subject?.name})</p>
                                <small>${video.duration}</small>
                            </div>
                            <button class="delete-btn" onclick="deleteVideo('${video.id}')">Delete</button>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } else if (tab === 'subjects') {
        adminContent.innerHTML = `
            <div class="admin-tabs">
                <button class="admin-tab" onclick="loadAdminContent('chapters')">Chapters</button>
                <button class="admin-tab" onclick="loadAdminContent('videos')">Videos</button>
                <button class="admin-tab active" onclick="loadAdminContent('subjects')">Subjects</button>
                <button class="admin-tab" onclick="loadAdminContent('quiz')">Add Quiz</button>
                <button class="admin-tab" onclick="loadAdminContent('notes')">Notes</button>
            </div>
            
            <button class="add-btn" onclick="showAddSubjectForm()">Add New Subject</button>
            
            <div id="addSubjectForm" class="admin-form" style="display: none;">
                <input type="text" id="subjectName" placeholder="Subject Name">
                <textarea id="subjectDesc" placeholder="Description"></textarea>
                <input type="color" id="subjectColor" value="#4361ee">
                <button onclick="addSubject()">Add Subject</button>
            </div>
            
            <div class="content-list">
                ${subjects.map(subject => `
                    <div class="content-item">
                        <div>
                            <strong style="color: ${subject.color}">${subject.name}</strong>
                            <p>${subject.description}</p>
                            <small>Chapters: ${chapters.filter(ch => ch.subjectId === subject.id).length} | 
                                   Videos: ${videos.filter(vid => vid.subjectId === subject.id).length}</small>
                        </div>
                        ${!['math', 'science', 'english'].includes(subject.id) ? 
                            `<button class="delete-btn" onclick="deleteSubject('${subject.id}')">Delete</button>` : 
                            '<span style="color: #666; font-size: 0.8rem;">Default</span>'
                        }
                    </div>
                `).join('')}
            </div>
        `;
    } else if (tab === 'quiz') {
        adminContent.innerHTML = `
            <div class="admin-tabs">
                <button class="admin-tab" onclick="loadAdminContent('chapters')">Chapters</button>
                <button class="admin-tab" onclick="loadAdminContent('videos')">Videos</button>
                <button class="admin-tab" onclick="loadAdminContent('subjects')">Subjects</button>
                <button class="admin-tab active" onclick="loadAdminContent('quiz')">Add Quiz</button>
                <button class="admin-tab" onclick="loadAdminContent('notes')">Notes</button>
            </div>
            
            <button class="add-btn" onclick="showAddQuizForm()">Add New Quiz Question</button>
            
            <div id="addQuizForm" class="admin-form" style="display: none;">
                <select id="quizChapter">
                    <option value="">Select Chapter</option>
                    ${chapters.map(ch => `<option value="${ch.id}">${ch.title} (${subjects.find(s => s.id === ch.subjectId)?.name})</option>`).join('')}
                </select>
                <textarea id="quizQuestion" placeholder="Question"></textarea>
                <input type="text" id="quizOption1" placeholder="Option 1">
                <input type="text" id="quizOption2" placeholder="Option 2">
                <input type="text" id="quizOption3" placeholder="Option 3">
                <input type="text" id="quizOption4" placeholder="Option 4">
                <select id="quizCorrectOption">
                    <option value="0">Option 1</option>
                    <option value="1">Option 2</option>
                    <option value="2">Option 3</option>
                    <option value="3">Option 4</option>
                </select>
                <textarea id="quizExplanation" placeholder="Explanation"></textarea>
                <button onclick="addQuizQuestion()">Add Question</button>
            </div>
            
            <div class="content-list">
                ${questions.map(question => {
                    const chapter = chapters.find(c => c.id === question.chapterId);
                    const subject = subjects.find(s => s.id === chapter?.subjectId);
                    return `
                        <div class="content-item">
                            <div>
                                <strong>${question.question}</strong>
                                <p>${chapter?.title} (${subject?.name})</p>
                                <small>Correct: ${question.options[question.correctAnswer]}</small>
                            </div>
                            <button class="delete-btn" onclick="deleteQuizQuestion('${question.id}')">Delete</button>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } else if (tab === 'notes') {
        adminContent.innerHTML = `
            <div class="admin-tabs">
                <button class="admin-tab" onclick="loadAdminContent('chapters')">Chapters</button>
                <button class="admin-tab" onclick="loadAdminContent('videos')">Videos</button>
                <button class="admin-tab" onclick="loadAdminContent('subjects')">Subjects</button>
                <button class="admin-tab" onclick="loadAdminContent('quiz')">Add Quiz</button>
                <button class="admin-tab active" onclick="loadAdminContent('notes')">Notes</button>
            </div>
            
            <div class="notes-actions">
                <button class="note-action-btn pdf" onclick="showAdminFileUpload('pdf')">
                    📕 Upload PDF
                </button>
                <button class="note-action-btn docs" onclick="showAdminFileUpload('docs')">
                    📄 Upload DOCS
                </button>
                <button class="note-action-btn ppt" onclick="showAdminFileUpload('ppt')">
                    📊 Upload PPT
                </button>
                <button class="note-action-btn text" onclick="showAdminTextNotes()">
                    📝 Write Notes
                </button>
            </div>
            
            <div id="adminFileUploadArea" class="admin-form" style="display: none;">
                <h4>Upload Files for Chapter</h4>
                <select id="adminChapterSelect">
                    <option value="">Select Chapter</option>
                    ${chapters.map(ch => `<option value="${ch.id}">${ch.title} (${subjects.find(s => s.id === ch.subjectId)?.name})</option>`).join('')}
                </select>
                
                <div class="file-upload-area" 
                     ondragover="handleDragOver(event)" 
                     ondragleave="handleDragLeave(event)" 
                     ondrop="handleAdminFileDrop(event)"
                     onclick="document.getElementById('adminFileInput').click()">
                    <p>📁 <strong>Drag and drop files here</strong></p>
                    <p style="margin: 10px 0; font-size: 1.2rem;">🎯 Drop PPT, PDF, DOC, or TXT files</p>
                    <p><small>or click to select files</small></p>
                    <input type="file" id="adminFileInput" multiple style="display: none;" 
                           accept=".pdf,.ppt,.pptx,.doc,.docx,.txt" 
                           onchange="handleAdminFileSelect(event)">
                </div>
                
                <div id="adminFilePreview" style="margin-top: 1rem;"></div>
                
                <button class="streak-btn" onclick="saveAdminFiles()">
                    💾 Save Files to Chapter
                </button>
            </div>
            
            <div class="content-list">
                ${notes.map(note => {
                    const chapter = chapters.find(c => c.id === note.chapterId);
                    const subject = subjects.find(s => s.id === chapter?.subjectId);
                    return `
                        <div class="content-item">
                            <div>
                                <strong>${chapter?.title}</strong>
                                <p>${subject?.name}</p>
                                <small>${note.content.substring(0, 100)}...</small>
                                ${note.files && note.files.length > 0 ? `<br><small>📎 ${note.files.length} files attached</small>` : ''}
                            </div>
                            <button class="delete-btn" onclick="deleteNotes('${note.id}')">Delete</button>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
}

function showAdminFileUpload(type) {
    const adminFileUploadArea = document.getElementById('adminFileUploadArea');
    const adminFilePreview = document.getElementById('adminFilePreview');
    
    adminFileUploadArea.style.display = 'block';
    adminFilePreview.innerHTML = `<p>Ready to upload ${type.toUpperCase()} files</p>`;
}

function showAdminTextNotes() {
    alert('To write text notes, please go to the specific chapter notes by clicking on a chapter from the home screen.');
}

function handleAdminFileDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        handleAdminFiles(files);
    }
}

function handleAdminFileSelect(event) {
    const files = event.target.files;
    if (files.length > 0) {
        handleAdminFiles(files);
    }
}

function handleAdminFiles(files) {
    const adminFilePreview = document.getElementById('adminFilePreview');
    adminFilePreview.innerHTML = '<h4>Selected Files:</h4>';
    
    Array.from(files).forEach(file => {
        const fileExtension = file.name.toLowerCase().split('.').pop();
        const allowedExtensions = ['pdf', 'ppt', 'pptx', 'doc', 'docx', 'txt'];
        
        if (allowedExtensions.includes(fileExtension)) {
            adminFilePreview.innerHTML += `
                <div class="file-item" style="margin: 5px 0;">
                    <div class="file-info">
                        <span class="file-icon">${getFileIcon(file.name)}</span>
                        <span>${file.name}</span>
                        <small style="color: #666;">(${Math.round(file.size/1024)} KB)</small>
                    </div>
                    <span style="color: #28a745;">✅ Ready to upload</span>
                </div>
            `;
        } else {
            adminFilePreview.innerHTML += `
                <div class="file-item" style="margin: 5px 0;">
                    <div class="file-info">
                        <span>❌ ${file.name}</span>
                    </div>
                    <span style="color: #dc3545;">Unsupported file type</span>
                </div>
            `;
        }
    });
}

function saveAdminFiles() {
    const chapterId = document.getElementById('adminChapterSelect').value;
    if (!chapterId) {
        alert('Please select a chapter first.');
        return;
    }
    
    alert('Files would be saved to chapter ' + chapterId + ' in a real application. In this demo, files are saved when you use the file upload in chapter notes.');
}

// Video drag and drop handlers
function handleVideoDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.add('dragover');
}

function handleVideoDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('dragover');
}

function handleVideoDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('video/')) {
            document.getElementById('videoUrl').value = `📹 ${file.name} (Local file)`;
            alert(`Video file "${file.name}" selected! In a real application, this would be uploaded to a server.`);
        } else {
            alert('Please select a video file (MP4, WebM, etc.)');
        }
    }
}

function handleVideoFileSelect(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
        document.getElementById('videoUrl').value = `📹 ${file.name} (Local file)`;
        alert(`Video file "${file.name}" selected! In a real application, this would be uploaded to a server.`);
    } else {
        alert('Please select a video file (MP4, WebM, etc.)');
    }
}

function showAddChapterForm() {
    document.getElementById('addChapterForm').style.display = 'flex';
}

function showAddVideoForm() {
    document.getElementById('addVideoForm').style.display = 'flex';
}

function showAddSubjectForm() {
    document.getElementById('addSubjectForm').style.display = 'flex';
}

function showAddQuizForm() {
    document.getElementById('addQuizForm').style.display = 'flex';
}

function addChapter() {
    const title = document.getElementById('chapterTitle').value;
    const description = document.getElementById('chapterDesc').value;
    const subjectId = document.getElementById('chapterSubject').value;
    const difficulty = document.getElementById('chapterDifficulty').value;
    const questionsCount = document.getElementById('chapterQuestions').value;
    const duration = document.getElementById('chapterDuration').value;
    
    if (!title || !description || !subjectId) {
        alert('Please fill all required fields');
        return;
    }
    
    const newChapter = {
        id: Date.now().toString(),
        title,
        description,
        subjectId,
        difficulty,
        questions: parseInt(questionsCount) || 0,
        duration: parseInt(duration) || 0
    };
    
    chapters.push(newChapter);
    localStorage.setItem('studyAppChapters', JSON.stringify(chapters));
    loadAdminContent('chapters');
    showHomeScreen();
    alert('Chapter added successfully!');
}

function addVideo() {
    const title = document.getElementById('videoTitle').value;
    const description = document.getElementById('videoDesc').value;
    const subjectId = document.getElementById('videoSubject').value;
    const url = document.getElementById('videoUrl').value;
    const duration = document.getElementById('videoDuration').value;
    
    if (!title || !description || !subjectId || !url) {
        alert('Please fill all required fields');
        return;
    }
    
    const newVideo = {
        id: Date.now().toString(),
        title,
        description,
        subjectId,
        url: url.includes('youtube.com/embed/') ? url : 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration
    };
    
    videos.push(newVideo);
    localStorage.setItem('studyAppVideos', JSON.stringify(videos));
    loadAdminContent('videos');
    showHomeScreen();
    alert('Video added successfully!');
}

function addSubject() {
    const name = document.getElementById('subjectName').value;
    const description = document.getElementById('subjectDesc').value;
    const color = document.getElementById('subjectColor').value;
    
    if (!name || !description) {
        alert('Please fill all required fields');
        return;
    }
    
    const newSubject = {
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        description,
        color
    };
    
    subjects.push(newSubject);
    localStorage.setItem('studyAppSubjects', JSON.stringify(subjects));
    loadAdminContent('subjects');
    showHomeScreen();
    alert('Subject added successfully!');
}

function addQuizQuestion() {
    const chapterId = document.getElementById('quizChapter').value;
    const questionText = document.getElementById('quizQuestion').value;
    const option1 = document.getElementById('quizOption1').value;
    const option2 = document.getElementById('quizOption2').value;
    const option3 = document.getElementById('quizOption3').value;
    const option4 = document.getElementById('quizOption4').value;
    const correctOption = parseInt(document.getElementById('quizCorrectOption').value);
    const explanation = document.getElementById('quizExplanation').value;
    
    if (!chapterId || !questionText || !option1 || !option2 || !option3 || !option4) {
        alert('Please fill all required fields');
        return;
    }
    
    const newQuestion = {
        id: Date.now().toString(),
        chapterId,
        question: questionText,
        options: [option1, option2, option3, option4],
        correctAnswer: correctOption,
        explanation
    };
    
    questions.push(newQuestion);
    localStorage.setItem('studyAppQuestions', JSON.stringify(questions));
    loadAdminContent('quiz');
    alert('Quiz question added successfully!');
}

function deleteChapter(chapterId) {
    if (confirm('Are you sure you want to delete this chapter?')) {
        chapters = chapters.filter(ch => ch.id !== chapterId);
        localStorage.setItem('studyAppChapters', JSON.stringify(chapters));
        loadAdminContent('chapters');
        showHomeScreen();
    }
}

function deleteVideo(videoId) {
    if (confirm('Are you sure you want to delete this video?')) {
        videos = videos.filter(vid => vid.id !== videoId);
        localStorage.setItem('studyAppVideos', JSON.stringify(videos));
        loadAdminContent('videos');
        showHomeScreen();
    }
}

function deleteSubject(subjectId) {
    if (confirm('Are you sure you want to delete this subject? All chapters and videos in this subject will also be deleted.')) {
        subjects = subjects.filter(s => s.id !== subjectId);
        chapters = chapters.filter(ch => ch.subjectId !== subjectId);
        videos = videos.filter(vid => vid.subjectId !== subjectId);
        localStorage.setItem('studyAppSubjects', JSON.stringify(subjects));
        localStorage.setItem('studyAppChapters', JSON.stringify(chapters));
        localStorage.setItem('studyAppVideos', JSON.stringify(videos));
        loadAdminContent('subjects');
        showHomeScreen();
    }
}

function deleteQuizQuestion(questionId) {
    if (confirm('Are you sure you want to delete this question?')) {
        questions = questions.filter(q => q.id !== questionId);
        localStorage.setItem('studyAppQuestions', JSON.stringify(questions));
        loadAdminContent('quiz');
    }
}

function deleteNotes(notesId) {
    if (confirm('Are you sure you want to delete these notes?')) {
        notes = notes.filter(n => n.id !== notesId);
        localStorage.setItem('studyAppNotes', JSON.stringify(notes));
        loadAdminContent('notes');
    }
}

// Initialize app
function initApp() {
    initializeData();
    
    const savedUser = localStorage.getItem('studyAppCurrentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showHomeScreen();
    } else {
        showLoginScreen();
    }
}

// Start the app when page loads
window.onload = initApp;