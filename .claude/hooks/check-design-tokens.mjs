#!/usr/bin/env node
/**
 * 하드코딩된 디자인 값을 감지하는 훅.
 * Write/Edit 도구 실행 후 자동으로 실행됨.
 */

import { readFileSync } from 'fs';

const input = JSON.parse(readFileSync('/dev/stdin', 'utf8'));
const filePath = input.tool_input?.file_path ?? input.tool_input?.path ?? '';

// CSS/TSX/TS 파일만 검사
if (!filePath.match(/\.(css|tsx|ts)$/)) process.exit(0);

// 테스트, 빌드 결과물 제외
if (filePath.includes('node_modules') || filePath.includes('dist') || filePath.includes('.claude')) process.exit(0);

let content;
try {
  content = readFileSync(filePath, 'utf8');
} catch {
  process.exit(0);
}

const violations = [];

// 1. 하드코딩된 색상값 감지
const hexPattern = /(?<!var\([^)]*?)#([0-9a-fA-F]{3,8})\b/g;
const rgbPattern = /\b(rgb|rgba|hsl|hsla)\s*\(/g;

for (const match of content.matchAll(hexPattern)) {
  const line = content.slice(0, match.index).split('\n').length;
  // 주석 내부는 무시
  const lineContent = content.split('\n')[line - 1];
  if (lineContent.trim().startsWith('//') || lineContent.trim().startsWith('*') || lineContent.trim().startsWith('/*')) continue;
  violations.push({ type: 'color', line, value: match[0] });
}

for (const match of content.matchAll(rgbPattern)) {
  const line = content.slice(0, match.index).split('\n').length;
  const lineContent = content.split('\n')[line - 1];
  if (lineContent.trim().startsWith('//') || lineContent.trim().startsWith('*') || lineContent.trim().startsWith('/*')) continue;
  // globals.css의 Primitive 정의는 허용
  if (filePath.includes('globals.css')) continue;
  violations.push({ type: 'color', line, value: match[0] });
}

// 2. 하드코딩된 px 값 (spacing, font-size, border-radius 속성에서만)
const pxProperties = /(padding|margin|gap|font-size|border-radius|width|height|top|right|bottom|left):\s*[\d.]+px/g;
for (const match of content.matchAll(pxProperties)) {
  // CSS 변수 정의 라인은 무시 (globals.css Primitive 정의)
  if (filePath.includes('globals.css')) continue;
  const line = content.slice(0, match.index).split('\n').length;
  violations.push({ type: 'spacing', line, value: match[0] });
}

// 3. Primitive 토큰 직접 사용 감지 (컴포넌트 파일에서)
if (!filePath.includes('globals.css') && !filePath.includes('tokens/')) {
  const primitivePattern = /var\(--primitive-/g;
  for (const match of content.matchAll(primitivePattern)) {
    const line = content.slice(0, match.index).split('\n').length;
    violations.push({ type: 'primitive', line, value: 'var(--primitive-...)' });
  }
}

if (violations.length > 0) {
  console.error('\n⚠️  디자인 토큰 규칙 위반 감지');
  console.error(`파일: ${filePath}`);
  console.error('─'.repeat(50));

  for (const v of violations) {
    if (v.type === 'color') {
      console.error(`  Line ${v.line}: 하드코딩된 색상값 → "${v.value}"`);
      console.error(`           → var(--color-...) 시맨틱 토큰을 사용하세요`);
    } else if (v.type === 'spacing') {
      console.error(`  Line ${v.line}: 하드코딩된 px 값 → "${v.value}"`);
      console.error(`           → var(--space-N) 또는 var(--radius-...) 를 사용하세요`);
    } else if (v.type === 'primitive') {
      console.error(`  Line ${v.line}: Primitive 토큰 직접 사용 금지`);
      console.error(`           → 컴포넌트에서는 var(--color-...) 시맨틱 토큰만 사용하세요`);
    }
  }

  console.error('\n📖 규칙 확인: CLAUDE.md > 1. 디자인 토큰 규칙');
  // 경고만 출력하고 종료 (파일 저장 차단은 하지 않음)
}

process.exit(0);
