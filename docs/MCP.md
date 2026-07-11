# MCP 표준 공유 (2-2. 조직·협업)

팀 공용 MCP는 저장소 `.cursor/mcp.json`에 둔다.  
Cursor에서 이 프로젝트를 열면 동일 MCP가 로드된다.

## 등록된 서버

| 서버 | 패키지 | 용도 |
|------|--------|------|
| `filesystem` | `@modelcontextprotocol/server-filesystem` | 워크스페이스 파일 읽기·탐색 (Agent 컨텍스트) |
| `context7` | `@upstash/context7-mcp` | React / Vite / Vitest 등 라이브러리 최신 문서 |

## `.cursor/mcp.json` (요약)

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "${workspaceFolder}"]
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}
```

## 협업 규칙

1. MCP 추가·변경 시 **이 문서와 `mcp.json`을 함께** 커밋한다.
2. API 키·토큰이 필요한 서버는 **개인 환경 변수**로만 두고 저장소에 키를 올리지 않는다.
3. Agent가 외부 문서를 볼 때는 가능하면 `context7`을 우선 사용한다.
4. 로컬 전용 MCP(개인 취향)는 사용자급 Cursor 설정에만 두고, 팀 표준은 저장소 `mcp.json`만 사용한다.

## 확인 방법

1. Cursor → Settings → MCP  
2. 프로젝트 MCP에 `filesystem`, `context7`이 보이는지 확인  
3. Agent 채팅에서 “context7으로 Vite 문서 찾아줘” 등으로 동작 확인  
