// 지식 데이터베이스
const knowledgeBase = {
    boyle: {
        name: '로버트 보일',
        era: '17세기',
        voice: 'formal_old',
        qa: [
            {
                keywords: ['정의', '산', '어떻게', '뭐', '무엇'],
                answer: '산은 특정한 관찰 가능한 성질을 가진 물질입니다. 신맛, 금속과의 반응, 리트머스 종이를 붉게 하는 성질 말입니다. 이러한 성질들이 모여 우리는 어떤 물질을 산으로 분류할 수 있습니다.',
                visual: '레몬 신맛, 금속 반응, 리트머스 종이 색 변화'
            },
            {
                keywords: ['이전', '차이', '다른', '새로운'],
                answer: '이전 연구자들은 산을 막연한 성질로만 묘사했습니다. 저는 실험과 관찰을 통해 산이 공통으로 가지고 있는 구체적인 성질들을 찾아내고자 했습니다. 추상이 아닌 관찰 가능한 사실에 기초한 분류, 이것이 저의 방식입니다.',
                visual: '🔬 실험 도구와 관찰 기록'
            },
            {
                keywords: ['왜', '원인', '근본', '이유', '그래서'],
                answer: '솔직히 말씀드리면, 저는 "어떤 물질이 산인가"는 찾아냈으나 "왜 산성을 띠는가"라는 근본적 원인은 규명하지 못했습니다. 하지만 이것은 과학의 한계이자 발전 과정입니다. 제 발견이 다음 세대의 과학자들에게 새로운 질문을 던져줄 것이라 믿습니다.',
                visual: '❓ 미지의 영역을 향한 손가락'
            },
            {
                keywords: ['완벽', '완전', '모든'],
                answer: '하나의 설명이 모든 것을 해결할 필요는 없습니다. 오히려 새로운 질문이 다음 연구를 만들고, 과학은 그렇게 발전하는 것 아닐까요? 제 이론의 불완전함이 자산인 것입니다.',
                visual: '🔗 연쇄적으로 이어지는 발전 과정'
            }
        ]
    },
    arrhenius: {
        name: '스반테 아레니우스',
        era: '1884년',
        voice: 'formal_modern',
        qa: [
            {
                keywords: ['새로운', '정의', '이온', '설명'],
                answer: '보일의 시대 이후 우리는 한 가지 중요한 발견을 했습니다. 물속에서 물질이 이온으로 분리된다는 것입니다! 산은 단순한 성질이 아니라, 수용액에서 H⁺ 이온을 만드는 물질입니다. 염기는 반대로 OH⁻를 만듭니다. 이것이 화학의 미세한 진실입니다.',
                visual: '💧 물속 H⁺ 이온 해리 애니메이션'
            },
            {
                keywords: ['이온', '왜', '보이지', '생각'],
                answer: '눈에 보이는 변화 너머의 미세한 변화를 이해해야 물질의 성질을 깊게 설명할 수 있다고 믿었습니다. 우리는 직접 볼 수 없지만 수학과 실험으로 그들의 존재를 증명할 수 있습니다. 이것이 근대 화학의 혁신입니다.',
                visual: '🔬 현미경을 넘어 원자 수준으로'
            },
            {
                keywords: ['중화', '반응', 'H+', 'OH-'],
                answer: '중화 반응은 매우 우아합니다. 산의 H⁺와 염기의 OH⁻가 만나 물(H₂O)을 만드는 과정입니다. H⁺ + OH⁻ → H₂O. 이 간단한 이온 반응이 바로 산성과 염기성이 서로 상쇄되는 이유입니다!',
                visual: 'H⁺ + OH⁻ → H₂O 중화 반응 애니메이션'
            },
            {
                keywords: ['암모니아', '한계', '문제'],
                answer: '네, 제 이론의 한계를 인정합니다. 암모니아는 물속에서 OH⁻를 만들지 않는데도 염기 성질을 보입니다. 하지만 이것은 이론이 틀렸다는 의미가 아니라, 더 깊이 있는 설명이 필요하다는 신호입니다. 이 한계가 다음 세대의 과학자들에게 영감을 주었을 것입니다.',
                visual: '⚠️ NH₃ 암모니아의 미스터리'
            }
        ]
    },
    bronsted: {
        name: '브뢴스테드 & 로우리',
        era: '1923년',
        voice: 'analytical',
        qa: [
            {
                keywords: ['왜', '새로운', '정의', '필요'],
                answer: '아레니우스 이론은 우수하지만 두 가지 한계가 있습니다. 첫째, 수용액에만 국한됩니다. 둘째, 암모니아처럼 OH⁻를 직접 만들지 않는 염기를 설명하지 못합니다. 우리는 더 근본적인 원리를 찾아야 했습니다. 그것이 바로 양성자(H⁺) 이동입니다.',
                visual: '🔄 아레니우스 → 브뢴스테드 패러다임 전환'
            },
            {
                keywords: ['산', '염기', '구분', '기준', 'H+'],
                answer: '산은 H⁺를 주는 물질입니다. 염기는 H⁺를 받는 물질입니다. 이것이 핵심입니다. 산성도가 염기성도가 아니라 "양성자 공여체"와 "양성자 수용체"의 관점으로 정의하면, 물 밖에서도, 아무리 이상한 반응도 명확히 설명할 수 있습니다.',
                visual: 'H⁺ 양성자의 이동: 산 → 염기'
            },
            {
                keywords: ['암모니아', 'NH3', 'NH4+', '해결', '설명'],
                answer: '암모니아 문제가 명확히 풀렸습니다! 암모니아(NH₃)는 물에서 H⁺를 받아 암모늄 이온(NH₄⁺)이 됩니다. H⁺를 받는 물질이므로 우리의 정의에 따라 명백한 염기입니다. 아레니우스가 놓쳤던 부분을 우리가 보완할 수 있었던 것입니다.',
                visual: 'NH₃ + H⁺ → NH₄⁺ 암모니아 양성자 수용'
            },
            {
                keywords: ['아레니우스', '틀렸나', '이전', '이론'],
                answer: '아니요, 아레니우스 이론이 틀린 것이 아닙니다. 그것은 틀린 게 아니라 특정 상황(수용액)에서 유효한 이론을 더 넓은 범위로 "확장"한 것입니다. 과학의 발전은 이전 이론을 배척하는 것이 아니라, 그 범위를 확대하는 과정입니다.',
                visual: '📈 축소 집합에서 확대 집합으로'
            }
        ]
    },
    lewis: {
        name: '길버트 루이스',
        era: '1923년',
        voice: 'visionary',
        qa: [
            {
                keywords: ['왜', '또', '새로운', '정의'],
                answer: '브뢴스테드-로우리 정의도 훌륭하지만, 여전히 H⁺이 반드시 이동해야 합니다. 하지만 화학 반응 중에는 H⁺가 직접 이동하지 않는 산·염기 반응도 많습니다! 우리는 더 근본적인 수준에서 설명할 필요가 있습니다. 그것이 바로 전자쌍입니다.',
                visual: '⚛️ H⁺에서 전자쌍으로의 깊이 있는 관점'
            },
            {
                keywords: ['루이스', '정의', '전자', '쌍', '산', '염기'],
                answer: '여기가 핵심입니다. 산은 전자쌍을 받는 물질입니다. 염기는 전자쌍을 주는 물질입니다. 이 정의는 이전의 모든 산·염기 반응을 포함하면서도, H⁺가 없는 반응까지도 설명할 수 있습니다. 화학의 본질은 전자에 있습니다.',
                visual: '💎 전자쌍(루이스 점)의 이동'
            },
            {
                keywords: ['차이', '다른', 'H+', '없어도', '기존'],
                answer: 'H⁺가 없어도 산·염기 반응을 전자 수준에서 근본적으로 이해하고 설명할 수 있다는 것이 가장 큰 차이입니다. 예를 들어 BF₃는 H⁺를 포함하지 않지만 전자쌍을 받으므로 우리 정의에 따르면 명백한 산입니다. 이것이 화학 관점의 진정한 확장입니다.',
                visual: '🔮 분자 궤도와 전자쌍 상호작용'
            },
            {
                keywords: ['완벽', '최종', '끝', '완전'],
                answer: '현재로서 우리의 정의가 가장 넓은 범위를 설명합니다. 하지만 과학은 언제나 새로운 현상을 만나며 발전합니다. 미래 과학자들은 우리조차 상상하지 못한 관점에서 산과 염기를 설명할지도 모릅니다. 과학의 아름다움은 그 무한한 가능성에 있습니다.',
                visual: '🌟 미지의 과학 영역을 향한 여행'
            }
        ]
    }
};

// 상태 관리
let currentScientist = null;

// DOM 요소 선택
const selectionScreen = document.getElementById('selectionScreen');
const chatScreen = document.getElementById('chatScreen');
const scientistCards = document.querySelectorAll('.scientist-card');
const backBtn = document.getElementById('backBtn');
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const scientistNameEl = document.getElementById('scientistName');
const scientistEraEl = document.getElementById('scientistEra');
const visualArea = document.getElementById('visualArea');

// 과학자 선택 이벤트
scientistCards.forEach(card => {
    card.addEventListener('click', () => {
        currentScientist = card.dataset.scientist;
        selectScientist(currentScientist);
    });
});

// 과학자 선택 함수
function selectScientist(scientist) {
    const info = knowledgeBase[scientist];
    scientistNameEl.textContent = info.name;
    scientistEraEl.textContent = info.era;

    selectionScreen.classList.remove('active');
    chatScreen.classList.add('active');

    chatMessages.innerHTML = '';
    addMessage('scientist', `안녕하세요. 저는 ${info.name}입니다. 산과 염기에 대해 저의 관점에서 설명해드리겠습니다. 궁금한 점을 편하게 물어봐 주세요.`);
}

// 돌아가기 버튼
backBtn.addEventListener('click', () => {
    chatScreen.classList.remove('active');
    selectionScreen.classList.add('active');
    currentScientist = null;
    chatMessages.innerHTML = '';
});

// 메시지 추가 함수
function addMessage(role, content, visual = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    // visual 마커 처리
    if (visual) {
        contentDiv.innerHTML = content + `<div class="visual-marker">[Visual: ${visual}]</div>`;
    } else {
        contentDiv.textContent = content;
    }

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);

    // 자동 스크롤
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // visual 업데이트
    if (visual) {
        updateVisualArea(visual);
    }
}

// 시각화 영역 업데이트
function updateVisualArea(visual) {
    visualArea.textContent = '📊 ' + visual;
}

// 질문 매칭 함수 (유연한 키워드 매칭)
function matchQuestion(userMessage) {
    const scientist = knowledgeBase[currentScientist];
    const userLower = userMessage.toLowerCase();

    // 각 Q&A 항목의 키워드와 일치도 계산
    let bestMatch = null;
    let bestScore = 0;

    scientist.qa.forEach(item => {
        let score = 0;
        item.keywords.forEach(keyword => {
            if (userLower.includes(keyword)) {
                score += 1;
            }
        });

        if (score > bestScore) {
            bestScore = score;
            bestMatch = item;
        }
    });

    // 최소 1개 키워드 매칭 필요
    if (bestScore > 0) {
        return bestMatch;
    }

    return null;
}

// 구글 검색 링크 생성
function generateSearchLink(scientist, userMessage) {
    const searchQuery = `${knowledgeBase[scientist].name} 산염기 정의 ${userMessage}`;
    const encodedQuery = encodeURIComponent(searchQuery);
    return `https://www.google.com/search?q=${encodedQuery}`;
}

// 답변 함수
function respondToQuestion(userMessage) {
    const match = matchQuestion(userMessage);

    if (match) {
        addMessage('scientist', match.answer, match.visual);
    } else {
        // 데이터베이스 외 질문
        const scientist = knowledgeBase[currentScientist];
        const searchLink = generateSearchLink(currentScientist, userMessage);
        const fallbackMessage = `그 부분은 제 데이터베이스에 정확히 없지만, 제가 활약했던 지식을 바탕으로 <a href="${searchLink}" target="_blank">구글에서 검색해보기</a>를 추천합니다! 더 구체적인 내용을 원하신다면 이 링크를 통해 살펴보시기 바랍니다.`;
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message scientist';
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = fallbackMessage;
        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// 전송 버튼 이벤트
sendBtn.addEventListener('click', () => {
    const message = userInput.value.trim();
    if (message) {
        addMessage('user', message);
        respondToQuestion(message);
        userInput.value = '';
        userInput.focus();
    }
});

// Enter 키로 전송
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendBtn.click();
    }
});
