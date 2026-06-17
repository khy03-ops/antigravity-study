// Mock Data for Initial Profiles
let profiles = [
    { id: 1, name: "서연", gender: "female", age: 22, university: "한국대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Seoyeon", tags: ["#카페탐방", "#필라테스", "#ESFJ"], idealType: "연락은 자주 했으면 좋겠고, 주말에는 같이 예쁜 카페 다니는 걸 좋아해요!" },
    { id: 2, name: "지훈", gender: "male", age: 24, university: "대한대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Jihoon", tags: ["#러닝크루", "#인디음악", "#INTP"], idealType: "각자의 시간을 존중하면서도 만날 때는 온전히 집중하는 연애를 지향합니다." },
    { id: 3, name: "민지", gender: "female", age: 21, university: "서울대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Minji", tags: ["#맛집탐방", "#넷플릭스", "#ENFP"], idealType: "티키타카가 잘 맞고 유머 코드가 통하는 사람이 좋아요!" },
    { id: 4, name: "동현", gender: "male", age: 25, university: "고려대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Donghyun", tags: ["#헬스", "#자기계발", "#ESTJ"], idealType: "서로 배울 점이 있고 함께 성장할 수 있는 관계를 원해요." },
    { id: 5, name: "유진", gender: "female", age: 23, university: "연세대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Yujin", tags: ["#전시회", "#독서", "#INFJ"], idealType: "감정 표현을 잘하고 다정한 사람이면 좋겠습니다." },
    { id: 6, name: "준호", gender: "male", age: 26, university: "성균관대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Junho", tags: ["#드라이브", "#축구", "#ENTP"], idealType: "주말에 같이 훌쩍 여행 떠날 수 있는 즉흥적인 연애 어때요?" },
    { id: 7, name: "지원", gender: "female", age: 22, university: "서강대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Jiwon", tags: ["#베이킹", "#홈카페", "#ISFJ"], idealType: "소소한 일상을 공유하며 안정적인 연애를 하고 싶어요." },
    { id: 8, name: "태영", gender: "male", age: 24, university: "한양대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Taeyoung", tags: ["#코딩", "#게임", "#ISTP"], idealType: "각자 취미 생활을 존중해주면서 가끔 같이 게임도 할 수 있는 사람!" },
    { id: 9, name: "수진", gender: "female", age: 20, university: "이화여자대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Sujin", tags: ["#아이돌", "#댄스", "#ESFP"], idealType: "에너지가 넘치고 같이 있으면 항상 즐거운 사람이 좋아요~" },
    { id: 10, name: "도윤", gender: "male", age: 23, university: "중앙대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Doyoon", tags: ["#사진", "#여행", "#INFP"], idealType: "서로의 가치관을 깊게 나눌 수 있는 진지한 만남을 원해요." },
    { id: 11, name: "예린", gender: "female", age: 21, university: "경희대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Yerin", tags: ["#다이어리", "#문구덕후", "#ENFJ"], idealType: "작은 기념일도 예쁘게 챙기고 꽁냥꽁냥 연애하고 싶어요!" },
    { id: 12, name: "현우", gender: "male", age: 25, university: "한국외국어대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Hyunwoo", tags: ["#어학", "#영화감상", "#INTJ"], idealType: "대화가 잘 통하고 논리적으로 의견을 나눌 수 있는 사람." },
    { id: 13, name: "가영", gender: "female", age: 22, university: "서울시립대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Gayoung", tags: ["#등산", "#클라이밍", "#ESTP"], idealType: "활동적인 데이트를 즐기는 분! 같이 액티비티해요." },
    { id: 14, name: "성민", gender: "male", age: 27, university: "국민대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Sungmin", tags: ["#캠핑", "#차박", "#ISFP"], idealType: "조용하고 평화로운 분위기를 즐기는 다정한 분 찾습니다." },
    { id: 15, name: "나연", gender: "female", age: 20, university: "건국대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Nayeon", tags: ["#쇼핑", "#핫플", "#ENTJ"], idealType: "목표가 뚜렷하고 배울 점이 많은 자기관리 잘하는 분!" },
    { id: 16, name: "민석", gender: "male", age: 24, university: "동국대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Minseok", tags: ["#야구직관", "#자전거", "#ISTJ"], idealType: "약속을 잘 지키고 책임감 있는 사람을 선호합니다." },
    { id: 17, name: "하은", gender: "female", age: 21, university: "홍익대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Haeun", tags: ["#미술", "#디자인", "#INFP"], idealType: "예술적인 영감을 나눌 수 있고 감수성이 풍부한 사람!" },
    { id: 18, name: "재혁", gender: "male", age: 26, university: "부산대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Jaehyuk", tags: ["#서핑", "#수영", "#ESFP"], idealType: "여름엔 바다로, 겨울엔 스키장으로 같이 떠날 수 있는 분!" },
    { id: 19, name: "다솜", gender: "female", age: 23, university: "경북대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Dasom", tags: ["#고양이", "#애견인", "#ENFJ"], idealType: "동물을 사랑하고 따뜻한 마음씨를 가진 분이 이상형입니다." },
    { id: 20, name: "우진", gender: "male", age: 25, university: "전남대학교", photo: "https://api.dicebear.com/9.x/micah/svg?seed=Woojin", tags: ["#요리", "#홈파티", "#ISFJ"], idealType: "서로에게 맛있는 요리를 해주고 집 데이트를 즐기는 소박한 연애를 꿈꿔요." }
];

let currentFeedGender = 'female'; // Default view

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    renderFeed();
});

function switchGender(gender) {
    currentFeedGender = gender;
    
    // Update active tab styling
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`tab-${gender}`).classList.add('active');
    
    renderFeed();
}

// Navigation Function
function navigateTo(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
        setTimeout(() => view.classList.add('hidden'), 300); // Wait for fade out
    });

    // Show target view
    setTimeout(() => {
        const target = document.getElementById(`view-${viewId}`);
        target.classList.remove('hidden');
        // Small delay to allow display:block to apply before changing opacity
        setTimeout(() => target.classList.add('active'), 10);
        
        // Scroll to top
        window.scrollTo(0, 0);
    }, 300);

    // Update Header Button
    const headerBtn = document.getElementById('header-btn');
    if (viewId === 'feed') {
        headerBtn.classList.remove('hidden');
        headerBtn.textContent = '내 프로필 만들기';
        headerBtn.onclick = () => navigateTo('create');
    } else if (viewId === 'create') {
        headerBtn.classList.remove('hidden');
        headerBtn.textContent = '피드로 돌아가기';
        headerBtn.onclick = () => navigateTo('feed');
    } else {
        headerBtn.classList.add('hidden');
    }
}

// Action Buttons Handlers
function sendLike(name) {
    alert(`❤️ ${name}님에게 좋아요를 보냈습니다! 매칭이 성사되면 알림을 드릴게요.`);
}

function sendMessage(name) {
    alert(`💬 ${name}님에게 대화를 신청했습니다! 상대방이 수락하면 쪽지방이 열립니다.`);
}

function deleteProfile(id) {
    if (confirm("정말 내 프로필을 삭제하시겠습니까?")) {
        profiles = profiles.filter(p => p.id !== id);
        renderFeed();
        alert("프로필이 삭제되었습니다.");
    }
}

// Render Profile Feed
function renderFeed() {
    const feedGrid = document.getElementById('feed-grid');
    feedGrid.innerHTML = ''; // Clear existing

    // Filter by selected gender
    const filteredProfiles = profiles.filter(p => p.gender === currentFeedGender);

    filteredProfiles.forEach(profile => {
        const card = document.createElement('div');
        card.className = 'profile-card';
        
        const tagsHtml = profile.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        
        card.innerHTML = `
            <div class="profile-img-container">
                <img src="${profile.photo}" alt="${profile.name} profile photo" onerror="this.src='https://via.placeholder.com/400x500?text=Generating...'">
            </div>
            <div class="profile-info">
                <div class="profile-name">${profile.name}</div>
                <div class="profile-meta">${profile.university} · ${profile.age}세</div>
                <div class="tags">
                    ${tagsHtml}
                </div>
                <div class="ideal-type">
                    "${profile.idealType}"
                </div>
                <div class="profile-actions">
                    ${profile.isUserOwned ? 
                        `<button class="action-btn" style="background-color: #EF4444; color: white; border: none; width: 100%;" onclick="deleteProfile(${profile.id})">🗑️ 내 프로필 삭제</button>`
                        :
                        `<button class="action-btn btn-heart" onclick="sendLike('${profile.name}')">❤️ 좋아요</button>
                         <button class="action-btn btn-message" onclick="sendMessage('${profile.name}')">💬 쪽지보내기</button>`
                    }
                </div>
            </div>
        `;
        feedGrid.appendChild(card);
    });
}

// Handle Form Submission
function submitProfile(event) {
    event.preventDefault(); // Prevent page reload

    // Gather data
    const myGender = document.getElementById('my-gender').value;
    const lookingFor = document.getElementById('looking-for').value;
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const university = document.getElementById('university').value;
    const hobbiesInput = document.getElementById('hobbies').value;
    const idealType = document.getElementById('ideal-type').value;

    // Process Tags
    const tags = hobbiesInput.split(/[,\s]+/)
        .filter(tag => tag.trim() !== '')
        .map(tag => tag.startsWith('#') ? tag : `#${tag}`);

    // Create New Profile Object
    const newProfile = {
        id: Date.now(),
        name: name,
        gender: myGender, // add gender so it filters correctly
        age: age,
        university: university,
        photo: "https://via.placeholder.com/400x500?text=My+Profile+Pic",
        tags: tags,
        idealType: idealType,
        isUserOwned: true
    };

    // Add to beginning of array
    profiles.unshift(newProfile);

    // Switch tab to the gender we are 'looking for' (standard dating app flow, but my profile will be in 'myGender' feed)
    // To show the user their own profile at the top, let's switch to 'myGender' feed
    switchGender(myGender);

    // Show success message and navigate
    alert('🎉 프로필이 성공적으로 생성되었습니다! 피드에서 내 프로필을 확인해보세요.');
    document.getElementById('profile-form').reset();
    navigateTo('feed');
}
