import { Controller } from "react-hook-form";
import { TextInput, View, Text } from "react-native";

type Props = {
  control: any;
  name: string;
  label: string;
  placeholder?: string;
};

export function FormInput({ control, name, label, placeholder }: Props) {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <View className="mb-4">
          <Text className="mb-1 font-semibold text-white">{label}</Text>
          <TextInput
            placeholder={placeholder}
            className={`border p-2 rounded-md bg-blue-950 text-white placeholder:text-gray-300 ${error ? "border-red-600" : "border-blue-600"}`}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
          {error && (
            <Text className="font-semibold text-red-500">{error.message}</Text>
          )}
        </View>
      )}
    />
  );
}
