import { getData, postData } from "../getDatafromBackend";

export interface QuestionPayload {
  question: string;
  options: string[];
  correctAnswers: number[];
  order: number;
}

export interface Question extends QuestionPayload {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// Accepts [..], { data: [..] } or { questions: [..] }, including one level of nesting
const findList = (res: unknown, depth = 0): Question[] | null => {
  if (Array.isArray(res)) return res as Question[];
  if (!res || typeof res !== "object" || depth > 1) return null;

  const { data, questions } = res as { data?: unknown; questions?: unknown };

  return findList(questions ?? data, depth + 1);
};

export const getQuestions = async (): Promise<Question[]> => {
  const response = await getData<unknown>("/questions");
  const list = findList(response);

  if (!list) {
    console.error("Unexpected /questions response:", response);
    throw new Error("Backend did not return a list of questions");
  }

  return list
    .map((q) => ({
      ...q,
      options: Array.isArray(q.options) ? q.options : [],
      // "0" and 0 both count as the first option
      correctAnswers: [q.correctAnswers ?? []].flat().map(Number),
      order: Number(q.order) || 0,
    }))
    .sort((a, b) => a.order - b.order);
};

export const createQuestion = (payload: QuestionPayload) => {
  return postData<Question, QuestionPayload>("/questions", payload);
};