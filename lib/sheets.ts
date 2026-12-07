import { createPrivateKey } from "node:crypto";
import { google } from "googleapis";

export type TrainRecord = {
  train: string;
  division: string;
  direction: string;
  boardNo: string;
  siNo: string;
  trainName: string;
  loco: string;
  station: string;
  status: string;
  time: string;
  remarks: string;
  foisId: string;
  rowNumber: number;
};

const spreadsheetId = process.env.GOOGLE_SHEET_ID;
const range = process.env.GOOGLE_SHEET_RANGE;

function cell(row: string[], index: number): string {
  return String(row[index] ?? "").trim();
}

export async function findTrainRecords(query: string): Promise<TrainRecord[]> {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  const requiredVariables: ReadonlyArray<readonly [string, string | undefined]> = [
    ["GOOGLE_SHEET_ID", spreadsheetId],
    ["GOOGLE_SHEET_RANGE", range],
    ["GOOGLE_CLIENT_EMAIL", clientEmail],
    ["GOOGLE_PRIVATE_KEY", privateKey],
  ];
  const missingVariables = requiredVariables
    .filter(([, value]) => !value?.trim())
    .map(([name]) => name);

  if (!spreadsheetId?.trim() || !range?.trim() || !clientEmail?.trim() || !privateKey?.trim()) {
    throw new Error(
      `Google Sheets is not configured. Missing environment variable(s): ${missingVariables.join(", ")}.`,
    );
  }
  if (range.includes("YOUR_TAB_NAME")) {
    throw new Error("Set GOOGLE_SHEET_RANGE to the exact sheet tab name, for example: 'Train Data!A:L'.");
  }

  try {
    createPrivateKey(privateKey);
  } catch {
    throw new Error(
      "GOOGLE_PRIVATE_KEY is not a valid PEM key. Set it to the private_key value only, including the BEGIN/END lines; do not use the full service-account JSON.",
    );
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range,
    valueRenderOption: "FORMATTED_VALUE",
  });

  const rows = response.data.values ?? [];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];

  return rows.slice(1).flatMap((row, index) => {
    const values = row as string[];
    const train = cell(values, 0);
    const trainName = cell(values, 5);
    const matches = train.toLocaleLowerCase().includes(normalizedQuery)
      || trainName.toLocaleLowerCase().includes(normalizedQuery);

    if (!matches) return [];

    return [{
      train,
      division: cell(values, 1),
      direction: cell(values, 2),
      boardNo: cell(values, 3),
      siNo: cell(values, 4),
      trainName,
      loco: cell(values, 6),
      station: cell(values, 7),
      status: cell(values, 8),
      time: cell(values, 9),
      remarks: cell(values, 10),
      foisId: cell(values, 11),
      rowNumber: index + 2,
    }];
  });
}
