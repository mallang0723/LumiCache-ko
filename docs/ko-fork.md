# LumiCache 한국어판 작업 기록

## 번역과 배포

- 원본: AMousePad/LumiCache 0.1.7. 한국어판: mallang0723/LumiCache-ko 0.1.7+ko.
- LumiBooks 한국어판처럼 영어 원문과 한국어 표를 분리하고 빌드 시 언어를 고릅니다. `src/i18n/index.ts`, `src/i18n/labels.ts`, `src/locales/en.json`, `src/locales/ko.json`을 사용합니다.
- 번역 표는 언어별 **701개 키**입니다. 프런트엔드, 접근성 레이블, 알림, 검토 창, 설정, 차이 보기, 상태 진단, 시뮬레이션, 백엔드 오류와 연동 안내를 포함합니다.
- `bun run build`는 양쪽 번들에 `LUMICACHE_LOCALE="ko"`를 지정합니다. 원본 회귀 테스트를 유지하기 위해 정의 없이 소스를 실행할 때는 영어입니다. 번역 누락은 영어로 대체하지만, 한국어 표의 키 누락/빈 값은 테스트에서 실패합니다.
- 문자열의 `{p0}`, `{p1}` 등에는 원래 보간식을 전달합니다. 한국어에서 불필요한 영어 복수형 인수만 생략합니다. `{{char}}` 같은 매크로 예시는 포맷 문법으로 해석하지 않습니다.
- 내부 분류 ID, 이벤트/작업 이름, 설정 키, 프롬프트 지문, RPC 규약과 사용자 작성 내용은 그대로 유지합니다. 역할/분류/필드 이름은 표시할 때 번역합니다. 시뮬레이션이 만드는 가상 예문은 한국어로 제공합니다.
- 원본과 별도로 설치하도록 확장 ID를 `lumicache_ko`로 지정하고, 전역 DOM ID와 로컬 배포 스크립트의 대상도 분리했습니다. README 앞에 한국어 설치 안내를 추가하고 원본 본문과 LICENSE는 유지했습니다.
- `.github/workflows/release.yml`을 제거했습니다. 원본 패키징 코드가 참조하던 누락된 `CREDITS.md`를 추가했고 패키지 검증에 한국어판 ID와 기존 `generation_parameters` 권한을 반영했습니다.

새 문구를 추가할 때는 의미가 안정적인 키를 정해 두 표에 함께 추가하세요. 보간 인수와 내부 ID를 구분한 뒤 테스트와 빌드를 실행하고 `dist`도 갱신하세요.

## Lumiverse 1.2.5 개발 빌드 호환성

사용자가 지정한 읽기 전용 소스 `Lumiverse-125`(제공된 커밋 식별자 `3d741483`, package.json 버전 `1.2.5`)와 실제 런타임 구현을 대조했습니다. Git 메타데이터는 열거나 변경하지 않았으며 호스트를 실행/수정하지 않았습니다.

**최소 버전 `1.3.0`을 유지합니다.** 아래 기능이 없는 1.2.5 개발 빌드에서는 현 코드를 그대로 사용할 수 없습니다. 이는 지정된 빌드에 대한 결과이며, 모든 과거 빌드의 기능을 버전 숫자만으로 추정한 것은 아닙니다.

| 필요한 기능 | 이 확장의 사용 위치 | 지정된 호스트의 근거와 영향 |
| --- | --- | --- |
| 백엔드 `spindle.uuid.v4()` 및 `uuid-v1` | `src/uuid.ts:4`, `src/backend.ts:76` | `src/spindle/worker-runtime.ts:1576`의 API 객체에 `uuid`가 없고, `src/spindle/worker-host.ts:1314` 및 `node_modules/lumiverse-spindle-types/dist/host.js:1`의 기능 목록에도 `uuid-v1`이 없습니다. 시작 시 필수 기능 검사에서 중단됩니다. |
| `spindle.presets.getActive(chatId, userId)` | `src/health/sources.ts:27`, `src/health/service.ts:147` | `src/spindle/worker-runtime.ts:2903`의 presets 구현에 `getActive`가 없습니다. 활성 프리셋 수집과 시뮬레이션 복사본의 프리셋 검증을 실행할 수 없습니다. |
| `generate.dryRun({ includeRequestMessages: true })`의 `request_messages` | `src/health/service.ts:44`, `src/health/service.ts:162` | `src/spindle/worker-host.ts:4717`에서 해당 옵션을 전달하지 않고, `:4733`의 결과 객체는 표시용 `messages`만 돌려줍니다. `src/services/generate.service.ts:3147`도 표시용 메시지로 변환합니다. 시뮬레이션은 실제 요청 메시지가 없으면 명시적으로 중단됩니다. |

호스트 근거 경로는 모두 `Lumiverse-125` 내부 기준입니다.

추가 구분:

- `spindle.host`와 `interceptor-context-v1` 선언은 존재합니다. 호스트의 `src/spindle/worker-runtime.ts:1658`, `src/spindle/worker-host.ts:1314`, `node_modules/lumiverse-spindle-types/dist/host.js:7`에서 확인했습니다. 이를 누락 API로 분류하지 않습니다.
- 다만 해당 빌드의 `src/services/generate.service.ts:1041`은 구형 컨텍스트를 구성합니다. 이 확장의 `src/host-context.ts:30`부터 생성 이벤트, 연결 조회, 기한 기본값으로 보완하므로 컨텍스트 필드 부재를 별도의 확정 차단 요인으로 세지 않았습니다.
- 프런트엔드 `ctx.uuid`는 없지만 `src/ui/bridge.ts:27`에 기존 대체 ID 생성 경로가 있어 필수 조건이 아닙니다. 구형 타입 선언으로도 확인할 수 있도록 선택적 UUID 접근에 타입만 명시했습니다.
- `ctx.connections.getActive()`는 오래된 배포 타입에 없지만 **실제 구현은 존재**합니다. 호스트 `frontend/src/lib/spindle/frontend-domain-api.ts:306`과 `frontend/src/lib/spindle/frontend-context.ts:187`에서 확인했습니다.
- `generation_parameters` 처리(`src/spindle/worker-host.ts:1831`), 프런트엔드 세션 라우팅, 토큰 계산, 알림, 저장소, 서랍/입력창 액션, 기본 dry-run 및 채팅 분기/가져오기/프리셋 프로필 경로는 존재합니다. 이 권한이나 화면 요소 때문에 최소 버전을 올린 것으로 판단하지 않았습니다.

## 검증과 오프라인 의존성

네트워크를 사용하지 않았습니다. 로컬 캐시에서 복원할 수 있는 패키지만 사용했습니다. `bun.lock`의 의존성 버전은 변경하지 않았습니다.

- 캐시에 `lumiverse-spindle-types@0.6.80`이 없어 `0.6.79`로 타입 검사를 실행했습니다. `@types/bun`은 캐시의 `1.3.14`, `bun-types`는 `1.4.4`, TypeScript는 `5.9.3`을 사용했습니다.
- 캐시에 `diff@9.0.0` 패키지가 없어 원본 `dist/backend.js`에 이미 포함된 diff 구현을 로컬 검증용 `node_modules`로 분리했습니다. 사용 중인 `diffArrays`/`diffWordsWithSpace`의 최소 타입 선언을 함께 두었습니다. 이 임시 의존성은 배포 소스나 설치 압축 파일에 포함하지 않습니다. 새 dist에는 원본과 같은 diff 구현을 번들링했습니다.
- 따라서 아래 결과는 **오프라인에서 복원한 환경의 검증 결과**입니다. 잠금 파일의 모든 정확한 패키지를 새로 설치한 환경에서의 재검증은 수행하지 못했습니다.
- `bun run build`: 타입 검사와 한국어 백엔드/프런트엔드 번들 생성.
- `bun test ./tests`: **230개 통과, 실패 0개**(28개 테스트 파일, 21,973개 단언). 기존 회귀 검사, 701개 번역 키의 완전성/빈 값/인수/대체 언어 검사, 실제 dist를 불러오는 한국어 화면/백엔드 오류 검사, 설치 압축 파일 구성 검사.
- 실제 Lumiverse 호스트 통합 테스트와 모델 요청은 실행하지 않았습니다. 지정된 구형 빌드에는 위의 필수 API가 없으며 네트워크도 사용하지 않았습니다.

## 별도 확장 ID와 연동

호스트가 RPC 엔드포인트를 확장 ID로 구분하므로 한국어판은 `lumicache_ko.status` 등으로 노출됩니다. 원본 ID인 `lumicache` 또는 `lumi_books`를 고정 사용하는 다른 확장의 연동은 한국어판 ID를 별도로 지원해야 합니다. 이 작업에서는 외부 확장을 수정하거나 원본 ID를 가로채지 않았습니다. 캐시 검사/전송 로직은 유지하고 설명에 이 제한을 명시했습니다.
