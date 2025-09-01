import GradientBackground from "@/components/ui/GradientBackground";
import { QuizForm, quizSchema } from "@/validation/quizSchema";
import { useForm } from "react-hook-form";
import { View, Text, Button, ScrollView } from "react-native";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/ui/FormInput";

const AddQuizScreen = () => {
  const { control, handleSubmit, watch, setValue } = useForm<QuizForm>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      question: "",
      alternatives: ["", "", "", ""],
      correctIndex: 0,
    },
  });

  const onSubmit = (data: QuizForm) => {
    console.log("Quiz Question Added!", JSON.stringify(data, null, 2));
  };

  return (
    <GradientBackground>
      <ScrollView>
        <FormInput
          control={control}
          name="question"
          label="Question"
          placeholder="Digite a sua pergunta"
        />

        {Array.from({ length: 4 }).map((_, i) => (
          <FormInput
            key={i}
            control={control}
            name={`alternatives.${i}`}
            label={`Alternativa ${i + 1}`}
            placeholder={`Digite a alternativa ${i + 1}`}
          />
        ))}

        <Text className="text-white mt-3 font-semibold">
          Alternativa correta:
        </Text>
        <View style={{ flexDirection: "row", marginVertical: 10 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Button
              key={i}
              title={`${i + 1}`}
              color={watch("correctIndex") === i ? "green" : undefined}
              onPress={() => setValue("correctIndex", i)}
            />
          ))}
        </View>

        <Button title="Save Question" onPress={handleSubmit(onSubmit)} />
      </ScrollView>
    </GradientBackground>
  );
};
export default AddQuizScreen;
