/**
 * Episodic Memory Task
 * Logic for Encoding and Testing (Where -> What -> When)
 */

document.addEventListener('DOMContentLoaded', () => {
    const app = {
        state: {
            phase: 'start', // start, encoding, testing, result
            currentSubPhase: 0,
            trials: [],
            currentQuestionIndex: 0,
            responses: [],
            score: 0,
            totalQuestions: 0,
            selectedOption: 1,
            opt2WhatSelected: [],
            opt2MatchStep: 0,
            q2MatchStep: 0,
            q2MatchStepAttempts: 0,
            whenStep: 0,
            whenAttempts: 0,
            correctWhenIds: [],
            opt3Step: 0
        },

        ordinals: ["첫 번째", "두 번째", "세 번째", "네 번째", "다섯 번째", "여섯 번째", "일곱 번째", "여덟 번째", "아홉 번째", "열 번째"],

        configs: {
            ep5: {
                environments: [
                    { id: '1_hall', name: '현장 복도', bg: 'assets/ep8/where/1_hall.png', objIds: ['1_hall_police_re'], removeBg: 'assets/ep8/where/1_hall.png' },
                    { id: '2_parkingLot', name: '건물 주차장', bg: 'assets/ep8/where/2_parkingLot.png', objIds: ['2_parkingLot_Manhole', '2_parkingLot_Car', '2_parkingLot_Sign'], removeBg: 'assets/ep8/where/2_parkingLot.png' },
                    { id: '2_car', name: '주차된 차 안', bg: 'assets/ep8/where/2_parkingLot_Car.png', objIds: ['2_car_booster', '2_car_remoteController'], removeBg: 'assets/ep8/where/2_parkingLot_Car.png' },
                    { id: '3_breeding_entrance', name: '사육실 건물 입구', bg: 'assets/ep8/where/3_turker_breedingRoom.png', objIds: ['3_turkerBreedingRoomFloor'], removeBg: 'assets/ep8/where/3_turker_breedingRoom.png' },
                    { id: '4_chemistry', name: '실험실 건물 - 화학실', bg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', objIds: ['4_money'], removeBg: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png' },
                    { id: '5_dogRoom', name: '실험실 건물 - Dog Room', bg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png', objIds: ['5_dog'], removeBg: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png' },
                    { id: '7_bossRoom', name: '본관 - 사장실', bg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png', objIds: ['7_gun', '7_amulet'], removeBg: 'assets/ep8/where/7_turker_mainBuilding_bossRoom.png' }
                ],
                backgroundOptions: [
                    { id: '1_hall', img: 'assets/ep8/where/1_hall.png', isVisited: true },
                    { id: '2_parkingLot', img: 'assets/ep8/where/2_parkingLot.png', isVisited: true },
                    { id: '8_inside', img: 'assets/ep8/where/8_turker_breedingRoom_distractor.png', isVisited: false },
                    { id: '4_chemistry', img: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png', isVisited: true }
                ],
                objects: [
                    { id: '1_hall_police_re', name: '경찰 로봇', img: 'assets/ep8/what/3d_object/remove_bg/1_hall_police_re.png', isCorrect: true },
                    { id: '2_parkingLot_Manhole', name: '맨홀', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Manhole.png', isCorrect: true },
                    { id: '2_parkingLot_Car', name: '사이버 자동차', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Car.png', isCorrect: true },
                    { id: '2_car_remoteController', name: '리모컨', img: 'assets/ep8/what/3d_object/remove_bg/2_car_remoteController.png', isCorrect: true },
                    { id: '3_turkerBreedingRoomFloor', name: '층수 표지판', img: 'assets/ep8/what/3d_object/remove_bg/3_turkerBreedingRoomFloor.png', isCorrect: true },
                    { id: '4_money', name: '돈뭉치', img: 'assets/ep8/what/3d_object/remove_bg/4_turker_experimentalRoom_1_chemistry_money.png', isCorrect: true },
                    { id: '5_dog', name: '로봇 개', img: 'assets/ep8/what/3d_object/remove_bg/5_turker_experimentalRoom_2_dogRoom_dog.png', isCorrect: true },
                    { id: '7_gun', name: '권총', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_gun.png', isCorrect: true },
                    { id: '2_car_booster', name: '부스터 버튼', img: 'assets/ep8/what/3d_object/remove_bg/2_car_booster.png', isCorrect: true },
                    { id: '7_amulet', name: '부적', img: 'assets/ep8/what/3d_object/remove_bg/7_turker_mainBuilding_bossRoom_amulet.png', isCorrect: true },
                    { id: '2_parkingLot_Sign', name: '주차 표지판', img: 'assets/ep8/what/3d_object/remove_bg/2_parkingLot_Sign.png', isCorrect: true },
                    { id: 'id_card_distractor', name: '출입증', img: 'assets/ep8/what/3d_object/remove_bg/id_card_distractor.png', isCorrect: false }
                ],
                whenSequence: [
                    { id: 'when_hall', name: '현장 복도', img: 'assets/ep8/when/1_hall_police.png' },
                    { id: 'when_lot', name: '건물 주차장', img: 'assets/ep8/when/2_parkingLot.png' },
                    { id: 'when_breeding', name: '사육실 건물', img: 'assets/ep8/when/3_turker_breedingRoom.png' },
                    { id: 'when_exp', name: '실험실 중앙', img: 'assets/ep8/when/3_turker_experimentalRoom.png' },
                    { id: 'when_chem', name: '화학실', img: 'assets/ep8/when/4_turker_experimentalRoom_1_chemistryRoom.png' },
                    { id: 'when_dog', name: 'Dog Room', img: 'assets/ep8/when/5_turker_experimentalRoom_2_dogRoom.png' },
                    { id: 'when_main', name: '본관 건물', img: 'assets/ep8/when/6_turker_mainBuilding.png' },
                    { id: 'when_boss', name: '사장실', img: 'assets/ep8/when/7_turker_mainBuilding_bossRoom.png' }
                ],
                opt3: {
                    where: {
                        question: "오늘 가지 않은 곳은 어디일까요?",
                        options: ['감옥 내부 복도', '주차장', '사육동 내부', '실험동 내부', '사장실 내부'],
                        answer: '사육동 내부'
                    },
                    when: [
                        { type: 'order', question: "오늘 방문한 순서는 어떻게 되나요?", options: ['감옥 내부 복도', '주차장', '실험동 내부', '사장실 내부'], imgs: ['assets/ep8/when/1_hall_police.png', 'assets/ep8/when/2_parkingLot.png', 'assets/ep8/when/3_turker_experimentalRoom.png', 'assets/ep8/when/7_turker_mainBuilding_bossRoom.png'], ids: ['when_hall', 'when_lot', 'when_exp', 'when_boss'] },
                        { type: 'text', question: "감옥 내부 복도에서 주차장까지 어떻게 이동했나요?", options: ['걷기', '자동차', '비행기'], answer: '걷기' },
                        { type: 'text', question: "주차장에서 터커 생명연구소까지 어떻게 이동했나요?", options: ['걷기', '자동차', '비행기'], answer: '자동차' },
                        { type: 'image', question: "연구소 도착 후, 가장 먼저 들어간 건물은 어디인가요?", options: [{id: 'exp', img: 'assets/ep8/where/3_turker_experimentalRoom.png'}, {id: 'main', img: 'assets/ep8/where/6_turker_mainBuilding.png'}], answer: 'exp' },
                        { type: 'image', question: "실험동에 들어간 후, 가장 먼저 방문한 방은 어디인가요?", options: [{id: 'chem', img: 'assets/ep8/where/4_turker_experimentalRoom_1_chemistry.png'}, {id: 'dog', img: 'assets/ep8/where/5_turker_experimentalRoom_2_dogRoom.png'}], answer: 'chem' },
                        { type: 'order', question: "방문을 다 마쳤습니다. 그렇다면 오늘 겪은 행위(사건)의 순서는 어떻게 되나요?", options: ['간수로부터 도망치기', '맨홀 뚜껑으로 탈출하기', '제트부스터 버튼 누르기', '약병 발견하기'], ids: ['act_1', 'act_2', 'act_3', 'act_4'] }
                    ],
                    what: [
                        { question: "감옥 내부 복도에서 무엇을 찾았나요?", location: '1_hall', answer: '1_hall_police_re' },
                        { question: "주차장에서 무엇을 찾았나요?", location: '2_parkingLot', answer: '2_parkingLot_Manhole' }, // Correct answer depends on items at lot
                        { question: "화학실에서 무엇을 찾았나요?", location: '4_chemistry', answer: '4_money' },
                        { question: "해당 장소에서 무엇을 찾았나요?", location: '5_dogRoom', answer: '5_dog' },
                        { question: "해당 장소에서 무엇을 찾았나요?", location: '7_bossRoom', answer: '7_gun' }
                    ]
                },
                questionFlow: ['where', 'what', 'when']
            },
            ep8: {
                environments: [
                    { id: 't1', name: '전갈 장소', bg: 'assets/training/1_scorpion_training_re.png', objId: 'scorpion', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/1_scorpion_remove_re.jpg' },
                    { id: 't2', name: '나뭇가지 장소', bg: 'assets/training/2_branch_training.png', objId: 'branch', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/2_branch_remove_re.jpg' },
                    { id: 't3', name: '나침반 장소', bg: 'assets/training/3_compass_training.png', objId: 'compass', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/3_compass_remove_re.jpg' },
                    { id: 't4', name: '뱀 장소', bg: 'assets/training/4_snake_training.png', objId: 'snake', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/4_snake_remove_re.jpg' },
                    { id: 't5', name: '우물 장소', bg: 'assets/training/5_well_training_re.png', objId: 'well', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/5_well_remove_re.jpg' },
                    { id: 't6', name: '선인장 장소', bg: 'assets/training/6_cactus_training.png', objId: 'cactus', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/6_cactus_remove_re.jpg' },
                    { id: 't7', name: '항아리 장소', bg: 'assets/training/7_vase_training.png', objId: 'vase', removeBg: 'assets/backgrounds/1_object_remove/Remove_re/7_vase_remove_re.jpg' }
                ],
                backgroundOptions: [
                    { id: 'bg1', img: 'assets/backgrounds/1_bg.png', isVisited: true },
                    { id: 'bg2', img: 'assets/backgrounds/2_bg.png', isVisited: true },
                    { id: 'bg3', img: 'assets/backgrounds/3_bg.png', isVisited: true },
                    { id: 'bg4', img: 'assets/backgrounds/4_bg.png', isVisited: false }
                ],
                objects: [
                    { id: 'scorpion', name: '전갈', img: 'assets/objects/remove_bg/scorpion.png', isCorrect: true },
                    { id: 'branch', name: '나뭇가지', img: 'assets/objects/remove_bg/branch.png', isCorrect: true },
                    { id: 'compass', name: '나침반', img: 'assets/objects/remove_bg/compass.png', isCorrect: true },
                    { id: 'snake', name: '뱀', img: 'assets/objects/remove_bg/snake.png', isCorrect: true },
                    { id: 'well', name: '우물', img: 'assets/objects/remove_bg/well.png', isCorrect: true },
                    { id: 'cactus', name: '선인장', img: 'assets/objects/remove_bg/cactus.png', isCorrect: true },
                    { id: 'vase', name: '항아리', img: 'assets/objects/remove_bg/vase.png', isCorrect: true },
                    { id: 'backpack', name: '배낭', img: 'assets/objects/remove_bg/backpack.png', isCorrect: false },
                    { id: 'binoculars', name: '망원경', img: 'assets/objects/remove_bg/binoculars.png', isCorrect: false },
                    { id: 'map', name: '지도', img: 'assets/objects/remove_bg/map.png', isCorrect: false }
                ],
                questionFlow: ['where', 'what', 'when']
            }
        },
        config: {},

        init() {
            this.screenContainer = document.getElementById('screen-container');
            this.nextBtn = document.getElementById('next-btn');
            this.progressBar = document.getElementById('progress-bar');
            this.taskTitle = document.getElementById('task-title');

            this.nextBtn.addEventListener('click', () => this.handleNext());
            this.renderStartScreen();
        },

        renderStartScreen() {
            this.state.phase = 'start';
            this.screenContainer.innerHTML = `
                <div class="start-screen fade-in">
                    <h1 class="start-title">에피소드 기억 훈련</h1>
                    <p class="instruction-text">방문하는 장소와 그곳에 있는 물건들을 잘 기억해 보세요.</p>
                    <button id="start-btn" class="primary-btn">시작하기</button>
                </div>
            `;
            document.getElementById('start-btn').addEventListener('click', () => {
                this.renderEpisodeSelect();
            });
        },

        renderEpisodeSelect() {
            this.state.phase = 'episode-selection';
            this.updateProgress(25);
            this.taskTitle.innerText = "에피소드 선택";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text" style="font-size: 2rem; margin-bottom: 40px;">플레이할 에피소드를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card episode-card" id="ep-5">
                            <div class="episode-icon">5</div>
                            <h3>에피소드 5</h3>
                            <p>새로운 장소와 물건들</p>
                        </div>
                        <div class="option-card episode-card" id="ep-8">
                            <div class="episode-icon">8</div>
                            <h3>에피소드 8</h3>
                            <p>기본 훈련 (전갈, 선인장 등)</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('ep-5').addEventListener('click', () => {
                this.setupTask('ep5');
                this.renderOptionSelect();
            });

            document.getElementById('ep-8').addEventListener('click', () => {
                this.setupTask('ep8');
                this.renderOptionSelect();
            });
        },

        setupTask(episodeKey) {
            this.config = this.configs[episodeKey];
            // Task is now fixed based on the selected episode
            this.state.trials = this.config.environments.map((env, index) => {
                const targetObjs = env.objIds 
                    ? this.config.objects.filter(o => env.objIds.includes(o.id))
                    : [this.config.objects.find(o => o.id === env.objId)];
                
                return {
                    env: env,
                    obj: targetObjs[0], // Primary object
                    objs: targetObjs,   // All discovered objects
                    visitOrder: index + 1
                };
            });
            
            this.state.totalQuestions = this.config.questionFlow.length;
            this.state.score = 0;
            this.state.currentQuestionIndex = 0;
            this.state.q1Attempts = 0; 
            this.state.q2Attempts = 0; 
            this.state.q2Selected = [];
            this.state.q2MatchStep = 0;
            this.state.q2MatchStepAttempts = 0;
            this.state.opt2MatchStep = 0;
            this.state.opt2WhatAttempts = 0;
            this.state.opt2WhereStepAttempts = 0;
            this.state.opt2WhereSelected = [];
            this.state.whenStep = 0;
            this.state.correctWhenIds = [];
            this.state.q2MatchOrder = [];
            this.state.opt2MatchOrder = [];
            this.state.opt3WhereAttempts = 0;
            this.state.opt3WhenOrderAttempts = 0;
            this.state.opt3WhatAttempts = 0;
            this.state.opt3WhatSelected = [];
        },

        updateProgress(percent) {
            this.progressBar.style.width = `${percent}%`;
        },

        // --- CUSTOM MODAL SYSTEM ---
        showCustomModal(config) {
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay fade-in';
            
            const isWide = (config.img || (config.images && config.images.length > 0));
            
            let imageContent = '';
            if (config.img) {
                imageContent = `<img src="${config.img}" class="modal-img" style="${config.img.includes('training') ? 'height: 400px;' : ''}">`;
            } else if (config.images && config.images.length > 0) {
                imageContent = `
                    <div class="modal-img-grid">
                        ${config.images.map(img => `
                            <div class="modal-grid-item">
                                <img src="${img.path}">
                                <span>${img.name}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            }

            overlay.innerHTML = `
                <div class="modal-content" style="${isWide ? 'max-width: 800px;' : 'max-width: 500px;'}">
                    <h2 class="modal-title">${config.title}</h2>
                    ${imageContent}
                    <button class="modal-btn">${config.btnText}</button>
                </div>
            `;
            document.body.appendChild(overlay);

            overlay.querySelector('.modal-btn').addEventListener('click', () => {
                overlay.remove();
                if (config.callback) config.callback();
            });
        },

        // --- ENCODING PHASE ---
        startEncoding() {
            this.state.phase = 'encoding';
            this.state.currentSubPhase = 0;
            this.showEncodingStep();
        },

        showEncodingStep() {
            const trial = this.state.trials[this.state.currentSubPhase];
            if (!trial) {
                // Encoding finished, move directly to testing in the new flow
                this.startTesting();
                return;
            }

            this.updateProgress((this.state.currentSubPhase / this.state.trials.length) * 50);
            this.taskTitle.innerText = `${trial.visitOrder}번째 장소: ${trial.env.name}`;

            this.screenContainer.innerHTML = `
                <div class="encoding-screen fade-in">
                    <div class="place-display" style="
                        width: 900px; height: 500px; 
                        background-image: url('${trial.env.bg}');
                        background-size: cover;
                        background-position: center;
                        border-radius: 24px;
                        box-shadow: 0 15px 35px rgba(0,0,0,0.4);
                        position: relative;
                        overflow: hidden;
                        border: 2px solid rgba(255,255,255,0.1);
                    ">
                        <!-- Object Discovery Overlay -->
                        <div class="object-discovery-container slide-up">
                            ${trial.objs.map(obj => `
                                <div class="object-discovery-card-mini">
                                    <div class="obj-thumbnail-mini">
                                        <img src="${obj.img}" alt="${obj.name}">
                                    </div>
                                    <div class="obj-info-mini">
                                        <span class="label">발견</span>
                                        <h3 class="obj-name-mini">${obj.name}</h3>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;

            this.nextBtn.classList.remove('hidden');
            this.nextBtn.innerText = this.state.currentSubPhase === this.state.trials.length - 1 ? "방문 완료" : "다음 장소로";
        },

        renderOptionSelect() {
            this.state.phase = 'option-selection';
            this.updateProgress(50);
            this.taskTitle.innerText = "훈련 설정";
            this.nextBtn.classList.add('hidden');

            this.screenContainer.innerHTML = `
                <div class="option-select-screen fade-in">
                    <h2 class="question-text">질문 순서 및 모드를 선택해 주세요</h2>
                    <div class="options-grid">
                        <div class="option-card" id="opt-1">
                            <h3>옵션 1</h3>
                            <p>장소 기반 기억 (어디서 ➔ 무엇을 ➔ 언제)</p>
                        </div>
                        <div class="option-card" id="opt-2">
                            <h3>옵션 2</h3>
                            <p>사물 기반 기억 (무엇을 ➔ 어디서 ➔ 언제)</p>
                        </div>
                        <div class="option-card" id="opt-3">
                            <h3>옵션 3</h3>
                            <p>심화 추론 (어디서 ➔ 언제 ➔ 무엇을)</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('opt-1').addEventListener('click', () => {
                this.state.selectedOption = 1;
                this.config.questionFlow = ['where', 'what', 'when'];
                this.state.q2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                this.startTesting();
            });

            document.getElementById('opt-2').addEventListener('click', () => {
                this.state.selectedOption = 2;
                this.config.questionFlow = ['what', 'where', 'when'];
                this.state.opt2MatchOrder = [0, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
                this.startTesting();
            });

            document.getElementById('opt-3').addEventListener('click', () => {
                this.state.selectedOption = 3;
                this.startTesting(); // Completely bypass Encoding phase!
            });
        },

        getEnvPosition(id) {
            // Simplified since we now have separate background files
            return 'center';
        },

        // --- TESTING PHASE ---
        startTesting() {
            this.state.phase = 'testing';
            this.state.currentQuestionIndex = 0;
            this.showQuestion();
        },

        showQuestion() {
            if (this.state.selectedOption === 3) {
                this.handleOpt3Flow();
                return;
            }

            const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
            this.updateProgress(50 + (this.state.currentQuestionIndex / this.state.totalQuestions) * 50);
            
            if (this.state.selectedOption === 2) {
                if (questionType === 'what') this.renderOpt2What();
                else if (questionType === 'where') this.renderOpt2Where();
                else if (questionType === 'when') this.renderWhenQuestion();
                return;
            }

            if (questionType === 'where') this.renderWhereQuestion();
            else if (questionType === 'what') this.renderWhatQuestion();
            else if (questionType === 'when') this.renderWhenQuestion();
            else this.showResults();
        },

        handleOpt3Flow() {
            this.updateProgress(50 + (this.state.opt3Step * 4));
            
            if (this.state.opt3Step === 0) {
                this.renderOpt3Where();
            } else if (this.state.opt3Step >= 1 && this.state.opt3Step <= 6) {
                this.renderOpt3When(this.state.opt3Step - 1);
            } else if (this.state.opt3Step >= 7 && this.state.opt3Step <= 11) {
                this.renderOpt3What(this.state.opt3Step - 7);
            } else {
                this.showResults();
            }
        },

        renderOpt3Where() {
            const data = this.config.opt3.where;
            this.taskTitle.innerText = "질문 1: 공간 기억 (방문 여부)";
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${data.options.map(opt => `
                            <button class="text-option-btn" data-answer="${opt}">${opt}</button>
                        `).join('')}
                    </div>
                </div>
            `;

            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const sel = e.currentTarget.dataset.answer;
                    if (sel === data.answer) {
                        this.state.score++;
                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 질문으로",
                            callback: () => {
                                this.state.opt3Step++;
                                this.handleOpt3Flow();
                            }
                        });
                    } else {
                        this.state.opt3WhereAttempts = (this.state.opt3WhereAttempts || 0) + 1;
                        if (this.state.opt3WhereAttempts < 5) {
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도"
                            });
                        } else {
                            this.showCustomModal({
                                title: "정답은 '사육동 내부'입니다.",
                                btnText: "다음 질문으로",
                                callback: () => {
                                    this.state.opt3WhereAttempts = 0;
                                    this.state.opt3Step++;
                                    this.handleOpt3Flow();
                                }
                            });
                        }
                    }
                });
            });
        },

        // --- OPTION 2 SPECIFIC QUESTIONS ---
        renderOpt2What() {
            this.taskTitle.innerText = "질문 1: 사물 기억 (전체 발견)";
            this.state.opt2WhatSelected = [];

            // Shuffle ALL objects in this episode including distractors
            const shuffledObjects = [...this.config.objects].sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">오늘 수사 현장에서 보았던 물건을 모두 고르세요</h2>
                    <div class="objects-container" style="margin-top: 20px;">
                        ${shuffledObjects.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhatSelected.includes(id)) {
                        this.state.opt2WhatSelected = this.state.opt2WhatSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhatSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhatSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhatAnswer() {
            // Only Correct items should be selected
            const correctIds = this.config.objects.filter(o => o.isCorrect).map(o => o.id);
            const isCorrect = this.state.opt2WhatSelected.length === correctIds.length && 
                              this.state.opt2WhatSelected.every(id => correctIds.includes(id));
            if (isCorrect) {
                this.state.score++;
                this.showCustomModal({
                    title: "모두 정확하게 찾으셨어요!",
                    btnText: "다음 질문으로",
                    callback: () => {
                        this.state.currentQuestionIndex++;
                        this.showQuestion();
                    }
                });
            } else {
                this.state.opt2WhatAttempts++;
                if (this.state.opt2WhatAttempts < 5) {
                    this.showCustomModal({
                        title: "아직 찾지 못한 물건이 있어요",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure popup with all 7 correct objects
                    this.showCustomModal({
                        title: "오늘 발견한 물건들은 다음과 같아요",
                        images: this.config.objects.filter(obj => obj.isCorrect).map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: "확인",
                        callback: () => {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    });
                }
            }
        },

        renderOpt2Where() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.opt2WhereSelected = [];
            
            const bgPath = trial.env.removeBg;
            
            this.taskTitle.innerText = `질문 2: 장소-사물 매칭 (${step + 1}/7)`;

            // Filter for correct objects only and shuffle
            const correctObjects = this.config.objects.filter(obj => obj.isCorrect);
            const shuffledOptions = [...correctObjects].sort(() => Math.random() - 0.5);
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">해당 장소에 있었던 물체는 무엇인가요?</h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container single-row">
                        ${shuffledOptions.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt2WhereSelected.includes(id)) {
                        this.state.opt2WhereSelected = this.state.opt2WhereSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt2WhereSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt2WhereSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkOpt2WhereAnswer() {
            const step = this.state.opt2MatchStep;
            const actualIdx = this.state.opt2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            
            // Handle multiple objects (same logic as Ep5 Opt 1 Q2)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            const isCorrect = this.state.opt2WhereSelected.length === correctIds.length && 
                              correctIds.every(id => this.state.opt2WhereSelected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.opt2WhereStepAttempts = 0;
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: step < 6 ? "다음 장소로" : "다음 질문으로",
                    callback: () => {
                        if (step < 6) {
                            this.state.opt2MatchStep++;
                            this.renderOpt2Where();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.opt2WhereStepAttempts++;
                if (this.state.opt2WhereStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show correct objects grid
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        images: trial.objs.map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: step < 6 ? "다음 장소로" : "확인",
                        callback: () => {
                            this.state.opt2WhereStepAttempts = 0;
                            if (step < 6) {
                                this.state.opt2MatchStep++;
                                this.renderOpt2Where();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderOpt3When(idx) {
            const data = this.config.opt3.when[idx];
            this.taskTitle.innerText = `질문 ${idx + 2}: 시간 기억 (이동 및 순서)`;
            
            if (data.type === 'order') {
                this.renderOpt3WhenOrder(data);
            } else if (data.type === 'text') {
                this.renderOpt3WhenText(data);
            } else if (data.type === 'image') {
                this.renderOpt3WhenImage(data);
            }
        },

        renderOpt3WhenOrder(data) {
            const historyHtml = this.state.correctWhenIds.map((id, index) => {
                const text = data.options[data.ids.indexOf(id)];
                return `
                    <div class="history-item">
                        <div class="history-card" style="display: flex; align-items: center; justify-content: center; text-align: center; color: white; font-weight: 600; font-size: 0.95rem; line-height: 1.3; padding: 5px;">
                            ${text}
                        </div>
                        <span class="history-label">${this.ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            const shuffledOptions = data.options
                .map((text, i) => ({ text, id: data.ids[i] }))
                .filter(opt => !this.state.correctWhenIds.includes(opt.id))
                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <div class="history-strip">${historyHtml}</div>
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${shuffledOptions.map(opt => `
                            <button class="text-option-btn" data-id="${opt.id}">${opt.text}</button>
                        `).join('')}
                    </div>
                </div>
            `;

            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const selId = e.currentTarget.dataset.id;
                    const correctId = data.ids[this.state.correctWhenIds.length];

                    if (selId === correctId) {
                        this.state.score++;
                        this.state.correctWhenIds.push(selId);
                        if (this.state.correctWhenIds.length === data.ids.length) {
                            this.showCustomModal({ title: "순서 찾기 성공!", btnText: "다음", callback: () => {
                                this.state.opt3Step++;
                                this.state.correctWhenIds = []; // Clear for other uses if needed
                                this.handleOpt3Flow();
                            }});
                        } else {
                            this.renderOpt3WhenOrder(data);
                        }
                    } else {
                        this.state.opt3WhenOrderAttempts = (this.state.opt3WhenOrderAttempts || 0) + 1;
                        if (this.state.opt3WhenOrderAttempts < 5) {
                            this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                        } else {
                            const currentTargetIndex = this.state.correctWhenIds.length;
                            const correctText = data.options[data.ids.indexOf(correctId)];
                            this.showCustomModal({
                                title: `${currentTargetIndex + 1}번째 정답은 '${correctText}'입니다.`,
                                btnText: "다음으로",
                                callback: () => {
                                    this.state.opt3WhenOrderAttempts = 0;
                                    this.state.correctWhenIds.push(correctId);
                                    if (this.state.correctWhenIds.length === data.ids.length) {
                                        this.showCustomModal({ title: "순서 찾기 성공!", btnText: "다음", callback: () => {
                                            this.state.opt3Step++;
                                            this.state.correctWhenIds = [];
                                            this.handleOpt3Flow();
                                        }});
                                    } else {
                                        this.renderOpt3WhenOrder(data);
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },

        renderOpt3WhenText(data) {
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="text-options-grid">
                        ${data.options.map(opt => `<button class="text-option-btn" data-answer="${opt}">${opt}</button>`).join('')}
                    </div>
                </div>
            `;
            this.bindTextOptions(data);
        },

        renderOpt3WhenImage(data) {
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">${data.question}</h2>
                    <div class="place-strip" style="display: flex !important; flex-wrap: wrap; gap: 40px; justify-content: center; margin-top: 40px;">
                        ${data.options.map(opt => `
                            <div class="place-card" data-answer="${opt.id}" style="
                                background-image: url('${opt.img}'); 
                                width: 350px; 
                                height: 220px; 
                                border-radius: 16px; 
                                border-width: 3px; 
                                box-shadow: 0 8px 32px rgba(0,0,0,0.3);
                                cursor: pointer;
                                transition: transform 0.2s, box-shadow 0.2s;
                            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'"></div>
                        `).join('')}
                    </div>
                </div>
            `;
            this.screenContainer.querySelectorAll('.place-card').forEach(card => {
                card.addEventListener('click', () => {
                    if (card.dataset.answer === data.answer) {
                        this.state.score++;
                        this.showCustomModal({ title: "정답입니다!", btnText: "다음", callback: () => { this.state.opt3Step++; this.handleOpt3Flow(); } });
                    } else {
                        this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                    }
                });
            });
        },

        renderOpt3What(idx) {
            const data = this.config.opt3.what[idx];
            this.taskTitle.innerText = `질문 ${idx + 8}: 사물 기억 (단서 확인)`;
            this.state.opt3WhatSelected = [];
            
            const env = this.config.environments.find(e => e.id === data.location);
            const correctCount = (env.objIds || [env.objId]).length;

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">
                        ${data.question}
                        <span style="color: #60a5fa; font-size: 0.8em; margin-left: 10px;">(총 ${correctCount}개를 찾으세요)</span>
                    </h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin: 0 auto 30px auto;
                        background-image: url('${env.bg}');
                        cursor: default;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                    "></div>
                    <div class="objects-container single-row"></div>
                </div>
            `;

            const container = this.screenContainer.querySelector('.objects-container');
            const allItems = this.config.objects;
            
            const shuffledItems = [...allItems].sort(() => Math.random() - 0.5);
            
            shuffledItems.forEach(item => {
                const div = document.createElement('div');
                div.className = 'object-item';
                div.dataset.id = item.id;
                div.innerHTML = `<img src="${item.img}" alt="${item.name}">`;
                div.onclick = (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.opt3WhatSelected.includes(id)) {
                        this.state.opt3WhatSelected = this.state.opt3WhatSelected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.opt3WhatSelected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.opt3WhatSelected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                        this.nextBtn.innerText = `다 골랐어요 (${this.state.opt3WhatSelected.length}/${correctCount})`;
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                };
                container.appendChild(div);
            });
            
            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = `다 골랐어요 (0/${correctCount})`;
        },

        checkOpt3WhatAnswer() {
            const idx = this.state.opt3Step - 7;
            const data = this.config.opt3.what[idx];
            const env = this.config.environments.find(e => e.id === data.location);
            const correctIds = env.objIds || [env.objId];

            const isCorrect = this.state.opt3WhatSelected.length === correctIds.length && 
                              correctIds.every(id => this.state.opt3WhatSelected.includes(id));

            if (isCorrect) {
                this.state.score++;
                this.state.opt3WhatAttempts = 0;
                this.showCustomModal({
                    title: "단서를 모두 찾았습니다!",
                    btnText: "다음",
                    callback: () => {
                        this.state.opt3Step++;
                        this.handleOpt3Flow();
                    }
                });
            } else {
                this.state.opt3WhatAttempts = (this.state.opt3WhatAttempts || 0) + 1;
                if (this.state.opt3WhatAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도"
                    });
                } else {
                    const correctObjects = this.config.objects.filter(obj => correctIds.includes(obj.id));
                    this.showCustomModal({
                        title: "이 장소에서 발견한 물건들은 다음과 같아요",
                        images: correctObjects.map(obj => ({ path: obj.img, name: obj.name })),
                        btnText: "확인",
                        callback: () => {
                            this.state.opt3WhatAttempts = 0;
                            this.state.opt3Step++;
                            this.handleOpt3Flow();
                        }
                    });
                }
            }
        },

        bindTextOptions(data) {
            this.screenContainer.querySelectorAll('.text-option-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (btn.dataset.answer === data.answer) {
                        this.state.score++;
                        this.showCustomModal({ title: "정답입니다!", btnText: "다음", callback: () => { this.state.opt3Step++; this.handleOpt3Flow(); } });
                    } else {
                        this.showCustomModal({ title: "다시 한번 해볼까요?", btnText: "다시 시도" });
                    }
                });
            });
        },

        renderWhereQuestion() {
            this.taskTitle.innerText = "질문 1: 장소 기억";
            const options = this.config.backgroundOptions;
            
            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">이 중에서 오늘 가지 않은 곳은 어디일까요?</h2>
                    <div class="place-strip">
                        ${options.map(bg => `
                            <div class="place-card" data-id="${bg.id}" style="
                                background-image: url('${bg.img}');
                            "></div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.screenContainer.querySelectorAll('.place-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const selectedBg = options.find(o => o.id === selectedId);
                    const isCorrect = !selectedBg.isVisited;
                    
                    if (isCorrect) {
                        this.state.score++;
                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 질문으로",
                            callback: () => {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        });
                    } else {
                        this.state.q1Attempts++;
                        // Directly show modal without 'X' feedback as requested
                        if (this.state.q1Attempts < 5) {
                            // Retry popup
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도",
                                callback: () => { /* Just close and allow retry */ }
                            });
                        } else {
                            // Final failure popup
                            const correctOption = options.find(o => !o.isVisited);
                            this.showCustomModal({
                                title: "오늘은 다음 장소에 방문하지 않았어요",
                                img: correctOption.img,
                                btnText: "확인",
                                callback: () => {
                                    // Move to next question after failing 5 times
                                    this.state.currentQuestionIndex++;
                                    this.showQuestion();
                                }
                            });
                        }
                    }
                });
            });
        },

        renderWhatQuestion() {
            const step = this.state.q2MatchStep;
            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];
            this.state.q2Selected = [];
            this.taskTitle.innerText = `질문 2: 사물 기억 (${step + 1}/7)`;
            
            const bgPath = trial.env.removeBg;

            // Only show correct objects for matching (exclude distractors like ID card)
            const correctObjects = this.config.objects.filter(obj => obj.isCorrect);
            const shuffledOptions = [...correctObjects].sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    <h2 class="question-text">해당 장소에 있었던 물체는 무엇인가요?</h2>
                    <div class="place-card" style="
                        width: 500px; height: 300px; margin-bottom: 30px;
                        background-image: url('${bgPath}');
                        cursor: default;
                    "></div>
                    <div class="objects-container">
                        ${shuffledOptions.map(obj => `
                            <div class="object-item" data-id="${obj.id}">
                                <img src="${obj.img}" alt="${obj.name}">
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            this.nextBtn.innerText = "다 골랐어요";

            this.screenContainer.querySelectorAll('.object-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    if (this.state.q2Selected.includes(id)) {
                        this.state.q2Selected = this.state.q2Selected.filter(i => i !== id);
                        e.currentTarget.classList.remove('selected');
                    } else {
                        this.state.q2Selected.push(id);
                        e.currentTarget.classList.add('selected');
                    }

                    if (this.state.q2Selected.length > 0) {
                        this.nextBtn.classList.remove('hidden');
                    } else {
                        this.nextBtn.classList.add('hidden');
                    }
                });
            });
        },

        checkWhatMatchAnswer() {
            const step = this.state.q2MatchStep;
            const actualIdx = this.state.q2MatchOrder[step];
            const trial = this.state.trials[actualIdx];

            // Define correct IDs from truth (objIds or old objId)
            const correctIds = trial.env.objIds || [trial.env.objId];
            
            // Check if exactly all correct items are selected (ignoring order)
            const isCorrect = this.state.q2Selected.length === correctIds.length && 
                              correctIds.every(id => this.state.q2Selected.includes(id));
            
            if (isCorrect) {
                this.state.score++;
                this.state.q2MatchStepAttempts = 0;
                this.showCustomModal({
                    title: "잘 하셨어요!",
                    btnText: step < 6 ? "다음 장소로" : "다음 질문으로",
                    callback: () => {
                        if (step < 6) {
                            this.state.q2MatchStep++;
                            this.renderWhatQuestion();
                        } else {
                            this.state.currentQuestionIndex++;
                            this.showQuestion();
                        }
                    }
                });
            } else {
                this.state.q2MatchStepAttempts++;
                if (this.state.q2MatchStepAttempts < 5) {
                    this.showCustomModal({
                        title: "다시 한번 해볼까요?",
                        btnText: "다시 시도",
                        callback: () => {}
                    });
                } else {
                    // Final failure for this step - show correct objects grid
                    this.showCustomModal({
                        title: "해당 장소에서 발견한 물건은 다음과 같아요",
                        images: trial.objs.map(obj => ({
                            path: obj.img,
                            name: obj.name
                        })),
                        btnText: step < 6 ? "다음 장소로" : "확인",
                        callback: () => {
                            this.state.q2MatchStepAttempts = 0;
                            if (step < 6) {
                                this.state.q2MatchStep++;
                                this.renderWhatQuestion();
                            } else {
                                this.state.currentQuestionIndex++;
                                this.showQuestion();
                            }
                        }
                    });
                }
            }
        },

        renderWhenQuestion() {
            this.taskTitle.innerText = "질문 3: 시간 기억 (방문 순서)";
            const historyHtml = this.state.correctWhenIds.map((id, index) => {
                const optionsSource = this.config.whenSequence || this.state.trials;
                const step = optionsSource.find(t => (t.id || t.env?.id) === id);
                const imgPath = step.img || step.env.bg;
                return `
                    <div class="history-item">
                        <div class="history-card" style="background-image: url('${imgPath}');"></div>
                        <span class="history-label">${this.ordinals[index]}</span>
                    </div>
                `;
            }).join('');

            const maxSteps = this.config.whenSequence ? this.config.whenSequence.length : 8;
            const currentOrdinal = this.ordinals[this.state.whenStep];
            
            // Use whenSequence if available, otherwise fallback to trials
            const optionsSource = this.config.whenSequence || this.state.trials;
            
            // Filter out already correctly selected locations to prevent duplicates
            const shuffledOptions = optionsSource
                .filter(t => !this.state.correctWhenIds.includes(t.id || t.env?.id))
                .sort(() => Math.random() - 0.5);

            this.screenContainer.innerHTML = `
                <div class="question-screen fade-in">
                    ${this.state.correctWhenIds.length > 0 ? `
                        <div class="history-strip">
                            ${historyHtml}
                        </div>
                    ` : ''}
                    <h2 class="question-text">${currentOrdinal} 방문했던 장소는 어디인가요?</h2>
                    <p class="instruction-text">아래 장소 중 순서에 맞는 곳을 선택하세요.</p>
                    <div class="place-strip">
                        ${shuffledOptions.map(t => {
                            const imgPath = t.img || t.env.bg;
                            const id = t.id || t.env.id;
                            return `
                                <div class="place-card" data-id="${id}" style="
                                    background-image: url('${imgPath}');
                                "></div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            this.nextBtn.classList.add('hidden');
            const cards = this.screenContainer.querySelectorAll('.place-card');
            cards.forEach(card => {
                card.addEventListener('click', (e) => {
                    const selectedId = e.currentTarget.dataset.id;
                    const correctId = optionsSource[this.state.whenStep].id || optionsSource[this.state.whenStep].env.id;

                    if (selectedId === correctId) {
                        this.state.score++; 
                        this.state.correctWhenIds.push(selectedId);
                        this.state.whenStep++;
                        this.state.whenAttempts = 0; // Reset for next step

                        this.showCustomModal({
                            title: "잘 하셨어요!",
                            btnText: "다음 순서 고르기",
                            callback: () => {
                                if (this.state.whenStep < maxSteps) {
                                    this.renderWhenQuestion();
                                } else {
                                    this.showResults();
                                }
                            }
                        });
                    } else {
                        this.state.whenAttempts++;
                        if (this.state.whenAttempts < 5) {
                            this.showCustomModal({
                                title: "다시 한번 해볼까요?",
                                btnText: "다시 시도",
                                callback: () => { /* Ready for retry */ }
                            });
                        } else {
                            // 5 failed attempts - reveal answer
                            const correctCard = Array.from(cards).find(c => c.dataset.id === correctId);
                            if (correctCard) correctCard.classList.add('correct-highlight');

                            const correctImg = optionsSource[this.state.whenStep].img || optionsSource[this.state.whenStep].env.bg;
                            this.showCustomModal({
                                title: "이번 순서의 정답은 여기였어요",
                                img: correctImg,
                                btnText: "확인",
                                callback: () => {
                                    this.state.correctWhenIds.push(correctId);
                                    this.state.whenStep++;
                                    this.state.whenAttempts = 0; // Reset

                                    if (this.state.whenStep < 7) {
                                        this.renderWhenQuestion();
                                    } else {
                                        this.showResults();
                                    }
                                }
                            });
                        }
                    }
                });
            });
        },

        handleAnswer(isCorrect) {
            if (isCorrect) {
                this.state.score++;
                this.showFeedback(true);
            } else {
                this.showFeedback(false);
            }
        },

        showFeedback(isCorrect, callback) {
            const feedbackOverlay = document.createElement('div');
            feedbackOverlay.className = `feedback-overlay fade-in ${isCorrect ? 'correct' : 'incorrect'}`;
            feedbackOverlay.innerHTML = isCorrect ? '<span>✓</span>' : '<span>✗</span>';
            document.body.appendChild(feedbackOverlay);

            setTimeout(() => {
                feedbackOverlay.remove();
                if (callback) {
                    callback();
                } else {
                    this.state.currentQuestionIndex++;
                    if (this.state.currentQuestionIndex < this.state.totalQuestions) {
                        this.showQuestion();
                    } else {
                        this.showResults();
                    }
                }
            }, 1000);
        },

        showResults() {
            this.updateProgress(100);
            this.taskTitle.innerText = "훈련 완료";
            this.nextBtn.classList.add('hidden');
            this.screenContainer.innerHTML = `
                <div class="start-screen fade-in">
                    <h1 class="start-title" style="font-size: 2.5rem; margin-bottom: 40px; color: white; -webkit-text-fill-color: white; background: none;">오늘 하루를 다 기억해냈다!</h1>
                    <div style="font-size: 1.2rem; color: var(--text-dim); margin-bottom: 50px;">
                        축하합니다! 모든 에피소드 기억 훈련 단계를 성공적으로 마쳤습니다.
                    </div>
                    <button id="end-btn" class="primary-btn">훈련 종료</button>
                </div>
            `;
            document.getElementById('end-btn').addEventListener('click', () => {
                alert("훈련이 종료되었습니다. 수고하셨습니다!");
                location.reload(); // Reset for next session or could be redirected
            });
        },

        handleNext() {
            if (this.state.phase === 'encoding') {
                this.state.currentSubPhase++;
                this.showEncodingStep();
            } else if (this.state.phase === 'testing') {
                if (this.state.selectedOption === 3) {
                    if (this.state.opt3Step >= 7 && this.state.opt3Step <= 11) {
                        this.checkOpt3WhatAnswer();
                    }
                    return;
                }
                const questionType = this.config.questionFlow[this.state.currentQuestionIndex];
                if (questionType === 'what') {
                    if (this.state.selectedOption === 1) {
                        this.checkWhatMatchAnswer();
                    } else if (this.state.selectedOption === 2) {
                        this.checkOpt2WhatAnswer();
                    }
                } else if (questionType === 'where' && this.state.selectedOption === 2) {
                    this.checkOpt2WhereAnswer();
                }
            }
        }
    };

    // Add CSS for feedback overlay dynamically
    const style = document.createElement('style');
    style.textContent = `
        .feedback-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            display: flex; justify-content: center; align-items: center;
            z-index: 1000; font-size: 10rem; pointer-events: none;
        }
        .feedback-overlay.correct { color: var(--success-color); background: rgba(16, 185, 129, 0.1); }
        .feedback-overlay.incorrect { color: var(--error-color); background: rgba(239, 68, 68, 0.1); }
    `;
    document.head.appendChild(style);

    app.init();
});
