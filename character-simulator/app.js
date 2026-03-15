// 데이터 저장소
let characters = [];
let relationships = {}; // { "char1-char2": { affinity: 0, relationship: 0 } }
let interactionHistory = [];
let messageHistory = {}; // { "char1-char2": [messages] }

// 관계 단계 정의
const RELATIONSHIP_STAGES = [
    '얼굴만 아는 사이',
    '서먹함',
    '지인',
    '친구',
    '친한 친구',
    '베스트프렌드',
    '연인'
];

// 관계 단계별 호감도 임계값
const RELATIONSHIP_THRESHOLDS = {
    0: 0,      // 얼굴만 아는 사이
    1: 10,     // 서먹함
    2: 25,     // 지인
    3: 50,     // 친구
    4: 75,     // 친한 친구
    5: 100,    // 베스트프렌드
    6: 150     // 연인
};

// 상호작용 템플릿
const INTERACTION_TEMPLATES = [
    '{char1}와 {char2}는 함께 마트에 장을 보러 갔다.',
    '{char1}와 {char2}는 카페에서 대화를 나누었다.',
    '{char1}와 {char2}는 영화관에서 영화를 함께 봤다.',
    '{char1}와 {char2}는 공원을 산책하며 시간을 보냈다.',
    '{char1}와 {char2}는 식당에서 맛있는 식사를 했다.',
    '{char1}와 {char2}는 도서관에서 함께 공부했다.',
    '{char1}와 {char2}는 쇼핑몰에서 쇼핑을 즐겼다.',
    '{char1}와 {char2}는 운동장에서 운동을 함께 했다.',
    '{char1}와 {char2}는 미술관을 관람했다.',
    '{char1}와 {char2}는 콘서트장에서 공연을 관람했다.',
    '{char1}와 {char2}는 해변에서 일몰을 감상했다.',
    '{char1}와 {char2}는 게임을 함께 즐겼다.',
    '{char1}와 {char2}는 요리를 함께 만들었다.',
    '{char1}와 {char2}는 박물관을 탐방했다.',
    '{char1}와 {char2}는 축제에 참여했다.',
    '{char1}와 {char2}는 등산을 함께 했다.',
    '{char1}와 {char2}는 수영장에서 수영을 했다.',
    '{char1}와 {char2}는 노래방에서 노래를 불렀다.',
    '{char1}와 {char2}는 전시회를 관람했다.',
    '{char1}와 {char2}는 야외에서 피크닉을 즐겼다.'
];

// 특별 이벤트 템플릿
const SPECIAL_EVENTS = [
    {
        situation: '{char1}와 {char2}가 노래방에 왔다. {char1}의 노래에 대해 {char2}는 어떻게 반응할까?',
        choices: [
            { text: '탬버린을 치며 호응한다', personalityMatch: ['활발한', '외향적인', '열정적인'], affinity: [3, 5] },
            { text: '눈을 감고 가만히 감상한다', personalityMatch: ['차분한', '조용한', '신중한'], affinity: [2, 4] },
            { text: '다음으로 내가 부를 노래를 예약한다', personalityMatch: ['적극적인', '리더십', '자신감'], affinity: [4, 6] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 식당에 왔다. {char1}가 음식을 주문할 때 {char2}는 어떻게 할까?',
        choices: [
            { text: '추천 메뉴를 적극적으로 제안한다', personalityMatch: ['친절한', '배려심', '활발한'], affinity: [3, 5] },
            { text: '상대방의 선택을 존중하며 기다린다', personalityMatch: ['차분한', '신중한', '배려심'], affinity: [2, 4] },
            { text: '같은 메뉴를 주문하며 공감한다', personalityMatch: ['공감능력', '친근한', '이타적인'], affinity: [4, 6] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 영화관에 왔다. {char1}가 슬픈 영화를 보고 울고 있다. {char2}는 어떻게 할까?',
        choices: [
            { text: '휴지를 건네주며 위로한다', personalityMatch: ['배려심', '친절한', '공감능력'], affinity: [4, 6] },
            { text: '조용히 옆에서 지켜본다', personalityMatch: ['차분한', '신중한', '조용한'], affinity: [2, 3] },
            { text: '웃긴 이야기로 분위기를 전환한다', personalityMatch: ['유머러스한', '활발한', '긍정적인'], affinity: [3, 5] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 쇼핑몰에 왔다. {char1}가 옷을 고르는 중이다. {char2}는 어떻게 할까?',
        choices: [
            { text: '솔직하게 의견을 제시한다', personalityMatch: ['솔직한', '직설적인', '신뢰할 수 있는'], affinity: [3, 5] },
            { text: '상대방의 선택을 칭찬한다', personalityMatch: ['친절한', '긍정적인', '배려심'], affinity: [2, 4] },
            { text: '다른 옷을 추천하며 함께 고른다', personalityMatch: ['적극적인', '배려심', '활발한'], affinity: [4, 6] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 카페에 왔다. {char1}가 실수로 커피를 엎질렀다. {char2}는 어떻게 할까?',
        choices: [
            { text: '즉시 휴지로 도와준다', personalityMatch: ['배려심', '친절한', '도움을 주는'], affinity: [4, 6] },
            { text: '괜찮다고 안심시킨다', personalityMatch: ['차분한', '배려심', '긍정적인'], affinity: [3, 5] },
            { text: '웃으며 분위기를 밝게 만든다', personalityMatch: ['유머러스한', '활발한', '긍정적인'], affinity: [3, 5] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 공원을 산책 중이다. {char1}가 갑자기 멈춰서 무언가를 바라본다. {char2}는 어떻게 할까?',
        choices: [
            { text: '같이 멈춰서 무엇을 보는지 관심을 보인다', personalityMatch: ['호기심', '공감능력', '친절한'], affinity: [4, 6] },
            { text: '조용히 기다리며 상대방의 시간을 준다', personalityMatch: ['차분한', '배려심', '신중한'], affinity: [2, 4] },
            { text: '무엇을 보는지 물어본다', personalityMatch: ['적극적인', '외향적인', '호기심'], affinity: [3, 5] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 게임을 하고 있다. {char1}가 게임에서 이겼다. {char2}는 어떻게 반응할까?',
        choices: [
            { text: '진심으로 축하하며 박수를 친다', personalityMatch: ['긍정적인', '배려심', '이타적인'], affinity: [4, 6] },
            { text: '다음 게임에서 이기겠다고 선언한다', personalityMatch: ['경쟁심', '자신감', '활발한'], affinity: [2, 4] },
            { text: '게임의 재미있는 부분을 함께 이야기한다', personalityMatch: ['공감능력', '친근한', '유머러스한'], affinity: [3, 5] }
        ]
    },
    {
        situation: '{char1}와 {char2}가 요리를 함께 만들고 있다. {char1}가 요리를 망쳤다. {char2}는 어떻게 할까?',
        choices: [
            { text: '함께 다시 만들어보자고 제안한다', personalityMatch: ['배려심', '협력적인', '긍정적인'], affinity: [4, 6] },
            { text: '괜찮다고 위로하며 다른 요리를 제안한다', personalityMatch: ['친절한', '배려심', '차분한'], affinity: [3, 5] },
            { text: '웃으며 유머러스하게 넘긴다', personalityMatch: ['유머러스한', '긍정적인', '활발한'], affinity: [3, 4] }
        ]
    }
];

// 메시지 답변 템플릿 (성격별)
const MESSAGE_RESPONSES = {
    '친절한': [
        '고마워! 정말 좋은 말이야.',
        '그렇게 말해줘서 기뻐.',
        '항상 고마워, 덕분에 기분이 좋아졌어.',
        '정말 배려심 깊은 말이네, 고마워!'
    ],
    '활발한': [
        '와! 정말 재밌는 얘기네!',
        '그거 완전 좋은 아이디어야!',
        '오늘도 에너지 넘치네! 좋아!',
        '함께 있으면 항상 즐거워!'
    ],
    '차분한': [
        '그렇구나, 이해해.',
        '좋은 생각이네, 천천히 생각해볼게.',
        '그렇게 말하니 마음이 편해져.',
        '차분하게 이야기할 수 있어서 좋아.'
    ],
    '유머러스한': [
        '하하하 그거 완전 웃겨!',
        '너 정말 재밌는 사람이야!',
        '그 말 듣고 웃음이 나왔어 ㅋㅋ',
        '너랑 있으면 항상 웃음이 나네!'
    ],
    '배려심': [
        '그렇게 생각해줘서 고마워.',
        '정말 따뜻한 말이야, 감동이야.',
        '너의 배려가 느껴져, 고마워.',
        '항상 나를 생각해줘서 고마워.'
    ],
    '공감능력': [
        '나도 그렇게 느껴.',
        '완전 공감이 가는 말이야.',
        '너의 마음을 이해할 수 있어.',
        '같은 생각이야, 정말 공감돼.'
    ],
    '외향적인': [
        '와! 정말 멋진 얘기네!',
        '그거 완전 좋아! 더 이야기하자!',
        '너랑 있으면 항상 재밌어!',
        '오늘도 즐거운 하루가 될 것 같아!'
    ],
    '신중한': [
        '좋은 말이야, 한번 생각해볼게.',
        '그렇게 말하니 신중하게 고려해볼게.',
        '조금 더 생각해보고 답할게.',
        '중요한 얘기니까 신중하게 생각해볼게.'
    ],
    '긍정적인': [
        '정말 좋은 생각이야!',
        '항상 긍정적인 너가 좋아!',
        '그렇게 생각하니 기분이 좋아져!',
        '너의 긍정적인 에너지가 전달돼!'
    ],
    '이타적인': [
        '너를 위해서라면 뭐든지 할 수 있어.',
        '너의 행복이 내 행복이야.',
        '항상 너를 먼저 생각하게 돼.',
        '너를 위해 도와줄 수 있어서 기뻐.'
    ]
};

// 로컬 스토리지에서 데이터 로드
function loadData() {
    const savedCharacters = localStorage.getItem('characters');
    const savedRelationships = localStorage.getItem('relationships');
    const savedHistory = localStorage.getItem('interactionHistory');
    const savedMessages = localStorage.getItem('messageHistory');

    if (savedCharacters) {
        characters = JSON.parse(savedCharacters);
    }
    if (savedRelationships) {
        relationships = JSON.parse(savedRelationships);
    }
    if (savedHistory) {
        interactionHistory = JSON.parse(savedHistory);
    }
    if (savedMessages) {
        messageHistory = JSON.parse(savedMessages);
    }
}

// 로컬 스토리지에 데이터 저장
function saveData() {
    localStorage.setItem('characters', JSON.stringify(characters));
    localStorage.setItem('relationships', JSON.stringify(relationships));
    localStorage.setItem('interactionHistory', JSON.stringify(interactionHistory));
    localStorage.setItem('messageHistory', JSON.stringify(messageHistory));
}

// 탭 전환 기능
function switchTab(tabName) {
    // 모든 탭 콘텐츠 숨기기
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // 모든 탭 버튼 비활성화
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active', 'border-b-2', 'border-purple-600');
    });
    
    // 선택된 탭 활성화
    document.getElementById(`content-${tabName}`).classList.remove('hidden');
    document.getElementById(`tab-${tabName}`).classList.add('active', 'border-b-2', 'border-purple-600');
    
    // 탭별 초기화
    if (tabName === 'offline') {
        updateSelectedCharsDisplay();
    } else if (tabName === 'online') {
        renderMessages();
    }
}

// 캐릭터 추가
function addCharacter(characterData) {
    if (characters.length >= 6) {
        alert('캐릭터는 최대 6명까지 추가할 수 있습니다.');
        return false;
    }

    // 성격 키워드 파싱
    const personalityKeywords = characterData.personality
        .split(',')
        .map(k => k.trim())
        .filter(k => k.length > 0)
        .slice(0, 3); // 최대 3개

    const character = {
        id: Date.now().toString(),
        name: characterData.name,
        age: parseInt(characterData.age),
        gender: characterData.gender,
        personality: personalityKeywords,
        job: characterData.job
    };

    characters.push(character);
    saveData();
    renderCharacters();
    updateCharacterSelects();
    return true;
}

// 캐릭터 삭제
function deleteCharacter(characterId) {
    characters = characters.filter(c => c.id !== characterId);
    
    // 관련 관계 데이터 삭제
    const keysToDelete = Object.keys(relationships).filter(key => 
        key.includes(characterId)
    );
    keysToDelete.forEach(key => delete relationships[key]);
    
    // 관련 메시지 데이터 삭제
    const messageKeysToDelete = Object.keys(messageHistory).filter(key => 
        key.includes(characterId)
    );
    messageKeysToDelete.forEach(key => delete messageHistory[key]);
    
    saveData();
    renderCharacters();
    updateCharacterSelects();
    renderRelationships();
    if (document.getElementById('content-online').classList.contains('hidden') === false) {
        renderMessages();
    }
}

// 캐릭터 목록 렌더링
function renderCharacters() {
    const characterList = document.getElementById('characterList');
    
    if (characters.length === 0) {
        characterList.innerHTML = '<p class="text-gray-500 text-center py-4">캐릭터를 추가해주세요</p>';
        return;
    }

    characterList.innerHTML = characters.map(character => `
        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow fade-in">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h3 class="font-bold text-lg text-gray-800">${character.name}</h3>
                    <p class="text-sm text-gray-600">${character.age}세, ${character.gender}</p>
                </div>
                <button onclick="deleteCharacter('${character.id}')" 
                    class="text-red-500 hover:text-red-700 text-sm font-medium">
                    삭제
                </button>
            </div>
            <p class="text-sm text-gray-600 mb-1"><strong>직업:</strong> ${character.job}</p>
            <p class="text-sm text-gray-600">
                <strong>성격:</strong> ${character.personality.join(', ')}
            </p>
        </div>
    `).join('');
}

// 캐릭터 선택 드롭다운 업데이트
function updateCharacterSelects() {
    const select1 = document.getElementById('character1');
    const select2 = document.getElementById('character2');
    const messageSender = document.getElementById('messageSender');
    const messageReceiver = document.getElementById('messageReceiver');
    
    const options = characters.map(c => 
        `<option value="${c.id}">${c.name}</option>`
    ).join('');

    select1.innerHTML = '<option value="">선택하세요</option>' + options;
    select2.innerHTML = '<option value="">선택하세요</option>' + options;
    messageSender.innerHTML = '<option value="">선택하세요</option>' + options;
    messageReceiver.innerHTML = '<option value="">선택하세요</option>' + options;

    // 상호작용 버튼 활성화 체크
    checkInteractButton();
    checkMessageButton();
}

// 상호작용 버튼 활성화 체크
function checkInteractButton() {
    const char1 = document.getElementById('character1').value;
    const char2 = document.getElementById('character2').value;
    const interactBtn = document.getElementById('interactBtn');
    
    if (char1 && char2 && char1 !== char2) {
        interactBtn.disabled = false;
    } else {
        interactBtn.disabled = true;
    }
}

// 메시지 버튼 활성화 체크
function checkMessageButton() {
    const sender = document.getElementById('messageSender').value;
    const receiver = document.getElementById('messageReceiver').value;
    const messageInput = document.getElementById('messageInput');
    const messageInputContainer = document.getElementById('messageInputContainer');
    const sendBtn = document.getElementById('sendMessageBtn');
    
    if (sender && receiver && sender !== receiver) {
        messageInput.disabled = false;
        messageInputContainer.classList.remove('disabled:bg-gray-50', 'disabled:opacity-60');
        messageInputContainer.classList.add('bg-white', 'focus-within:ring-2', 'focus-within:ring-purple-500');
        if (messageInput.value.trim()) {
            sendBtn.disabled = false;
        } else {
            sendBtn.disabled = true;
        }
    } else {
        messageInput.disabled = true;
        messageInputContainer.classList.add('disabled:bg-gray-50', 'disabled:opacity-60');
        messageInputContainer.classList.remove('bg-white', 'focus-within:ring-2', 'focus-within:ring-purple-500');
        sendBtn.disabled = true;
    }
}

// 선택된 캐릭터 표시 업데이트
function updateSelectedCharsDisplay() {
    const char1Id = document.getElementById('character1').value;
    const char2Id = document.getElementById('character2').value;
    const display = document.getElementById('selectedChars');
    
    if (char1Id && char2Id && char1Id !== char2Id) {
        const char1 = characters.find(c => c.id === char1Id);
        const char2 = characters.find(c => c.id === char2Id);
        display.textContent = `${char1.name} ↔ ${char2.name}`;
    } else {
        display.textContent = '캐릭터 설정 탭에서 캐릭터를 선택해주세요';
    }
}

// 관계 키 생성 (항상 동일한 순서로)
function getRelationshipKey(id1, id2) {
    return [id1, id2].sort().join('-');
}

// 특별 이벤트 발생 확률 (30%)
const SPECIAL_EVENT_CHANCE = 0.3;

// 캐릭터 성격과 선택지 매칭 점수 계산
function calculatePersonalityMatch(character, choice) {
    let matchScore = 0;
    character.personality.forEach(personality => {
        if (choice.personalityMatch.some(match => personality.includes(match) || match.includes(personality))) {
            matchScore += 1;
        }
    });
    return matchScore;
}

// 특별 이벤트 선택지 생성 (캐릭터 성격에 맞게)
function generateChoicesForEvent(event, character) {
    // 각 선택지에 대해 성격 매칭 점수 계산
    const choicesWithScore = event.choices.map(choice => ({
        ...choice,
        matchScore: calculatePersonalityMatch(character, choice)
    }));
    
    // 매칭 점수가 높은 순으로 정렬 (성격에 맞는 선택지가 앞에 오도록)
    choicesWithScore.sort((a, b) => b.matchScore - a.matchScore);
    
    return choicesWithScore;
}

// 특별 이벤트 모달 표시
function showSpecialEventModal(event, char1, char2) {
    // 모달 HTML 생성
    const modal = document.createElement('div');
    modal.id = 'specialEventModal';
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'bg-white rounded-xl shadow-2xl p-6 max-w-md w-full mx-4 fade-in';
    modalContent.innerHTML = `
        <h3 class="text-2xl font-bold text-gray-800 mb-4">✨ 특별 이벤트</h3>
        <p class="text-gray-700 mb-6 text-lg">${event.situation}</p>
        <div class="space-y-3" id="eventChoices">
            ${event.choices.map((choice, index) => `
                <button 
                    class="w-full text-left border-2 border-gray-300 rounded-lg p-4 hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 choice-btn"
                    data-choice-index="${index}">
                    <span class="font-medium text-gray-800">${index + 1}. ${choice.text}</span>
                </button>
            `).join('')}
        </div>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // 현재 이벤트 데이터 저장
    window.currentSpecialEvent = {
        event: event,
        char1: char1,
        char2: char2
    };
    
    // 선택지 버튼에 이벤트 리스너 추가
    const choiceButtons = modalContent.querySelectorAll('.choice-btn');
    choiceButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            const selectedChoice = event.choices[index];
            handleChoiceSelection(index, selectedChoice, event, char1, char2);
        });
    });
}

// 선택지 선택 처리
function handleChoiceSelection(choiceIndex, selectedChoice, event, char1, char2) {
    const modal = document.getElementById('specialEventModal');
    
    if (!modal || !event || !char1 || !char2) {
        if (modal) modal.remove();
        return;
    }
    
    // 호감도 증감 계산 (랜덤 범위 내)
    const affinityChange = selectedChoice.affinity[0] + 
        Math.floor(Math.random() * (selectedChoice.affinity[1] - selectedChoice.affinity[0] + 1));
    
    // 관계 데이터 업데이트
    const relKey = getRelationshipKey(char1.id, char2.id);
    if (!relationships[relKey]) {
        relationships[relKey] = {
            char1Id: char1.id,
            char2Id: char2.id,
            affinity: 0,
            relationship: 0
        };
    }
    
    relationships[relKey].affinity += affinityChange;
    
    // 관계 단계 업데이트
    updateRelationshipStage(relKey);
    
    // 상호작용 기록 저장
    const interactionRecord = {
        id: Date.now().toString(),
        char1Id: char1.id,
        char2Id: char2.id,
        char1Name: char1.name,
        char2Name: char2.name,
        interaction: event.situation,
        choice: selectedChoice.text,
        affinityGain: affinityChange,
        isSpecialEvent: true,
        timestamp: new Date().toLocaleString('ko-KR')
    };
    
    interactionHistory.unshift(interactionRecord);
    if (interactionHistory.length > 50) {
        interactionHistory = interactionHistory.slice(0, 50);
    }
    
    saveData();
    renderInteractionLog();
    renderRelationships();
    
    // 모달 제거
    modal.remove();
    window.currentSpecialEvent = null;
    
    // 결과 메시지
    const changeText = affinityChange > 0 ? `+${affinityChange}` : `${affinityChange}`;
    showNotification(
        `${char1.name}와 ${char2.name}의 호감도가 ${changeText} 변화했습니다! (선택: ${selectedChoice.text})`,
        affinityChange >= 4 ? 'success' : 'info'
    );
}

// 상호작용 실행
function executeInteraction() {
    const char1Id = document.getElementById('character1').value;
    const char2Id = document.getElementById('character2').value;

    if (!char1Id || !char2Id || char1Id === char2Id) {
        alert('서로 다른 두 명의 캐릭터를 선택해주세요.');
        return;
    }

    const char1 = characters.find(c => c.id === char1Id);
    const char2 = characters.find(c => c.id === char2Id);

    if (!char1 || !char2) {
        alert('캐릭터를 찾을 수 없습니다.');
        return;
    }

    // 특별 이벤트 발생 여부 결정 (30% 확률)
    const isSpecialEvent = Math.random() < SPECIAL_EVENT_CHANCE;
    
    if (isSpecialEvent && SPECIAL_EVENTS.length > 0) {
        // 특별 이벤트 발생
        const randomEvent = SPECIAL_EVENTS[Math.floor(Math.random() * SPECIAL_EVENTS.length)];
        const eventSituation = randomEvent.situation
            .replace('{char1}', char1.name)
            .replace('{char2}', char2.name);
        
        // char2의 성격에 맞는 선택지 생성
        const personalizedChoices = generateChoicesForEvent(randomEvent, char2);
        const personalizedEvent = {
            ...randomEvent,
            situation: eventSituation,
            choices: personalizedChoices
        };
        
        showSpecialEventModal(personalizedEvent, char1, char2);
    } else {
        // 일반 상호작용
        const template = INTERACTION_TEMPLATES[Math.floor(Math.random() * INTERACTION_TEMPLATES.length)];
        const interaction = template
            .replace('{char1}', char1.name)
            .replace('{char2}', char2.name);

        // 호감도 증가 (1-5 랜덤)
        const affinityGain = Math.floor(Math.random() * 5) + 1;

        // 관계 데이터 업데이트
        const relKey = getRelationshipKey(char1Id, char2Id);
        if (!relationships[relKey]) {
            relationships[relKey] = {
                char1Id: char1Id,
                char2Id: char2Id,
                affinity: 0,
                relationship: 0
            };
        }

        relationships[relKey].affinity += affinityGain;

        // 관계 단계 업데이트
        updateRelationshipStage(relKey);

        // 상호작용 기록 저장
        const interactionRecord = {
            id: Date.now().toString(),
            char1Id: char1Id,
            char2Id: char2Id,
            char1Name: char1.name,
            char2Name: char2.name,
            interaction: interaction,
            affinityGain: affinityGain,
            isSpecialEvent: false,
            timestamp: new Date().toLocaleString('ko-KR')
        };

        interactionHistory.unshift(interactionRecord);
        if (interactionHistory.length > 50) {
            interactionHistory = interactionHistory.slice(0, 50);
        }

        saveData();
        renderInteractionLog();
        renderRelationships();

        // 성공 메시지
        showNotification(`${char1.name}와 ${char2.name}의 호감도가 +${affinityGain} 증가했습니다!`);
    }
}

// 관계 단계 업데이트
function updateRelationshipStage(relKey) {
    const rel = relationships[relKey];
    const currentAffinity = rel.affinity;

    // 현재 호감도에 맞는 관계 단계 찾기
    let newStage = 0;
    for (let stage = RELATIONSHIP_STAGES.length - 1; stage >= 0; stage--) {
        if (currentAffinity >= RELATIONSHIP_THRESHOLDS[stage]) {
            newStage = stage;
            break;
        }
    }

    // 관계 단계가 올라갔는지 확인
    if (newStage > rel.relationship) {
        rel.relationship = newStage;
        const char1 = characters.find(c => c.id === rel.char1Id);
        const char2 = characters.find(c => c.id === rel.char2Id);
        showNotification(
            `🎉 ${char1.name}와 ${char2.name}의 관계가 "${RELATIONSHIP_STAGES[newStage]}"로 발전했습니다!`,
            'success'
        );
    }
}

// 상호작용 로그 렌더링
function renderInteractionLog() {
    const logContainer = document.getElementById('interactionLog');
    
    if (interactionHistory.length === 0) {
        logContainer.innerHTML = '<p class="text-gray-500 text-center py-4">상호작용을 실행하면 기록이 표시됩니다</p>';
        return;
    }

    logContainer.innerHTML = interactionHistory.map(record => {
        const relKey = getRelationshipKey(record.char1Id, record.char2Id);
        const rel = relationships[relKey] || { affinity: 0, relationship: 0 };
        const isSpecial = record.isSpecialEvent || false;
        const choiceText = record.choice ? `<p class="text-sm text-purple-600 font-medium mt-1">선택: ${record.choice}</p>` : '';
        
        return `
            <div class="border ${isSpecial ? 'border-purple-300 bg-purple-50' : 'border-gray-200 bg-gray-50'} rounded-lg p-4 fade-in">
                <div class="flex justify-between items-start mb-2">
                    <div class="flex-1">
                        ${isSpecial ? '<span class="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded mb-2">특별 이벤트</span>' : ''}
                        <p class="text-gray-800 font-medium mb-1">${record.interaction}</p>
                        ${choiceText}
                        <p class="text-sm text-gray-500 mt-1">${record.timestamp}</p>
                    </div>
                    <div class="ml-4 text-right">
                        <p class="text-sm font-semibold ${record.affinityGain > 0 ? 'text-green-600' : 'text-red-600'}">
                            ${record.affinityGain > 0 ? '+' : ''}${record.affinityGain}
                        </p>
                        <p class="text-xs text-gray-500">호감도: ${rel.affinity}</p>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 관계 현황 렌더링
function renderRelationships() {
    const statusContainer = document.getElementById('relationshipStatus');
    
    const relationshipEntries = Object.values(relationships);
    
    if (relationshipEntries.length === 0) {
        statusContainer.innerHTML = '<p class="text-gray-500 text-center py-4">관계가 형성되면 표시됩니다</p>';
        return;
    }

    statusContainer.innerHTML = relationshipEntries.map(rel => {
        const char1 = characters.find(c => c.id === rel.char1Id);
        const char2 = characters.find(c => c.id === rel.char2Id);
        
        if (!char1 || !char2) return '';

        const relationshipStage = RELATIONSHIP_STAGES[rel.relationship];
        const nextStage = rel.relationship < RELATIONSHIP_STAGES.length - 1 
            ? RELATIONSHIP_STAGES[rel.relationship + 1] 
            : null;
        const nextThreshold = nextStage ? RELATIONSHIP_THRESHOLDS[rel.relationship + 1] : null;
        const progress = nextThreshold 
            ? Math.min((rel.affinity / nextThreshold) * 100, 100) 
            : 100;

        return `
            <div class="border border-gray-200 rounded-lg p-4 bg-gradient-to-r from-white to-gray-50 fade-in">
                <div class="flex justify-between items-center mb-3">
                    <h3 class="font-bold text-lg text-gray-800">
                        ${char1.name} ↔ ${char2.name}
                    </h3>
                    <span class="relationship-${rel.relationship} font-semibold text-sm">
                        ${relationshipStage}
                    </span>
                </div>
                <div class="mb-2">
                    <div class="flex justify-between text-sm text-gray-600 mb-1">
                        <span>호감도: ${rel.affinity}</span>
                        ${nextStage ? `<span>다음 단계까지: ${nextThreshold - rel.affinity}</span>` : '<span>최대 단계 달성!</span>'}
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-300" 
                             style="width: ${progress}%"></div>
                    </div>
                </div>
                ${nextStage ? `<p class="text-xs text-gray-500">다음 단계: ${nextStage}</p>` : ''}
            </div>
        `;
    }).join('');
}

// 캐릭터 성격에 맞는 메시지 답변 생성 (개선된 버전)
function generateMessageResponse(receiver, message) {
    // 메시지 내용 분석
    const lowerMessage = message.toLowerCase();
    
    // 성격 키워드에 맞는 답변 템플릿 찾기
    let matchedResponses = [];
    let personalityTraits = [];
    
    receiver.personality.forEach(personality => {
        personalityTraits.push(personality);
        // 성격 키워드와 매칭되는 답변 템플릿 찾기
        Object.keys(MESSAGE_RESPONSES).forEach(key => {
            if (personality.includes(key) || key.includes(personality)) {
                matchedResponses = matchedResponses.concat(MESSAGE_RESPONSES[key]);
            }
        });
    });
    
    // 매칭된 답변이 없으면 기본 답변 사용
    if (matchedResponses.length === 0) {
        matchedResponses = [
            '그렇구나, 이해해.',
            '좋은 말이야.',
            '고마워.',
            '그렇게 생각하니 좋아.'
        ];
    }
    
    // 메시지 내용에 따른 상황별 답변 생성
    let response = '';
    
    // 감사 표현
    if (lowerMessage.includes('고마워') || lowerMessage.includes('감사') || lowerMessage.includes('thanks')) {
        if (personalityTraits.some(t => t.includes('친절한') || t.includes('배려심'))) {
            response = '천만에! 별 말씀을. 언제든지 도와줄 수 있어.';
        } else if (personalityTraits.some(t => t.includes('차분한') || t.includes('신중한'))) {
            response = '괜찮아, 당연한 일이야.';
        } else {
            response = '천만에! 별 말씀을.';
        }
    }
    // 사과 표현
    else if (lowerMessage.includes('미안') || lowerMessage.includes('죄송') || lowerMessage.includes('sorry')) {
        if (personalityTraits.some(t => t.includes('배려심') || t.includes('친절한'))) {
            response = '괜찮아, 전혀 신경 쓰지 마. 이해해.';
        } else if (personalityTraits.some(t => t.includes('유머러스한') || t.includes('활발한'))) {
            response = '하하 괜찮아! 그런 일 누구한테나 있어.';
        } else {
            response = '괜찮아, 신경 쓰지 마.';
        }
    }
    // 사랑/좋아 표현
    else if (lowerMessage.includes('사랑') || lowerMessage.includes('좋아') || lowerMessage.includes('love') || lowerMessage.includes('like')) {
        if (personalityTraits.some(t => t.includes('활발한') || t.includes('외향적인'))) {
            response = '와! 나도 완전 그렇게 생각해! 정말 기뻐!';
        } else if (personalityTraits.some(t => t.includes('차분한') || t.includes('신중한'))) {
            response = '나도 그렇게 생각해. 고마워.';
        } else if (personalityTraits.some(t => t.includes('배려심') || t.includes('이타적인'))) {
            response = '그렇게 말해줘서 정말 고마워. 나도 너를 소중하게 생각해.';
        } else {
            response = '나도 그렇게 생각해.';
        }
    }
    // 질문 (물음표 포함)
    else if (message.includes('?') || message.includes('？')) {
        if (personalityTraits.some(t => t.includes('활발한') || t.includes('외향적인'))) {
            response = '좋은 질문이야! 생각해보니...';
        } else if (personalityTraits.some(t => t.includes('신중한') || t.includes('차분한'))) {
            response = '음... 한번 생각해볼게.';
        } else {
            response = '그렇구나, 생각해볼게.';
        }
    }
    // 인사
    else if (lowerMessage.includes('안녕') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        if (personalityTraits.some(t => t.includes('활발한') || t.includes('외향적인'))) {
            response = '안녕! 오늘도 좋은 하루 보내고 있어?';
        } else if (personalityTraits.some(t => t.includes('차분한'))) {
            response = '안녕, 잘 지내고 있어?';
        } else {
            response = '안녕!';
        }
    }
    // 약속/만남 제안
    else if (lowerMessage.includes('만나') || lowerMessage.includes('만날') || lowerMessage.includes('약속') || lowerMessage.includes('시간')) {
        if (personalityTraits.some(t => t.includes('활발한') || t.includes('적극적인'))) {
            response = '좋아! 언제 만날까? 기대돼!';
        } else if (personalityTraits.some(t => t.includes('신중한'))) {
            response = '음, 일정 확인해보고 알려줄게.';
        } else {
            response = '좋아, 만나자!';
        }
    }
    // 기본 답변 (성격에 맞게)
    else {
        response = matchedResponses[Math.floor(Math.random() * matchedResponses.length)];
        
        // 메시지 길이에 따라 답변 길이 조절
        if (message.length < 10) {
            // 짧은 메시지에는 짧게 답변
            if (personalityTraits.some(t => t.includes('활발한'))) {
                response = '응!';
            } else if (personalityTraits.some(t => t.includes('차분한'))) {
                response = '그렇구나.';
            } else {
                response = '알겠어.';
            }
        } else if (message.length > 50) {
            // 긴 메시지에는 좀 더 자세히 답변
            if (personalityTraits.some(t => t.includes('공감능력') || t.includes('배려심'))) {
                response += ' 정말 공감이 가는 말이야.';
            }
        }
    }
    
    // 100자 이내로 제한
    if (response.length > 100) {
        response = response.substring(0, 97) + '...';
    }
    
    // 답변이 비어있으면 기본 답변 사용
    if (!response || response.trim().length === 0) {
        response = matchedResponses[Math.floor(Math.random() * matchedResponses.length)];
    }
    
    return response;
}

// 메시지 전송
function sendMessage() {
    const senderId = document.getElementById('messageSender').value;
    const receiverId = document.getElementById('messageReceiver').value;
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (!senderId || !receiverId || senderId === receiverId || !message) {
        return;
    }
    
    const sender = characters.find(c => c.id === senderId);
    const receiver = characters.find(c => c.id === receiverId);
    
    if (!sender || !receiver) {
        return;
    }
    
    // 메시지 키 생성
    const messageKey = getRelationshipKey(senderId, receiverId);
    
    // 메시지 히스토리 초기화
    if (!messageHistory[messageKey]) {
        messageHistory[messageKey] = [];
    }
    
    // 보낸 메시지 저장
    const sentMessage = {
        id: Date.now().toString(),
        senderId: senderId,
        receiverId: receiverId,
        senderName: sender.name,
        receiverName: receiver.name,
        message: message,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        isUser: true
    };
    
    messageHistory[messageKey].push(sentMessage);
    
    // 상대방의 자동 답변 생성 (약간의 지연 후)
    setTimeout(() => {
        const response = generateMessageResponse(receiver, message);
        
        const receivedMessage = {
            id: (Date.now() + 1).toString(),
            senderId: receiverId,
            receiverId: senderId,
            senderName: receiver.name,
            receiverName: sender.name,
            message: response,
            timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
            isUser: false
        };
        
        messageHistory[messageKey].push(receivedMessage);
        
        // 호감도 증가 (메시지 주고받기로 1-3 랜덤)
        const affinityGain = Math.floor(Math.random() * 3) + 1;
        
        const relKey = getRelationshipKey(senderId, receiverId);
        if (!relationships[relKey]) {
            relationships[relKey] = {
                char1Id: senderId,
                char2Id: receiverId,
                affinity: 0,
                relationship: 0
            };
        }
        
        relationships[relKey].affinity += affinityGain;
        updateRelationshipStage(relKey);
        
        saveData();
        renderMessages();
        renderRelationships();
        
        showNotification(`${sender.name}와 ${receiver.name}의 호감도가 +${affinityGain} 증가했습니다!`);
    }, 1000);
    
    // 입력 필드 초기화
    messageInput.value = '';
    checkMessageButton();
    
    // 메시지 영역 업데이트
    renderMessages();
    saveData();
}

// 메시지 렌더링 (카카오톡 스타일)
function renderMessages() {
    const messageArea = document.getElementById('messageArea');
    const senderId = document.getElementById('messageSender').value;
    const receiverId = document.getElementById('messageReceiver').value;
    
    if (!senderId || !receiverId || senderId === receiverId) {
        messageArea.innerHTML = '<p class="text-gray-500 text-center py-8">캐릭터를 선택하고 메시지를 보내보세요</p>';
        return;
    }
    
    const messageKey = getRelationshipKey(senderId, receiverId);
    const messages = messageHistory[messageKey] || [];
    
    if (messages.length === 0) {
        messageArea.innerHTML = '<p class="text-gray-500 text-center py-8">아직 메시지가 없습니다. 첫 메시지를 보내보세요!</p>';
        return;
    }
    
    const sender = characters.find(c => c.id === senderId);
    const receiver = characters.find(c => c.id === receiverId);
    
    // 메시지를 그룹화 (같은 사람이 연속으로 보낸 메시지는 묶음)
    let groupedMessages = [];
    let currentGroup = null;
    
    messages.forEach((msg, index) => {
        const isSent = msg.senderId === senderId;
        const prevMsg = index > 0 ? messages[index - 1] : null;
        
        // 이전 메시지와 같은 사람이 보냈고, 시간 차이가 5분 이내면 같은 그룹
        const isSameSender = prevMsg && prevMsg.senderId === msg.senderId;
        const timeDiff = prevMsg ? new Date(`2000-01-01 ${msg.timestamp}`) - new Date(`2000-01-01 ${prevMsg.timestamp}`) : Infinity;
        const isSameGroup = isSameSender && timeDiff < 300000; // 5분 = 300000ms
        
        if (isSameGroup && currentGroup) {
            currentGroup.messages.push(msg);
        } else {
            if (currentGroup) {
                groupedMessages.push(currentGroup);
            }
            currentGroup = {
                senderId: msg.senderId,
                senderName: msg.senderName,
                isSent: isSent,
                messages: [msg]
            };
        }
    });
    
    if (currentGroup) {
        groupedMessages.push(currentGroup);
    }
    
    messageArea.innerHTML = groupedMessages.map(group => {
        const isSent = group.isSent;
        return `
            <div class="flex ${isSent ? 'justify-end' : 'justify-start'} mb-2 fade-in">
                <div class="flex flex-col ${isSent ? 'items-end' : 'items-start'} max-w-[75%]">
                    ${!isSent ? `<span class="text-xs text-gray-500 mb-1 px-2">${group.senderName}</span>` : ''}
                    <div class="flex flex-col gap-1">
                        ${group.messages.map(msg => `
                            <div class="${isSent ? 'bg-purple-500 text-white' : 'bg-white border border-gray-200 text-gray-800'} rounded-2xl ${isSent ? 'rounded-tr-sm' : 'rounded-tl-sm'} px-4 py-2 shadow-sm max-w-full">
                                <p class="text-sm whitespace-pre-wrap break-words">${msg.message}</p>
                            </div>
                        `).join('')}
                    </div>
                    <span class="text-xs text-gray-400 mt-1 px-2">${group.messages[group.messages.length - 1].timestamp}</span>
                </div>
            </div>
        `;
    }).join('');
    
    // 스크롤을 맨 아래로
    setTimeout(() => {
        messageArea.scrollTop = messageArea.scrollHeight;
    }, 100);
}

// 알림 표시
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 bg-white border-l-4 ${
        type === 'success' ? 'border-green-500' : 'border-blue-500'
    } rounded-lg shadow-lg p-4 z-50 fade-in`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 이벤트 리스너 설정
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderCharacters();
    updateCharacterSelects();
    renderInteractionLog();
    renderRelationships();

    // 탭 전환
    document.getElementById('tab-characters').addEventListener('click', () => switchTab('characters'));
    document.getElementById('tab-offline').addEventListener('click', () => switchTab('offline'));
    document.getElementById('tab-online').addEventListener('click', () => switchTab('online'));

    // 폼 제출
    document.getElementById('characterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            gender: document.getElementById('gender').value,
            personality: document.getElementById('personality').value,
            job: document.getElementById('job').value
        };

        if (addCharacter(formData)) {
            e.target.reset();
            showNotification('캐릭터가 추가되었습니다!', 'success');
        }
    });

    // 캐릭터 선택 변경
    document.getElementById('character1').addEventListener('change', () => {
        checkInteractButton();
        updateSelectedCharsDisplay();
    });
    document.getElementById('character2').addEventListener('change', () => {
        checkInteractButton();
        updateSelectedCharsDisplay();
    });

    // 상호작용 버튼
    document.getElementById('interactBtn').addEventListener('click', executeInteraction);

    // 메시지 관련 이벤트
    document.getElementById('messageSender').addEventListener('change', () => {
        checkMessageButton();
        renderMessages();
    });
    document.getElementById('messageReceiver').addEventListener('change', () => {
        checkMessageButton();
        renderMessages();
    });
    document.getElementById('messageInput').addEventListener('input', checkMessageButton);
    document.getElementById('messageInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !document.getElementById('sendMessageBtn').disabled) {
            sendMessage();
        }
    });
    document.getElementById('sendMessageBtn').addEventListener('click', sendMessage);
});

// 전역 함수로 노출 (HTML에서 호출하기 위해)
window.deleteCharacter = deleteCharacter;
