# Chrome Web Store 출시 전 보안 검토 기록

검토일: 2026-09-15

## 현재 판정

- 개인 테스트: 사용 가능
- Chrome Web Store 공개 배포: 보완 후 진행

## 출시 전 필수 작업

1. API 키를 확장 프로그램에서 제거하고 인증, 사용자별 쿼터, 요청 제한을 갖춘 HTTPS 서버 프록시로 전환한다.
2. Google API 키를 URL 쿼리가 아니라 `X-Goog-Api-Key` 헤더로 전달한다. 서버 프록시 전환 시 서버에서 처리한다.
3. 드래그 이벤트에 `event.isTrusted` 검사를 추가하고 debounce/throttle 및 요청량 제한을 적용한다.
4. 입력창, `textarea`, `contenteditable`, 웹메일·금융·의료 페이지 등 민감 영역에 대한 보호 정책을 결정한다.
5. 최초 사용자 동의와 사이트 제외 기능을 검토한다.
6. 개인정보처리방침과 Chrome Web Store Privacy 항목에 선택 텍스트가 Google Cloud Translation으로 전송되는 사실, 목적, 보관 여부를 명시한다.

## 추가 수정 사항

- `options.js`: 연결 테스트의 네트워크 예외를 `catch`하여 오류 상태를 표시한다.
- `content.js`: 번역 결과 디코딩에서 `innerHTML` 사용을 제거한다.
- `manifest.json`: 전체 HTTP/HTTPS 사이트 접근이 필요한 이유를 스토어 설명에 명확히 작성한다.
- `README.md`: 실제 API 연결 및 스크롤 동작에 맞게 오래된 설명을 갱신한다.

## 확인 완료 항목

- Manifest V3 구조
- Manifest JSON 파싱
- 모든 JavaScript 문법 검사
- 하드코딩된 Google API 키 없음
- `eval`, `new Function`, 원격 실행 코드 없음
- 16, 32, 48, 128px 아이콘 존재

## 재검증 체크리스트

- [ ] 확장 프로그램 패키지와 저장소에 비밀 키가 없는지 검사
- [ ] 서버 인증, rate limit, 사용자별 quota 테스트
- [ ] 악성 합성 이벤트 및 연속 요청 테스트
- [ ] 민감 입력 영역 전송 차단 테스트
- [ ] 개인정보처리방침과 실제 데이터 흐름 대조
- [ ] 최소 권한 및 스토어 권한 설명 검토
- [ ] Chrome Web Store 제출용 ZIP에서 개발용 파일 제외
- [ ] 실제 Chrome 환경에서 설치, 번역, 오류, 스크롤 회귀 테스트
