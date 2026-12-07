# 80억 분의 1

종교에 따른 채용 자격 조건의 문제를 제기하는 짧은 풍자 시뮬레이션 웹 게임입니다.
실제 채용 절차를 재현하지 않으며, 게임 속 응답은 어디에도 저장·전송되지 않습니다.

주소: https://faithproject-ssu.github.io/faith_question_campaign/
QR: https://faithproject-ssu.github.io/faith_question_campaign/?from=qr

## 파일

| 파일 | 역할 |
|---|---|
| index.html | 게임 전체 (React) + 관련 기사·채용 공고·슬로건 목록 |
| angel.png, devil.png | 천사·악마 기독냥이 (투명 배경) |
| config.js | 접속자 수 집계용 Firebase 연결 정보 |
| sw.js | 예전 앱의 오프라인 저장본을 지우는 정리용 파일 |

## 내용 고치기

`index.html` 안의 "내용 (여기만 고치면 됩니다)" 부분에서 바꿉니다.

- 관련 기사: `ARTICLES`
- 실제 채용 공고: `RECRUITS`에 `{ title: '공고 제목', org: '게시처', date: '2026.00.00', url: 'https://...' }` 추가 (비어 있으면 빈 자리 표시)
- 캠페인 슬로건: `SLOGANS`

## 접속자 수

게임 공개 이후 숫자는 `game_`으로 시작하는 칸에 새로 쌓입니다. 이전 앱 시절 숫자(`visits`, `visitors`, `qr_visits`, `qr_visitors`)는 그대로 보존됩니다.

QR 방문자 수(게임 이후)만 보기:
https://firestore.googleapis.com/v1/projects/faith-question-project/databases/(default)/documents/stats/game_qr_visitors?key=AIzaSyCfM62QWtG1Qmi9lPlVGFMYAn7rICEldXQ

전부 보기:
https://firestore.googleapis.com/v1/projects/faith-question-project/databases/(default)/documents/stats?key=AIzaSyCfM62QWtG1Qmi9lPlVGFMYAn7rICEldXQ

| 문서 | 뜻 |
|---|---|
| game_visitors | 방문자 수 (기기·브라우저당 한 번) |
| game_visits | 접속 횟수 (새로고침 제외) |
| game_qr_visitors | 그중 QR로 처음 들어온 방문자 수 |
| game_qr_visits | 그중 QR로 들어온 접속 횟수 |

운영자 본인 제외: 주소 끝에 `?notrack`을 붙여 한 번 열면 그 브라우저는 집계에서 빠집니다.
