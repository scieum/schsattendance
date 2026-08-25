import { APPS_SCRIPT_URL } from "../config";

interface SubmitRow {
  seatNumber: number;
  value: string;
}

interface SubmitPayload {
  floor: string;
  period: number;
  rows: SubmitRow[];
}

/**
 * 출석 데이터를 Apps Script로 전송합니다.
 * POST + no-cors 방식 (본문에 JSON을 담아 전송 — GET 쿼리스트링은 좌석 수가
 * 많은 1F(56석)에서 URL 길이 제한에 걸려 뒤쪽 좌석(49~56번)이 잘리는 문제가 있었음)
 */
export async function submitAttendance(payload: SubmitPayload): Promise<void> {
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify(payload),
  });
}
