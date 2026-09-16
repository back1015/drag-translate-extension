# Project Instructions

이 저장소는 영어 선택 텍스트를 Google Cloud Translation으로 번역하는 Manifest V3 Chrome 확장 프로그램이다.

- 비밀 키를 코드나 커밋에 넣지 않는다.
- 외부 전송, 권한, 메시지 경계를 바꿀 때 `SECURITY_REVIEW.md`를 함께 확인한다.
- 배포, 푸시, 외부 서비스 또는 결제 변경은 사용자의 명시적 요청이 있을 때만 수행한다.

## 하네스: Chrome 확장 개발 및 출시

목표: 기능 변경을 안전하게 구현하고 보안·개인정보·Chrome Web Store 출시 준비 상태를 독립 검증한다.

트리거: 다중 파일 기능, 보안 강화, API 구조 변경 또는 스토어 출시 준비 요청 시 `chrome-extension-orchestrator` 스킬을 사용한다. 단일 변경은 `chrome-extension-change`, 검토만 요청되면 `chrome-extension-release-check`를 사용한다.

변경 이력:

- 2026-09-15: 현재 드래그 번역 확장 구조와 기존 보안 검토를 기준으로 초기 하네스 구성
