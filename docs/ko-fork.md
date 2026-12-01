# LumiCache 한국어판 작업 기록

## 번역과 배포

- 원본: AMousePad/LumiCache 0.1.7. 한국어판: mallang0723/LumiCache-ko 0.1.7+ko.3-v1.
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
| 백엔드 `spindle.uuid.v4()` 및 `uuid-v1` | `src/uuid.ts:4`, `src/backend.ts:63` | `src/spindle/worker-runtime.ts:1576`의 API 객체에 `uuid`가 없고, `src/spindle/worker-host.ts:1314` 및 `node_modules/lumiverse-spindle-types/dist/host.js:1`의 기능 목록에도 `uuid-v1`이 없습니다. 시작 시 필수 기능 검사에서 중단됩니다. |
| `spindle.presets.getActive(chatId, userId)` | `src/health/sources.ts:27`, `src/health/service.ts:147` | `src/spindle/worker-runtime.ts:2903`의 presets 구현에 `getActive`가 없습니다. 활성 프리셋 수집과 시뮬레이션 복사본의 프리셋 검증을 실행할 수 없습니다. |
| `generate.dryRun({ includeRequestMessages: true })`의 `request_messages` | `src/health/service.ts:44`, `src/health/service.ts:162` | `src/spindle/worker-host.ts:4717`에서 해당 옵션을 전달하지 않고, `:4733`의 결과 객체는 표시용 `messages`만 돌려줍니다. `src/services/generate.service.ts:3147`도 표시용 메시지로 변환합니다. 시뮬레이션은 실제 요청 메시지가 없으면 명시적으로 중단됩니다. |

호스트 근거 경로는 모두 `Lumiverse-125` 내부 기준입니다.

추가 구분:

- `spindle.host`와 `interceptor-context-v1` 선언은 존재합니다. 호스트의 `src/spindle/worker-runtime.ts:1658`, `src/spindle/worker-host.ts:1314`, `node_modules/lumiverse-spindle-types/dist/host.js:7`에서 확인했습니다. 이를 누락 API로 분류하지 않습니다.
- 다만 해당 빌드의 `src/services/generate.service.ts:1041`은 구형 컨텍스트를 구성합니다. 이 확장의 `src/host-context.ts:30`부터 생성 이벤트, 연결 조회, 기한 기본값으로 보완하므로 컨텍스트 필드 부재를 별도의 확정 차단 요인으로 세지 않았습니다.
- 프런트엔드 `ctx.uuid`는 없지만 `src/ui/bridge.ts:27`에 기존 대체 ID 생성 경로가 있어 필수 조건이 아닙니다. 구형 타입 선언으로도 확인할 수 있도록 선택적 UUID 접근에 타입만 명시했습니다.
- `ctx.connections.getActive()`는 오래된 배포 타입에 없지만 **실제 구현은 존재**합니다. 호스트 `frontend/src/lib/spindle/frontend-domain-api.ts:306`과 `frontend/src/lib/spindle/frontend-context.ts:187`에서 확인했습니다.
- `generation_parameters` 처리(`src/spindle/worker-host.ts:1831`), 프런트엔드 세션 라우팅, 토큰 계산, 알림, 저장소, 서랍/입력창 액션, 기본 dry-run 및 채팅 분기/가져오기/프리셋 프로필 경로는 존재합니다. 이 권한이나 화면 요소 때문에 최소 버전을 올린 것으로 판단하지 않았습니다.

## 0.1.7+ko.2 연동 수정 (SYHO-270)

- `src/integrations.ts`에서 LumiBooks 모드 조회와 계획된 캐시 깨짐 키 구성을 공통 처리합니다. 기본 전송 인터셉터와 CAT 전송 모두 이 함수를 사용합니다.
- `lumi_books_ko.cache_mode.<hexUser>`를 먼저 조회합니다. 한국어판이 미등록이거나 꺼져 있으면 `lumi_books.cache_mode.<hexUser>`도 확인합니다. 둘 중 `cacheFriendly=true`인 쪽을 선택하며 둘 다 켜져 있으면 한국어판이 우선합니다. 선택한 게시자의 `cache_epoch.<chatId>`와 `codexEnabled`를 함께 사용합니다.
- 상태 점검도 두 모드와 두 `phoneline` 엔드포인트를 확인합니다. 구형 확장이 사용자 설정을 늦게 게시할 때 재확인하며, RPC 오류만으로 미설치/꺼짐 경고를 만들지 않습니다.
- `anon_memory_lv.cache_epoch.<chatId>`, `anon_world_lv.cache_epoch.<chatId>`의 `{ epoch: string }`을 LumiBooks와 독립적으로 결합합니다. 아직 미등록인 엔드포인트와 올바르지 않은 epoch 값은 무시합니다. 권한·실행 오류는 계획된 캐시 깨짐으로 오인하지 않도록 전송 경로에 그대로 전달합니다.
- 결합 키는 게시자와 값을 구분한 고정 순서의 튜플입니다. 게시자 중 하나의 epoch가 바뀌면 계획된 캐시 깨짐으로 처리하고, 성공한 응답만 기준을 갱신합니다. 실패 후 재시도는 같은 갱신을 다시 적용합니다. 연결/모델 변경 검토는 유지합니다.
- 켜진 LumiBooks 모드와 유효한 추가 epoch가 모두 없으면 `null`을 반환해 기존 주기적 갱신을 사용합니다. 원본 LumiBooks만 쓰는 경우 기존 키 형식을 유지하여 업데이트 자체가 저장된 기준의 변경으로 처리되지 않게 했습니다. 여러 게시자의 조합이나 활성 모드가 달라지면 키도 바뀝니다.
- 성공 알림은 모든 게시자에 맞는 ‘계획된 캐시 갱신.’으로 바꾸고 영어·한국어 표와 연동 안내를 함께 갱신했습니다. 번역 키 수는 701개를 유지합니다.
- LumiAgent는 한국어판이 없으므로 호출자 `lumiagent` 및 `lumiagent.phoneline_request`를 유지합니다. CAT는 기존 `another_one`을 유지합니다. 알려지지 않은 한국어판 호출자를 임의로 허용하지 않으며 거부 테스트도 유지합니다. 호스트 검증 스크립트의 자기 확장 식별자는 매니페스트에서 읽습니다.

### 역방향 LumiBooks 한국어판 감지

LumiCache 한국어판은 게시자 식별자에 따라 `lumicache_ko.status`를 노출합니다.

읽기 전용으로 확인한 `lumibooks-ko/src/backend/cache-friendly.ts:14`는 상태 엔드포인트를 `lumicache.status`로 고정하고 `:19`에서 읽습니다. **그 저장소에도 `lumicache_ko.status` 우선 조회 및 `lumicache.status` 대체 조회가 필요합니다.** 이 작업에서는 해당 저장소를 수정하지 않았습니다.

한국어판의 모드/epoch 게시 확인 위치는 `lumibooks-ko/src/backend/storage.ts:19`, `lumibooks-ko/src/backend/hooks.ts:76`입니다. 게시자 이름을 바꾸거나 원본 엔드포인트를 가로채지 않았습니다. CAT·LumiAgent가 호출 대상 `lumicache`를 고정하는 경우에는 해당 확장에서도 `lumicache_ko` 대상 지원이 필요하며, 호출자 허용과는 별개입니다.

## 0.1.7+ko.3-v1 설정 저장 조사

**운영 환경의 최초 저장 실패 원인은 아직 미확정입니다.** 현재 한국어 번들에서는 모드만 바꾸는 저장과 모든 주요 설정의 저장이 파일 생성까지 성공했습니다. 실제 사용자 저장소 대신 임시 디렉터리에 같은 경로 구조를 만들고, 실제 프런트엔드·백엔드 번들을 연결해 검증했습니다. 운영 호스트의 WebSocket·파일 권한까지 실행한 통합 테스트는 아닙니다.

저장 경로는 다음과 같습니다.

1. `src/ui/settings.ts:9`의 클릭 처리기가 내부 값 `pause` 등을 담은 초안을 전달합니다.
2. `src/frontend.ts:160`은 `bridge.call("settings", ...)`를 호출하고, `src/ui/bridge.ts:31`은 `{ type: "request", id, operation, input }`을 전송합니다.
3. `src/backend.ts:124`의 `case "settings"`는 값을 검증하고 `saveSettings`를 기다린 뒤 메모리 캐시를 갱신합니다.
4. `src/settings.ts:12`는 `userStorage.setJson("settings.json", 값, { userId })`을 호출합니다. 확장 ID를 파일 경로에 직접 넣지 않습니다.

현재 읽기 전용 호스트의 package.json은 `1.3.0`입니다. 사용자 제공 식별자는 `429fac45`이며 Git으로 다시 확인하지 않았습니다. 호스트 내부 기준 `frontend/src/lib/spindle/loader.ts:2060`은 컨텍스트의 확장 ID로 메시지를 전달하고, `src/ws/handler.ts:467`은 사용자·브라우저 세션을 백엔드로 전달합니다. `src/spindle/worker-runtime.ts:2213`의 `setJson` 인자 형태는 확장과 일치합니다. `src/spindle/worker-host-storage-api.ts:255`와 `:274`는 현재 매니페스트 식별자로 사용자 디렉터리를 정하고 파일을 씁니다. 이 저장 경로에서는 한국어판 ID나 1.3.0 API 때문에 실패하는 차이를 찾지 못했습니다. 최소 버전은 유지합니다.

**재현하여 수정한 결함은 저장 실패 메시지의 소실입니다.** 이전 `save()`는 오류를 표시한 직후 `finally`에서 `load()`를 호출했고, `src/frontend.ts:145`가 오류 문구를 지웠습니다. `:159`부터 저장 오류를 별도로 보관하여 재로드 후 다시 표시합니다. 실패한 초안으로 재시도할 수 있습니다. 로컬에 남아 있는 원본 0.1.7 사본에도 같은 오류 소실 로직이 있었으며, 저장 프로토콜·경로는 한국어판과 같습니다. 이 수정만으로 운영 환경의 파일 미생성이 해결됐다고 단정하지 않습니다. 추가 진단에는 실패한 저장의 WebSocket 요청·응답 또는 브라우저 오류가 필요합니다.

`tests/settings-persistence.test.ts`는 실제 한국어 번들의 설정 화면 → 메시지 브리지 → 백엔드 → 임시 사용자 저장소 파일 → 새 백엔드와 화면의 재로드를 확인합니다. 백엔드는 별도 파일로 다시 import하여 캐시가 재사용되지 않음을 읽기 횟수로 검증합니다. 모드만 변경하는 경우, 주요 설정 전체, 명시적 숫자 0, 저장 실패 시 기존 파일 보존·오류 표시·재시도를 포함합니다. 오류 표시 단언은 수정 전 실패했고 수정 후 통과했습니다.

전체 소스와 스크립트에서 번역 호출, 프로토콜 속성·API 인자, 설정 키·경로를 검색했습니다. `request/reply`, `settings/load/keepWarm`, `pause/warn/off`, `settings.json`, RPC 엔드포인트와 설정 키가 번역된 사례는 발견하지 못했습니다. 번역된 `name/source` 등은 표시용 필드입니다. 새 배포 문구나 번역 키는 추가하지 않았습니다.

## 검증 환경

이번 수정은 이미 설치된 실제 의존성을 사용합니다. 모든 설치 패키지의 버전이 `bun.lock`과 일치함을 확인했습니다. `diff@9.0.0`, `lumiverse-spindle-types@0.6.80`, `@types/bun@1.4.4`을 사용하며 이전 작업의 임시 diff 추출본이나 대체 타입 패키지를 사용하지 않습니다.

- `bun run build`: 타입 검사 및 한국어 `dist/backend.js`, `dist/frontend.js` 재생성.
- `bun test`: **248개 통과, 실패 0개**(30개 파일). 기존 회귀·번역·배포 번들 검사와 연동 테스트, 설정 저장·재시작·실패 후 재시도를 확인합니다.
- `bun run typecheck`: 실제 설치 타입으로 전체 소스·테스트·스크립트 검사.
- 지정된 1.3.0 호스트의 프런트엔드 안전 검사: **ok**. 로컬 Chromium 검증은 샌드박스의 시스템 호출 제한 때문에 실행하지 못했습니다.
- 네트워크, Git 메타데이터, 금지 디렉터리를 사용하지 않았습니다. 외부 저장소는 수정하지 않았고 실제 호스트·모델 통합 테스트는 실행하지 않았습니다.
