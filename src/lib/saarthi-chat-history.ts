export type SaarthiHistoryRow = {
  role: string;
  content: string;
  is_trusted: boolean;
};

export type SaarthiHistoryTurn = {
  role: "user" | "assistant";
  content: string;
};

export function isTrustedSaarthiMessage<T extends { role: string; is_trusted: boolean }>(
  row: T,
): row is T & { role: "user" | "assistant" } {
  return row.role === "user" || (row.role === "assistant" && row.is_trusted);
}

export function getTrustedSaarthiHistory(rows: readonly SaarthiHistoryRow[]): SaarthiHistoryTurn[] {
  const turns: SaarthiHistoryTurn[] = [];

  for (const row of rows) {
    if (isTrustedSaarthiMessage(row)) {
      turns.push({ role: row.role, content: row.content });
    }
  }

  return turns.slice(-20);
}
