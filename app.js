const projects = [
  {year:'2026',title:'하루한칸',description:'매일 한 가지 목표만 기록하고 달성률을 시각화하는 가벼운 습관 관리 서비스입니다.',stack:['HTML','CSS','JavaScript']},
  {year:'2025',title:'동네책방 지도',description:'독립 서점의 분위기와 큐레이션을 한눈에 찾아볼 수 있는 지역 기반 지도 프로젝트입니다.',stack:['React','Kakao Maps','Node.js']},
  {year:'2025',title:'Dev Archive',description:'개발 중 만난 오류와 해결 방법을 태그별로 빠르게 저장하고 검색하는 개인 지식 창고입니다.',stack:['Next.js','MDX','Vercel']}
];
const certificates = [
  {slug:'information-processing-engineer',title:'정보처리기사',organization:'한국산업인력공단',date:'2026.06',intro:'소프트웨어 설계부터 데이터베이스, 운영체제, 보안까지 개발의 기본 체계를 정리했습니다.',notes:[['소프트웨어 설계','요구사항은 기능·비기능 요구사항으로 나누고, UML은 시스템의 구조와 동작을 표준화해 표현한다. 객체지향 설계 원칙 SOLID는 변경에 유연한 구조를 만드는 기준이다.'],['데이터베이스','정규화는 데이터 중복과 갱신 이상을 줄이는 과정이다. 트랜잭션의 ACID와 인덱스의 동작 원리를 함께 이해해야 실제 성능 문제를 판단할 수 있다.'],['운영체제와 네트워크','프로세스와 스레드의 차이, CPU 스케줄링, 교착상태의 조건을 중심으로 공부했다. TCP는 신뢰성을, UDP는 속도와 단순성을 우선한다.']]},
  {slug:'sql-developer',title:'SQL 개발자 (SQLD)',organization:'한국데이터산업진흥원',date:'2025.11',intro:'데이터 모델링 원칙과 SQL 작성·튜닝의 기초를 문제 중심으로 학습했습니다.',notes:[['데이터 모델링','엔터티, 속성, 관계를 명확히 구분하고 업무 규칙을 데이터 구조에 반영한다. 식별자는 유일성, 최소성, 불변성, 존재성을 만족해야 한다.'],['JOIN과 서브쿼리','INNER JOIN은 양쪽에 존재하는 데이터만, OUTER JOIN은 기준 테이블의 누락 데이터까지 보여준다. 상관 서브쿼리는 바깥 행마다 평가되므로 성능을 주의한다.'],['성능 핵심','인덱스는 검색 범위를 줄이지만 무조건 빠른 것은 아니다. 조건절의 선택도, 데이터 분포, 테이블 크기를 함께 보고 실행 계획을 확인한다.']]},
  {slug:'adsp',title:'데이터분석 준전문가 (ADsP)',organization:'한국데이터산업진흥원',date:'2025.05',intro:'데이터 이해, 분석 기획, 통계와 머신러닝의 핵심 개념을 한 흐름으로 정리했습니다.',notes:[['분석 기획','좋은 분석은 해결할 비즈니스 문제와 성공 기준을 먼저 정의한다. 데이터 확보 가능성과 분석 결과가 실제 행동으로 이어질 수 있는지도 확인한다.'],['기초 통계','평균만으로 분포를 설명하지 않고 분산과 표준편차를 함께 본다. 가설검정의 p-value는 귀무가설 아래에서 현재보다 극단적인 결과가 나올 확률이다.'],['머신러닝','지도학습은 정답이 있는 데이터, 비지도학습은 패턴 탐색에 사용한다. 과적합을 줄이기 위해 학습·검증 데이터를 분리하고 교차검증을 활용한다.']]}
];
const app=document.querySelector('#app');
const e=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function home(){
  document.title='MINWOO.LOG — 개발자 포트폴리오';
  app.innerHTML=`<header class="site-header"><a class="brand" href="./">MINWOO.LOG</a><nav><a href="#about">소개</a><a href="#projects">프로젝트</a><a href="#certificates">자격증</a></nav></header><main>
  <section class="hero" id="about"><p class="eyebrow">안녕하세요, 기록하며 성장하는 개발자</p><h1>배운 것을 정리하고,<br>쓸모 있는 결과로 만듭니다.</h1><p class="hero-copy">새로운 기술을 직접 부딪쳐 익히는 주니어 개발자 김민우입니다. 작은 아이디어를 끝까지 구현하는 과정과 공부한 내용을 이곳에 차곡차곡 기록합니다.</p><div class="hero-meta"><span>Seoul, Korea</span><span>Web Development</span><span>Open to Work</span></div></section>
  <section class="section" id="projects"><div class="section-heading"><p class="section-number">01</p><div><h2>프로젝트</h2><p>문제를 발견하고 직접 만든 결과물입니다.</p></div></div><div class="project-grid">${projects.map(p=>`<article class="project-card"><div class="project-top"><span>${p.year}</span><span class="arrow">↗</span></div><h3>${e(p.title)}</h3><p>${e(p.description)}</p><ul>${p.stack.map(x=>`<li>${e(x)}</li>`).join('')}</ul></article>`).join('')}</div></section>
  <section class="section" id="certificates"><div class="section-heading"><p class="section-number">02</p><div><h2>자격증 & 공부 기록</h2><p>카드를 누르면 준비하며 정리한 필기를 볼 수 있습니다.</p></div></div><div class="certificate-list">${certificates.map((c,i)=>`<a class="certificate-row" href="?note=${c.slug}"><span class="certificate-index">0${i+1}</span><div><h3>${e(c.title)}</h3><p>${e(c.organization)} · ${c.date}</p></div><span class="certificate-status">취득 완료</span><span class="certificate-arrow">→</span></a>`).join('')}</div></section></main><footer><p>꾸준히 배우고, 선명하게 기록합니다.</p><span>© 2026 MINWOO.LOG</span></footer>`;
}
function note(c){
  document.title=`${c.title} 공부 필기 — MINWOO.LOG`;
  app.innerHTML=`<main class="note-page"><a class="back-link" href="./">← 목록으로 돌아가기</a><header class="note-header"><p class="eyebrow">CERTIFICATE STUDY NOTE</p><h1>${e(c.title)}</h1><p>${e(c.intro)}</p><div class="note-meta"><span>${e(c.organization)}</span><span>${c.date} 취득</span></div></header><article class="note-content"><div class="note-summary"><strong>학습 메모</strong><span>${c.notes.length}개 핵심 주제</span></div>${c.notes.map((n,i)=>`<section><p class="note-number">0${i+1}</p><div><h2>${e(n[0])}</h2><p>${e(n[1])}</p></div></section>`).join('')}</article></main>`;
}
const selected=certificates.find(c=>c.slug===new URLSearchParams(location.search).get('note')); selected?note(selected):home();
