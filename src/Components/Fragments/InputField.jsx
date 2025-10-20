const InputField = ({  onChange, value,id,label, placeholder, type, ...props }) => {
  return (
    <div className=" flex flex-col">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        name={id}
        id={id}
        className="py-2 px-2 border rounded-xl"
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
};
export default InputField;
