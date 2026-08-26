import Title from "../atoms/Title";
import Text from "../atoms/Text";

export default function Box(props: { title: string; text: string }) {
  return (
    <div className="py-10 px-3 ds-hover-shadow-md ds-bg flex flex-col gap-4 items-center justify-center w-full max-w-sm mx-auto rounded-xl text-center cursor-pointer">
      <Title size="md" variant="alt">
        {props.title}
      </Title>
      <Text size="md" className="max-w-md">
        {props.text}
      </Text>
    </div>
  );
}
