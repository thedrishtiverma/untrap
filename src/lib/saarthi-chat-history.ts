export type SaarthiHistoryRow = {
  role: string;
  content: string;
  is_trusted: boolean;
};

export type SaarthiHistoryTurn = {
  role: "user" | "assistant";
  content: string;
};

export function getTrustedSaarthiHistory(rows: readonly SaarthiHistoryRow[]): SaarthiHistoryTurn[] {
  const turns: SaarthiHistoryTurn[] = [];

  for (const row of rows) {
    if (row.role === "user") {
      turns.push({ role: "user", content: row.content });
    } else if (row.role === "assistant" && row.is_trusted) {
      turns.push({ role: "assistant", content: row.content });
    }
  }

  return turns;
}