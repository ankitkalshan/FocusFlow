
        // --- 1. TASK & DASHBOARD LOGIC (Original + Minor Tweaks) ---
        let tasks = [
            { id: 1, title: "Read Documentation", duration: 30, energy: 2, type: 'daily', alarm: '' },
            { id: 2, title: "Pay Electricity Bill", duration: 10, energy: 1, type: 'monthly', alarm: '' },
            { id: 3, title: "Call Mom", duration: 15, energy: 1, type: 'daily', alarm: '18:00' },
        ];

        function renderDashboard() {
            const timeFilter = parseInt(document.getElementById('time-slider').value);
            const energyFilter = parseInt(document.getElementById('energy-slider').value);
            const filtered = tasks.filter(t => t.duration <= timeFilter && t.energy <= energyFilter);
            
            const makeHTML = (arr) => arr.map(task => `
                <div class="task-card bg-white/90 p-4 rounded-xl border border-white shadow-sm flex flex-col justify-between hover:border-indigo-200 transition-colors">
                    <div class="flex justify-between items-center mb-2">
                        <span class="px-2 py-1 text-[10px] font-bold rounded bg-slate-100 text-slate-600 shadow-inner">⚡ Lvl ${task.energy}</span>
                        <span class="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded shadow-inner">⏱️ ${task.duration}m</span>
                    </div>
                    <h4 class="text-sm font-bold text-slate-800">${task.title}</h4>
                    ${task.alarm ? `<span class="mt-2 text-[10px] text-rose-500 font-bold bg-rose-50 p-1 rounded inline-block w-max border border-rose-100">⏰ ${task.alarm}</span>` : ''}
                </div>
            `).join('');

            document.getElementById('daily-container').innerHTML = makeHTML(filtered.filter(t => t.type === 'daily'));
            document.getElementById('monthly-container').innerHTML = makeHTML(filtered.filter(t => t.type === 'monthly'));
        }

        document.getElementById('task-form').addEventListener('submit', (e) => {
            e.preventDefault();
            tasks.unshift({
                id: Date.now(),
                title: document.getElementById('task-title').value,
                duration: parseInt(document.getElementById('task-duration').value),
                energy: parseInt(document.getElementById('task-energy').value),
                type: document.getElementById('task-type').value,
                alarm: document.getElementById('task-alarm').value
            });
            e.target.reset();
            renderDashboard();
        });

        document.getElementById('algo-btn').addEventListener('click', () => {
            const maxT = parseInt(document.getElementById('time-slider').value);
            const maxE = parseInt(document.getElementById('energy-slider').value);
            let valid = tasks.filter(t => t.energy <= maxE).sort((a, b) => b.duration - a.duration);
            let timeUsed = 0, combo = [];
            for (let t of valid) {
                if (timeUsed + t.duration <= maxT) { combo.push(t); timeUsed += t.duration; }
            }
            const list = document.getElementById('combo-list');
            if(combo.length > 0) {
                list.innerHTML = combo.map(t => `<div class="text-[11px] font-bold bg-indigo-100 text-indigo-800 p-2 rounded mb-1 border border-indigo-200 animate-pop">✅ ${t.title} (${t.duration}m)</div>`).join('');
            } else {
                list.innerHTML = `<div class="text-xs text-rose-500 font-bold animate-shake">No tasks fit this criteria! 😭</div>`;
            }
        });

        document.getElementById('time-slider').addEventListener('input', (e) => { document.getElementById('time-val').textContent = e.target.value + 'm'; renderDashboard(); });
        document.getElementById('energy-slider').addEventListener('input', (e) => { 
            const labels = ["Chill 😌", "Normal 🤔", "Sweat 🥵"];
            document.getElementById('energy-val').textContent = labels[e.target.value - 1]; 
            renderDashboard(); 
        });

        // --- 2. SPECIAL DAYS LOGIC ---
        let specialEvents = [
            { name: "Wife's B-Day 👩‍❤️‍👨", date: "2026-10-15" }
        ];

        function renderSpecialDays() {
            const list = document.getElementById('special-days-list');
            list.innerHTML = specialEvents.map(ev => {
                const d = new Date(ev.date);
                const dateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
                return `
                <li class="flex justify-between items-center bg-white p-2.5 rounded-lg shadow-sm border border-pink-50 hover:-translate-y-0.5 transition">
                    <span class="truncate pr-2">${ev.name}</span> 
                    <span class="text-[10px] bg-pink-100 text-pink-700 px-2 py-1 rounded font-bold whitespace-nowrap">${dateStr}</span>
                </li>`;
            }).join('');
        }

        const btnShowForm = document.getElementById('show-event-form-btn');
        const formEvent = document.getElementById('add-event-form');
        const btnCancelEvent = document.getElementById('cancel-event-btn');

        btnShowForm.addEventListener('click', () => {
            btnShowForm.classList.add('hidden');
            formEvent.classList.remove('hidden');
            formEvent.classList.add('flex');
        });

        btnCancelEvent.addEventListener('click', () => {
            formEvent.reset();
            formEvent.classList.add('hidden');
            formEvent.classList.remove('flex');
            btnShowForm.classList.remove('hidden');
        });

        formEvent.addEventListener('submit', (e) => {
            e.preventDefault();
            specialEvents.push({
                name: document.getElementById('event-name').value,
                date: document.getElementById('event-date').value
            });
            renderSpecialDays();
            btnCancelEvent.click();
        });

        // --- 3. GAMES LOGIC ---
        
        // 🎮 Game 1: Tic Tac Toe
        let turn = "X";
        function play(cell) {
            if(cell.innerText === "") {
                cell.innerText = turn;
                cell.style.color = turn === "X" ? "#4f46e5" : "#e11d48";
                cell.classList.add('animate-pop');
                setTimeout(() => cell.classList.remove('animate-pop'), 300);
                turn = turn === "X" ? "O" : "X";
            }
        }
        function resetGame() {
            document.querySelectorAll('.tic-tac-cell').forEach(c => { c.innerText = ""; c.className = "tic-tac-cell"; });
            turn = "X";
        }

        // 🎯 Game 2: Zen Pop
        let zenScore = 0;
        let zenHighScore = localStorage.getItem('zenHighScore') || 0;
        let dotTimer;
        let currentSpeed = 1500;
        document.getElementById('high-score').innerText = zenHighScore;

        function gameOver() {
            const area = document.getElementById('game-area');
            const msg = document.getElementById('zen-start-msg');
            area.classList.add('bg-rose-200');
            setTimeout(() => area.classList.remove('bg-rose-200'), 300);
            if (zenScore > zenHighScore) {
                zenHighScore = zenScore;
                localStorage.setItem('zenHighScore', zenHighScore);
                document.getElementById('high-score').innerText = zenHighScore;
            }
            zenScore = 0;
            currentSpeed = 1500;
            document.getElementById('dot-score').innerText = zenScore;
            msg.style.display = 'flex';
            clearTimeout(dotTimer);
            moveZenDot(false);
        }

        function moveZenDot(scored = true, event = null) {
            if (event) event.stopPropagation();
            const dot = document.getElementById('zen-dot');
            const area = document.getElementById('game-area');
            const msg = document.getElementById('zen-start-msg');
            
            const maxX = area.clientWidth - 32;
            const maxY = area.clientHeight - 32;
            dot.style.left = Math.floor(Math.random() * maxX) + 'px';
            dot.style.top = Math.floor(Math.random() * maxY) + 'px';

            if (scored) {
                if (zenScore === 0) msg.style.display = 'none';
                zenScore++;
                document.getElementById('dot-score').innerText = zenScore;
                currentSpeed = Math.max(400, 1500 - (zenScore * 50));
                clearTimeout(dotTimer);
                dotTimer = setTimeout(() => { gameOver(); }, currentSpeed);
            }
        }
        document.getElementById('game-area').addEventListener('click', (e) => {
            if (e.target.id !== 'zen-dot' && zenScore > 0) gameOver();
        });

        // 🤖 Game 3: Rock Paper Scissors
        function playRPS(userChoice) {
            const choices = ['✊', '✋', '✌️'];
            const botChoice = choices[Math.floor(Math.random() * choices.length)];
            const rpsBox = document.getElementById('rps-result');
            let result = "Tie! 😐";
            let colorClass = "text-slate-600 bg-slate-50";
            
            if (
                (userChoice === '✊' && botChoice === '✌️') ||
                (userChoice === '✋' && botChoice === '✊') ||
                (userChoice === '✌️' && botChoice === '✋')
            ) { 
                result = "You Win! 🎉"; 
                colorClass = "text-emerald-600 bg-emerald-100";
            } else if (userChoice !== botChoice) { 
                result = "Bot Wins! 😭"; 
                colorClass = "text-rose-600 bg-rose-100";
            }
            
            rpsBox.className = `text-[11px] font-bold mt-2 h-12 flex flex-col items-center justify-center w-full rounded-lg border border-white/50 transition-colors animate-pop ${colorClass}`;
            rpsBox.innerHTML = `
                <span>You: ${userChoice} &nbsp;|&nbsp; Bot: ${botChoice}</span>
                <span class="font-black mt-0.5">${result}</span>
            `;
        }

        // ⚡ Game 4: Reflex Tester
        let reactionState = 'waiting'; 
        let reactionStart = 0;
        let reactionTimeout;
        let bestReaction = localStorage.getItem('bestReaction') || Infinity;
        
        if(bestReaction !== Infinity && bestReaction !== "Infinity") {
            document.getElementById('reaction-best').innerText = bestReaction;
        }

        function clickReaction() {
            const box = document.getElementById('reaction-box');
            if(reactionState === 'waiting') {
                box.innerText = 'Wait for Green...';
                box.className = 'w-full h-[100px] bg-rose-500 rounded-xl cursor-pointer flex items-center justify-center text-white font-bold text-xs shadow-inner select-none';
                reactionState = 'ready';
                
                const randomWait = Math.floor(Math.random() * 2500) + 1500;
                reactionTimeout = setTimeout(() => {
                    box.className = 'w-full h-[100px] bg-emerald-500 rounded-xl cursor-pointer flex items-center justify-center text-white font-black text-xl shadow-inner select-none shadow-emerald-400/50';
                    box.innerText = 'CLICK!';
                    reactionState = 'playing';
                    reactionStart = Date.now();
                }, randomWait);

            } else if (reactionState === 'ready') {
                clearTimeout(reactionTimeout);
                box.innerText = 'Too early! Try again.';
                box.className = 'w-full h-[100px] bg-slate-400 rounded-xl cursor-pointer flex items-center justify-center text-white font-bold text-xs shadow-inner select-none animate-shake';
                reactionState = 'waiting';

            } else if (reactionState === 'playing') {
                const reactionTime = Date.now() - reactionStart;
                box.innerText = `${reactionTime} ms! Click to restart.`;
                box.className = 'w-full h-[100px] bg-indigo-500 rounded-xl cursor-pointer flex items-center justify-center text-white font-bold text-xs shadow-inner select-none animate-pop';
                reactionState = 'waiting';
                
                if(reactionTime < bestReaction) {
                    bestReaction = reactionTime;
                    localStorage.setItem('bestReaction', bestReaction);
                    document.getElementById('reaction-best').innerText = bestReaction;
                }
            }
        }

        // 🔨 NEW Game 5: Whack-a-Bot
        const whackBoard = document.getElementById('whack-board');
        let whackScore = 0;
        let whackActive = false;
        let whackTimer;
        
        // Build 9 cells
        for(let i=0; i<9; i++) {
            whackBoard.innerHTML += `<div class="h-[40px] bg-white rounded-lg flex items-center justify-center overflow-hidden cursor-pointer" onclick="whack(${i})"><img id="mole-${i}" src="https://api.dicebear.com/7.x/bottts/svg?seed=${i}&backgroundColor=transparent" class="w-8 h-8 hidden pointer-events-none"></div>`;
        }

        function startWhack() {
            if(whackActive) return;
            whackActive = true;
            whackScore = 0;
            document.getElementById('whack-score').innerText = whackScore;
            document.getElementById('whack-btn').innerText = 'Playing...';
            
            let timeLeft = 10; // 10 second game
            const gameInterval = setInterval(() => {
                timeLeft--;
                if(timeLeft <= 0) {
                    clearInterval(gameInterval);
                    clearTimeout(whackTimer);
                    whackActive = false;
                    document.getElementById('whack-btn').innerText = 'Start';
                    hideAllMoles();
                }
            }, 1000);
            popMole();
        }

        function hideAllMoles() {
            for(let i=0; i<9; i++) document.getElementById(`mole-${i}`).classList.add('hidden');
        }

        function popMole() {
            if(!whackActive) return;
            hideAllMoles();
            const randomMole = Math.floor(Math.random() * 9);
            const mole = document.getElementById(`mole-${randomMole}`);
            mole.classList.remove('hidden');
            mole.classList.add('animate-pop');
            
            const speed = Math.max(400, 1000 - (whackScore * 50));
            whackTimer = setTimeout(popMole, speed);
        }

        function whack(id) {
            if(!whackActive) return;
            const mole = document.getElementById(`mole-${id}`);
            if(!mole.classList.contains('hidden')) {
                whackScore++;
                document.getElementById('whack-score').innerText = whackScore;
                mole.classList.add('hidden');
                clearTimeout(whackTimer);
                popMole();
            }
        }

        // 🎨 NEW Game 6: Color Brain
        const colors = [
            { name: "RED", hex: "#ef4444" },
            { name: "BLUE", hex: "#3b82f6" },
            { name: "GREEN", hex: "#22c55e" },
            { name: "YELLOW", hex: "#eab308" }
        ];
        let colorStreak = 0;
        let correctHex = "";

        function initColorGame() {
            if(colorStreak === 0) document.getElementById('color-word').innerText = "START";
            const wordColor = colors[Math.floor(Math.random() * colors.length)];
            const textColor = colors[Math.floor(Math.random() * colors.length)];
            
            const wordEl = document.getElementById('color-word');
            wordEl.innerText = wordColor.name;
            wordEl.style.color = textColor.hex;
            correctHex = textColor.hex;

            // Pick 3 random colors for buttons, ensuring the correct one is included
            let options = [textColor];
            while(options.length < 3) {
                let randomOpt = colors[Math.floor(Math.random() * colors.length)];
                if(!options.includes(randomOpt)) options.push(randomOpt);
            }
            options.sort(() => Math.random() - 0.5); // Shuffle

            const btns = document.getElementById('color-btns');
            btns.innerHTML = options.map(opt => 
                `<button onclick="guessColor('${opt.hex}')" class="h-[30px] rounded text-white text-[10px] font-bold hover:brightness-110 active:scale-95 transition" style="background-color: ${opt.hex}">${opt.name}</button>`
            ).join('');
        }

        function guessColor(hex) {
            if(hex === correctHex) {
                colorStreak++;
                document.getElementById('color-score').innerText = colorStreak;
                document.getElementById('color-word').classList.add('animate-pop');
                setTimeout(() => document.getElementById('color-word').classList.remove('animate-pop'), 200);
                initColorGame();
            } else {
                colorStreak = 0;
                document.getElementById('color-score').innerText = colorStreak;
                document.getElementById('color-word').classList.add('animate-shake');
                setTimeout(() => document.getElementById('color-word').classList.remove('animate-shake'), 400);
                initColorGame();
            }
        }
        initColorGame();

        // 🎴 NEW Game 7: Memory Flip
        const emojis = ['🚀', '👽', '🍔', '🍕']; // 2 pairs
        let deck = [...emojis.slice(0,2), ...emojis.slice(0,2)]; // Just 4 cards for a quick break
        let flipped = [];
        let matched = 0;

        function initMemory() {
            deck.sort(() => Math.random() - 0.5);
            flipped = [];
            matched = 0;
            const board = document.getElementById('memory-board');
            board.innerHTML = deck.map((emoji, i) => `
                <div class="memory-card" onclick="flipCard(${i}, this)">
                    <div class="memory-card-inner" id="mem-inner-${i}">
                        <div class="memory-card-front shadow-sm border border-teal-100">❓</div>
                        <div class="memory-card-back shadow-sm border border-teal-200">${emoji}</div>
                    </div>
                </div>
            `).join('');
        }

        function flipCard(index, el) {
            if(flipped.length >= 2 || el.classList.contains('flipped') || flipped.some(f => f.index === index)) return;
            
            el.classList.add('flipped');
            flipped.push({ index, emoji: deck[index], el });

            if(flipped.length === 2) {
                if(flipped[0].emoji === flipped[1].emoji) {
                    matched += 2;
                    flipped = [];
                    if(matched === deck.length) setTimeout(() => alert("Memory Master! 🧠"), 300);
                } else {
                    setTimeout(() => {
                        flipped[0].el.classList.remove('flipped');
                        flipped[1].el.classList.remove('flipped');
                        flipped = [];
                    }, 800);
                }
            }
        }
        initMemory();

        // 🍎 NEW Game 8: Gravity Catch
        let catchScore = 0;
        let catchActive = false;
        let fallInterval;
        const catchArea = document.getElementById('catch-area');
        
        function startCatch() {
            if(catchActive) return;
            catchActive = true;
            catchScore = 0;
            document.getElementById('catch-score').innerText = catchScore;
            document.getElementById('catch-start-msg').style.display = 'none';
            document.getElementById('catch-btn').innerText = 'Playing...';
            
            // Spawn items
            fallInterval = setInterval(spawnItem, 800);
            
            // Stop after 15s
            setTimeout(() => {
                clearInterval(fallInterval);
                catchActive = false;
                document.getElementById('catch-btn').innerText = 'Start';
                document.getElementById('catch-start-msg').style.display = 'flex';
                document.getElementById('catch-start-msg').innerText = 'Game Over!';
                // Clear remaining
                document.querySelectorAll('.falling-item').forEach(el => el.remove());
            }, 15000);
        }

        function spawnItem() {
            const item = document.createElement('div');
            const icons = ['🍎', '💰', '⭐', '💎'];
            item.innerText = icons[Math.floor(Math.random() * icons.length)];
            item.className = 'falling-item absolute text-2xl cursor-pointer hover:scale-125 transition-transform';
            item.style.left = Math.floor(Math.random() * (catchArea.clientWidth - 30)) + 'px';
            item.style.top = '-30px';
            
            item.onclick = (e) => {
                e.stopPropagation();
                if(!catchActive) return;
                catchScore++;
                document.getElementById('catch-score').innerText = catchScore;
                item.classList.add('animate-pop');
                setTimeout(() => item.remove(), 200);
            };

            catchArea.appendChild(item);

            // Animate falling
            let pos = -30;
            const speed = 2 + Math.random() * 2;
            const drop = setInterval(() => {
                if(!catchActive) { clearInterval(drop); return; }
                pos += speed;
                item.style.top = pos + 'px';
                if(pos > catchArea.clientHeight) {
                    clearInterval(drop);
                    if(item.parentNode) item.remove();
                }
            }, 20);
        }

        function missCatch(e) {
            if(catchActive && e.target.id === 'catch-area') {
                catchArea.classList.add('bg-orange-200');
                setTimeout(() => catchArea.classList.remove('bg-orange-200'), 200);
            }
        }

        // Init Calls
        renderDashboard();
        renderSpecialDays();