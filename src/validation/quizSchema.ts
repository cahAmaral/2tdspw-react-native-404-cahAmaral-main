import { z } from "zod";

export const quizSchema = z.object({
  question: z.string().min(1, "A pergunta é obrigatória"),
  alternatives: z
    .array(z.string().min(1, "A alternativa não pode ser em branco"))
    .length(4, "São necessárias exatamente 4 alternativas"),
  correctIndex: z
    .number()
    .min(0, "Selecione uma alternativa como correta")
    .max(3, "Selecione uma alternativa como correta"),
});

export type QuizForm = z.infer<typeof quizSchema>;
