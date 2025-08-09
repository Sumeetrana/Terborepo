interface IProps {
  placeholder: string;
  onChange: any;
}

export const TextInput: React.FC<IProps> = ({ placeholder, onChange }) => {
  return (
    <input
      style={{
        padding: 10,
        margin: 10,
        borderColor: "black",
        borderWidth: 1,
      }}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
};
